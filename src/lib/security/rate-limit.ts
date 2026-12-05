import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";

const windowSeconds = 15 * 60;
const increment = `
local count=redis.call("INCR",KEYS[1])
if count==1 then redis.call("EXPIRE",KEYS[1],ARGV[1]) end
return {count,redis.call("TTL",KEYS[1])}
`;
type Counter = (key: string, seconds: number) => Promise<[number, number]>;
const local = new Map<string, { count: number; expires: number }>();
const localCounter: Counter = async (key, seconds) => {
  const now = Date.now();
  for (const [id, entry] of local) if (entry.expires <= now) local.delete(id);
  const entry = local.get(key) ?? { count: 0, expires: now + seconds * 1000 };
  if (!local.has(key) && local.size >= 4096)
    throw new Error("Local rate store exhausted");
  entry.count++;
  local.set(key, entry);
  return [entry.count, Math.ceil((entry.expires - now) / 1000)];
};

export function rateConfiguration(
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  const secret = env.CONTACT_RATE_SECRET?.trim();
  const endpoint = env.UPSTASH_REDIS_REST_URL?.trim();
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (env.NODE_ENV !== "production" && !endpoint && !token)
    return { local: true as const, secret: "local-only-rate-keys" };
  if (!secret || secret.length < 32 || !endpoint || !token) return undefined;
  try {
    const url = new URL(endpoint);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      return undefined;
    return { local: false as const, secret, endpoint: url.origin, token };
  } catch {
    return undefined;
  }
}
type RateConfiguration = NonNullable<ReturnType<typeof rateConfiguration>>;

export function trustedIdentity(
  request: Request,
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  if (env.VERCEL !== "1") return undefined;
  const value = request.headers.get("x-vercel-forwarded-for")?.trim();
  return value && isIP(value) ? value : undefined;
}

export function createRateLimiter(config: RateConfiguration) {
  const pseudonym = (value: string) =>
    createHmac("sha256", config.secret).update(value).digest("hex");
  const count: Counter = config.local
    ? localCounter
    : async (key, seconds) => {
        const result = await fetch(config.endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${config.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(["EVAL", increment, "1", key, String(seconds)]),
          signal: AbortSignal.timeout(4000),
          cache: "no-store",
          redirect: "error",
        });
        if (!result.ok) throw new Error("Rate store unavailable");
        const { result: tuple } = await result.json();
        if (
          !Array.isArray(tuple) ||
          tuple.length !== 2 ||
          !tuple.every(Number.isSafeInteger) ||
          tuple[0] < 1 ||
          tuple[1] < 0
        )
          throw new Error("Invalid rate counter");
        return [tuple[0], tuple[1]];
      };
  const attempt = async (scope: string, limit: number, seconds: number) => {
    const [counted, remaining] = await count(
      `portfolio:contact:v1:${scope}`,
      seconds,
    );
    return counted > limit ? Math.max(1, remaining) : 0;
  };
  return {
    async inquiry(identity?: string) {
      if (identity) {
        const wait = await attempt(
          `identity:${pseudonym(identity)}`,
          5,
          windowSeconds,
        );
        if (wait) return wait;
      }
      return attempt("inquiry-global", identity ? 45 : 5, windowSeconds);
    },
    async confirmation(email: string) {
      const wait = await attempt(
        `confirmation:${pseudonym(email.toLowerCase())}`,
        1,
        86400,
      );
      return wait || (await attempt("confirmation-global", 10, 3600));
    },
  };
}

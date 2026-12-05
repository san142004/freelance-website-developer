import "server-only";

export const maxContactBytes = 24 * 1024;
export class InvalidBody extends Error {
  constructor(readonly status: 400 | 413) {
    super("Invalid request body");
  }
}

export async function readContactJson(request: Request): Promise<unknown> {
  const length = request.headers.get("content-length");
  if (length && Number(length) > maxContactBytes) throw new InvalidBody(413);
  if (!request.body) throw new InvalidBody(400);
  const stream = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await stream.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxContactBytes) {
        void stream.cancel().catch(() => undefined);
        throw new InvalidBody(413);
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    if (error instanceof InvalidBody) throw error;
    throw new InvalidBody(400);
  } finally {
    stream.releaseLock();
  }
}

export function validAttempt(submittedAt: string, now = Date.now()) {
  const age = now - Date.parse(submittedAt);
  return (
    Number.isFinite(age) && age >= -5 * 60 * 1000 && age < 23 * 60 * 60 * 1000
  );
}

export function sameOrigin(request: Request, origin?: string) {
  if (
    request.headers.get("sec-fetch-site") === "cross-site" ||
    request.headers.get("sec-fetch-site") === "same-site"
  )
    return false;
  const header = request.headers.get("origin");
  const url = new URL(request.url);
  const host = request.headers.get("host");
  const fallback =
    host && /^[a-z0-9.:[\]-]+$/i.test(host)
      ? `${url.protocol}//${host}`
      : url.origin;
  return !!header && header === (origin ?? fallback);
}

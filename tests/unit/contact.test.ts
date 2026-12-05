import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  budgetOptions,
  getInquirySelection,
  packageOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/contact/options";
import { getPublicContact, whatsappUrl } from "@/config/contact";
import { createContactSchema } from "@/lib/validation/contact";
import {
  createRateLimiter,
  rateConfiguration,
  trustedIdentity,
} from "@/lib/security/rate-limit";
import { projectInquiryEmail } from "@/components/emails/project-inquiry";
import {
  maxContactBytes,
  readContactJson,
  sameOrigin,
} from "@/lib/security/spam-protection";
import { POST } from "@/app/api/contact/route";

vi.mock("server-only", () => ({}));
const provider = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock("resend", () => ({
  Resend: class {
    emails = provider;
  },
}));

const schema = createContactSchema(
  serviceOptions,
  packageOptions,
  budgetOptions,
  timelineOptions,
);
const valid = () => ({
  name: "Test Visitor",
  email: "visitor@example.test",
  service: "business-websites",
  package: "starter",
  budget: "custom-quote",
  description:
    "A website project with <script> content and a second line.\nDetails follow.",
  privacy: true,
  companyUrl: "",
  source: "contact",
  submissionId: "bf4a3d89-d9d3-4f04-ac0c-aac567e99a29",
  submittedAt: new Date().toISOString(),
});
const origin = "https://portfolio.example.test";
function request(
  data: unknown = valid(),
  headers: Record<string, string> = {},
) {
  return new Request(origin + "/api/contact", {
    method: "POST",
    headers: { origin, "content-type": "application/json", ...headers },
    body: JSON.stringify(data),
  });
}

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", origin);
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("CONTACT_CONFIRMATION_ENABLED", "false");
  provider.send.mockReset();
  provider.send.mockResolvedValue({
    data: { id: "mock-delivery" },
    error: null,
  });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function configureDelivery() {
  vi.stubEnv("RESEND_API_KEY", "mocked-provider-only");
  vi.stubEnv("CONTACT_FROM_EMAIL", "sender@example.test");
  vi.stubEnv("CONTACT_TO_EMAIL", "private-recipient@example.test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "mocked-store-only");
  vi.stubEnv("CONTACT_RATE_SECRET", "example-secret-for-isolated-test-only");
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ result: [1, 900] })),
  );
}

it("exposes verified public contact methods without inventing LinkedIn and validates WhatsApp links", () => {
  expect(getPublicContact({})).toMatchObject({
    email: "sanchitpawar53@gmail.com",
    phone: "+91 9923960081",
    phoneHref: "tel:+919923960081",
    whatsapp: undefined,
    socials: [{ label: "GitHub", href: "https://github.com/san142004" }],
  });
  expect(whatsappUrl("1234")).toBeUndefined();
  expect(whatsappUrl("+1 (202) 555-0100", "Hi & hello")).toBe(
    "https://wa.me/12025550100?text=Hi%20%26%20hello",
  );
  expect(
    getPublicContact({
      CONTACT_GITHUB_URL: "https://other.example.test/profile",
    }).socials,
  ).toEqual([]);
});

it("validates required inputs, privacy, bounded content and known identifiers", () => {
  const data = valid();
  expect(schema.safeParse(data).success).toBe(true);
  for (const changes of [
    { name: "a" },
    { name: "x".repeat(101) },
    { email: "not-an-email" },
    { email: "one@example.test\r\nother@example.test" },
    { privacy: false },
    { service: "unknown" },
    { package: "unknown" },
    { budget: "unknown" },
    { website: "file:///private" },
    { website: "https://user:pass@example.test" },
    { description: "x".repeat(3001) },
  ]) {
    expect(
      schema.safeParse({ ...data, ...changes }).success,
      JSON.stringify(changes).slice(0, 65),
    ).toBe(false);
  }
  expect(
    schema.safeParse({
      ...data,
      website: "https://example.test/",
      description: "x".repeat(3000),
    }).success,
  ).toBe(true);
});

it("accepts only eligible query selections and normalizes supported aliases", () => {
  expect(
    getInquirySelection({
      service: "react",
      package: "starter",
      type: "custom",
    }),
  ).toEqual({
    service: "react-nextjs-applications",
    package: "starter",
    type: "custom",
  });
  expect(
    getInquirySelection({
      service: "__proto__",
      package: ["starter", "business"],
      type: "injected",
    }),
  ).toEqual({ service: undefined, package: undefined, type: undefined });
});

it("bounds streaming payloads even without Content-Length", async () => {
  await expect(
    readContactJson(
      new Request(origin, {
        method: "POST",
        body: "x".repeat(maxContactBytes + 1),
      }),
    ),
  ).rejects.toMatchObject({ status: 413 });
});

it("rejects unsupported, cross-origin, oversized, invalid and honeypot requests", async () => {
  expect(
    (await POST(request(valid(), { "content-type": "text/plain" }))).status,
  ).toBe(415);
  expect(
    (await POST(request(valid(), { origin: "https://other.example.test" })))
      .status,
  ).toBe(400);
  expect(
    (await POST(request({ tooLarge: "x".repeat(maxContactBytes + 1) }))).status,
  ).toBe(413);
  expect((await POST(request({ ...valid(), privacy: false }))).status).toBe(
    400,
  );
  expect(
    (await POST(request({ ...valid(), companyUrl: "spam.example.test" })))
      .status,
  ).toBe(400);
  expect(provider.send).not.toHaveBeenCalled();
});

it("returns 503 with missing email or limiter configuration", async () => {
  expect((await POST(request())).status).toBe(503);
  expect(rateConfiguration({ NODE_ENV: "production" })).toBeUndefined();
  configureDelivery();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(null, { status: 503 })),
  );
  expect((await POST(request())).status).toBe(503);
  expect(provider.send).not.toHaveBeenCalled();
});

it("uses trusted platform identity and returns Retry-After for limits", async () => {
  configureDelivery();
  expect(
    trustedIdentity(
      request(valid(), {
        "x-forwarded-for": "192.0.2.5",
        "x-vercel-forwarded-for": "192.0.2.6",
      }),
      {},
    ),
  ).toBeUndefined();
  expect(
    trustedIdentity(
      request(valid(), { "x-vercel-forwarded-for": "192.0.2.6" }),
      { VERCEL: "1" },
    ),
  ).toBe("192.0.2.6");
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ result: [6, 60] })),
  );
  const res = await POST(request());
  expect(res.status).toBe(429);
  expect(res.headers.get("retry-after")).toBe("60");
  expect(provider.send).not.toHaveBeenCalled();
});

it("sends only to the configured inbox and reuses the provider idempotency key on retry", async () => {
  configureDelivery();
  const data = valid();
  const first = await POST(request(data));
  const second = await POST(request(data));
  expect(first.status).toBe(200);
  expect(await first.json()).toEqual(await second.json());
  const [message, options] = provider.send.mock.calls[0];
  expect(message).toMatchObject({
    from: "sender@example.test",
    to: ["private-recipient@example.test"],
    replyTo: "visitor@example.test",
  });
  expect(options.idempotencyKey).toBe(
    provider.send.mock.calls[1][1].idempotencyKey,
  );
  expect(message.html).toContain("&lt;script&gt;");
  expect(message.html).not.toContain("<script>");
  expect(projectInquiryEmail(schema.parse(data), "RP-TEST").text).toContain(
    "<script>",
  );
  expect(provider.send).toHaveBeenCalledTimes(2);
});

it("keeps the main inquiry successful if optional confirmation fails", async () => {
  configureDelivery();
  vi.stubEnv("CONTACT_CONFIRMATION_ENABLED", "true");
  provider.send
    .mockResolvedValueOnce({ data: { id: "inquiry" }, error: null })
    .mockRejectedValueOnce(new Error("private provider detail"));
  const response = await POST(request());
  expect(response.status).toBe(200);
  expect(provider.send.mock.calls[1][0]).toMatchObject({
    to: ["visitor@example.test"],
  });
  expect(provider.send.mock.calls[1][0].text).not.toContain(
    "A website project",
  );
  expect(await response.text()).not.toContain("private provider detail");
});

it("suppresses over-limit confirmations and hides email-provider details", async () => {
  configureDelivery();
  vi.stubEnv("CONTACT_CONFIRMATION_ENABLED", "true");
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(Response.json({ result: [1, 50] }))
      .mockResolvedValueOnce(Response.json({ result: [2, 30] })),
  );
  expect((await POST(request())).status).toBe(200);
  expect(provider.send).toHaveBeenCalledTimes(1);
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ result: [1, 50] })),
  );
  provider.send.mockResolvedValueOnce({
    error: { message: "internal detail" },
    data: null,
  });
  const result = await POST(request());
  expect(result.status).toBe(503);
  expect(await result.text()).not.toContain("internal detail");
});

it("pseudonymizes trusted identity in Redis commands", async () => {
  const config = rateConfiguration({
    NODE_ENV: "production",
    UPSTASH_REDIS_REST_URL: "https://redis.example.test",
    UPSTASH_REDIS_REST_TOKEN: "mock",
    CONTACT_RATE_SECRET: "example-secret-for-isolated-test-only",
  });
  expect(config).toBeDefined();
  const fetcher = vi.fn(async () => Response.json({ result: [1, 900] }));
  vi.stubGlobal("fetch", fetcher);
  expect(await createRateLimiter(config!).inquiry("192.0.2.6")).toBe(0);
  expect(JSON.stringify(fetcher.mock.calls)).not.toContain("192.0.2.6");
});

it("uses the local Host when Next normalizes request.url, and prefers the approved origin when set", () => {
  const request = new Request("http://localhost:3003/api/contact", {
    headers: {
      host: "127.0.0.1:3003",
      origin: "http://127.0.0.1:3003",
      "x-forwarded-host": "other.example.test",
    },
  });
  expect(sameOrigin(request)).toBe(true);
  expect(sameOrigin(request, origin)).toBe(false);
});

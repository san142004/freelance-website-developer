import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary from "@/app/error";
import { buildRobots } from "@/app/robots";
import { buildSitemapEntries } from "@/app/sitemap";
import { StructuredData } from "@/components/seo/structured-data";
import { createPageMetadata, getSeoConfig } from "@/config/seo";
import {
  buildBreadcrumbSchema,
  buildPersonSchema,
  buildProjectSchema,
  buildServicesSchema,
  buildWebSiteSchema,
  serializeJsonLd,
} from "@/lib/seo/structured-data";
import type { Project } from "@/types/project";

afterEach(() => {
  vi.unstubAllEnvs();
});

const publishedSample: Project = {
  id: "sample",
  slug: "sample-work",
  title: "Sample Work",
  category: "Business Websites",
  engagement: "Personal Project",
  status: "Complete",
  publication: "published",
  order: 1,
  description: "Verified sample description",
  date: "2026-11-01",
  technologies: [{ name: "Next.js", category: "frontend" }],
};

const draftSample: Project = {
  ...publishedSample,
  id: "draft",
  slug: "draft-work",
  publication: "draft",
};

describe("Phase 10 SEO and structured data", () => {
  it("omits canonical URLs when NEXT_PUBLIC_SITE_URL is unconfigured", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    const seo = getSeoConfig({});
    expect(seo.origin).toBeUndefined();
    expect(seo.developerName).toBe("Sanchit Pawar");
    const metadata = createPageMetadata({
      title: "About | Sanchit Pawar",
      description: "About description",
      pathname: "/about",
    });
    expect(metadata.alternates).toBeUndefined();
    expect(metadata.robots).toEqual({ index: true, follow: true });
  });

  it("sets canonical and Open Graph URLs when NEXT_PUBLIC_SITE_URL is valid HTTPS", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example.com");
    const metadata = createPageMetadata({
      title: "Services | Sanchit Pawar",
      description: "Services description",
      pathname: "/services",
    });
    expect(metadata.alternates).toEqual({
      canonical: "https://portfolio.example.com/services",
    });
    expect(metadata.openGraph).toMatchObject({
      url: "https://portfolio.example.com/services",
      siteName: "Sanchit Pawar",
    });
  });

  it("generates sitemap entries only with a verified origin and excludes drafts and dev routes", () => {
    expect(buildSitemapEntries(undefined, [publishedSample])).toEqual([]);
    const entries = buildSitemapEntries("https://portfolio.example.com", [
      publishedSample,
      draftSample,
    ]);
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain("https://portfolio.example.com");
    expect(urls).toContain("https://portfolio.example.com/about");
    expect(urls).toContain("https://portfolio.example.com/services");
    expect(urls).toContain("https://portfolio.example.com/projects");
    expect(urls).toContain("https://portfolio.example.com/pricing");
    expect(urls).toContain("https://portfolio.example.com/contact");
    expect(urls).toContain(
      "https://portfolio.example.com/projects/sample-work",
    );
    expect(urls).not.toContain(
      "https://portfolio.example.com/projects/draft-work",
    );
    expect(urls).not.toContain("https://portfolio.example.com/privacy-policy");
    expect(urls.some((url) => url.includes("/dev/"))).toBe(false);
    const projectEntry = entries.find((entry) =>
      entry.url.endsWith("/sample-work"),
    );
    expect(projectEntry?.lastModified).toEqual(new Date("2026-11-01"));
  });

  it("configures robots for production and preview environments", () => {
    expect(buildRobots({})).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dev/"] },
    });
    expect(
      buildRobots({ NEXT_PUBLIC_SITE_URL: "https://portfolio.example.com" }),
    ).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dev/"] },
      sitemap: "https://portfolio.example.com/sitemap.xml",
    });
    expect(buildRobots({ VERCEL_ENV: "preview" })).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
  });

  it("escapes JSON-LD safely and omits unverified personal fields", () => {
    const raw = serializeJsonLd({
      "@type": "CreativeWork",
      name: "</script><script>alert(1)</script>&test",
    });
    expect(raw).not.toContain("</script>");
    expect(raw).toContain("\\u003c/script\\u003e");
    expect(raw).toContain("\\u0026test");

    const person = buildPersonSchema({});
    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe("Sanchit Pawar");
    expect(person.email).toBe("mailto:sanchitpawar53@gmail.com");
    expect(person.telephone).toBe("+91 9923960081");
    expect(person.sameAs).toEqual(["https://github.com/san142004"]);

    const website = buildWebSiteSchema({
      NEXT_PUBLIC_SITE_URL: "https://portfolio.example.com",
    });
    expect(website.url).toBe("https://portfolio.example.com");

    const services = buildServicesSchema({}) as {
      itemListElement: unknown[];
    };
    expect(services.itemListElement).toHaveLength(6);

    const projectSchema = buildProjectSchema(publishedSample, {});
    expect(projectSchema.keywords).toEqual(["Next.js"]);

    const breadcrumbs = buildBreadcrumbSchema(
      [
        { name: "Home", pathname: "/" },
        { name: "About", pathname: "/about" },
      ],
      { NEXT_PUBLIC_SITE_URL: "https://portfolio.example.com" },
    ) as { itemListElement: Array<{ item?: string }> };
    expect(breadcrumbs.itemListElement[1].item).toBe(
      "https://portfolio.example.com/about",
    );

    const { container } = render(<StructuredData data={person} />);
    const script = container.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(script).toBeInTheDocument();
  });

  it("renders accessible error boundary recovery without exposing internal errors", () => {
    const reset = vi.fn();
    render(
      <ErrorBoundary
        error={new Error("internal secret trace")}
        reset={reset}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Something went wrong." }),
    ).toBeVisible();
    expect(screen.queryByText(/internal secret trace/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try Again" }));
    expect(reset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: "Return Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});

import { getPublicContact } from "@/config/contact";
import { getSeoConfig } from "@/config/seo";
import { profile } from "@/data/profile";
import { publishedServices } from "@/data/services";
import type { Project } from "@/types/project";

export type JsonLdObject = Record<string, unknown>;

export function serializeJsonLd(data: JsonLdObject | readonly JsonLdObject[]) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function compact<T extends Record<string, unknown>>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(
      ([, entry]) =>
        entry !== undefined &&
        entry !== null &&
        (!Array.isArray(entry) || entry.length > 0),
    ),
  ) as T;
}

export function buildPersonSchema(
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  const contact = getPublicContact(env);
  return compact({
    "@context": "https://schema.org",
    "@type": "Person",
    name: seo.developerName ?? seo.siteName,
    alternateName: seo.developerName ? seo.siteName : undefined,
    jobTitle: seo.professionalTitle,
    description: profile.shortBiography,
    url: seo.origin,
    email: contact.email ? `mailto:${contact.email}` : undefined,
    telephone: contact.phone,
    address: seo.location
      ? { "@type": "PostalAddress", addressLocality: seo.location }
      : undefined,
    sameAs: seo.socialProfiles,
  });
}

export function buildWebSiteSchema(
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  return compact({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seo.siteName,
    description: seo.defaultDescription,
    url: seo.origin,
    inLanguage: seo.language,
  });
}

export function buildProfilePageSchema(
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  return compact({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `About | ${seo.siteName}`,
    url: seo.origin ? `${seo.origin}/about` : undefined,
    mainEntity: buildPersonSchema(env),
  });
}

export function buildServicesSchema(
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Freelance Web Development Services | ${seo.siteName}`,
    itemListElement: publishedServices.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: compact({
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        serviceType: service.shortTitle,
        url: seo.origin ? `${seo.origin}/services#${service.slug}` : undefined,
        provider: compact({
          "@type": "Person",
          name: seo.developerName ?? seo.siteName,
        }),
      }),
    })),
  };
}

export function buildBreadcrumbSchema(
  items: readonly { name: string; pathname: string }[],
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) =>
      compact({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: seo.origin ? `${seo.origin}${item.pathname}` : undefined,
      }),
    ),
  };
}

export function buildProjectSchema(
  project: Project,
  env: Readonly<Record<string, string | undefined>> = process.env,
): JsonLdObject {
  const seo = getSeoConfig(env);
  return compact({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: seo.origin ? `${seo.origin}/projects/${project.slug}` : undefined,
    datePublished: project.date,
    keywords: project.technologies?.map((tech) => tech.name),
    creator: compact({
      "@type": "Person",
      name: seo.developerName ?? seo.siteName,
    }),
  });
}

import type { Metadata } from "next";
import { getPublicContact, siteOrigin } from "@/config/contact";
import { profile } from "@/data/profile";

export function getSeoConfig(
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  const contact = getPublicContact(env);
  const origin = siteOrigin(env);
  return {
    siteName: contact.brand,
    developerName: profile.developerName ?? undefined,
    professionalTitle: profile.professionalTitle,
    defaultTitle: `${contact.brand} | ${profile.professionalTitle}`,
    defaultDescription:
      "Portfolio of Sanchit Pawar, Frontend and React.js Developer in Thane, India, building responsive web applications, UI architecture, and Three.js experiences.",
    origin,
    language: "en",
    locale: "en_US",
    location: contact.location,
    socialProfiles: contact.socials.map((item) => item.href),
  } as const;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  pathname: string;
  noIndex?: boolean;
  images?: NonNullable<Metadata["openGraph"]>["images"];
};

export function createPageMetadata({
  title,
  description,
  pathname,
  noIndex = false,
  images,
}: PageMetadataOptions): Metadata {
  const seo = getSeoConfig();
  const canonicalUrl = seo.origin ? `${seo.origin}${pathname}` : undefined;
  const defaultImages = [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${seo.siteName} — ${seo.professionalTitle}`,
    },
  ];
  const ogImages = images ?? defaultImages;
  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      locale: seo.locale,
      siteName: seo.siteName,
      url: canonicalUrl,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images ? undefined : ["/twitter-image"],
    },
  };
}

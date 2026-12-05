import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/contact";

export function buildRobots(
  env: Readonly<Record<string, string | undefined>> = process.env,
): MetadataRoute.Robots {
  const origin = siteOrigin(env);
  if (env.VERCEL_ENV === "preview" || env.ALLOW_INDEXING === "false") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dev/"],
    },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}

export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}

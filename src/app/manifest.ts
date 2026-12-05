import type { MetadataRoute } from "next";
import { getSeoConfig } from "@/config/seo";

export default function manifest(): MetadataRoute.Manifest {
  const seo = getSeoConfig();
  return {
    name: seo.siteName,
    short_name: seo.siteName,
    description: seo.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

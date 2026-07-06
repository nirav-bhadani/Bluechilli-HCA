import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0c2141",
    theme_color: "#0c2141",
    icons: [{ src: "/logos/hca-color.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

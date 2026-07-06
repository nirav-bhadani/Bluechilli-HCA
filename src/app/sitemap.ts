import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const sections = [
    "",
    "#services",
    "#consultants",
    "#hospitals",
    "#why",
    "#stories",
    "#articles",
    "#book",
  ];

  return sections.map((s) => ({
    url: `${base}/${s}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: s === "" ? 1 : 0.7,
  }));
}

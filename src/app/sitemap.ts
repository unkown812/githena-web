import type { MetadataRoute } from "next";
import { PRIMARY_NAV, SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PRIMARY_NAV.map((item) => ({
    url: `${SITE_CONFIG.url}${item.href}`,
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}

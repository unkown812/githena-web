import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import {
  FEATURE_NAV,
  USE_CASE_NAV,
  DOC_NAV,
  COMPARISON_NAV,
} from "@/data/site";

const BASE = SITE_CONFIG.url;

/** All static indexable routes on the site. */
const STATIC_ROUTES = [
  { url: `${BASE}/`, changeFrequency: "weekly" as const, priority: 1 },
  { url: `${BASE}/features`, changeFrequency: "weekly" as const, priority: 0.9 },
  { url: `${BASE}/workflow`, changeFrequency: "weekly" as const, priority: 0.9 },
  { url: `${BASE}/use-cases`, changeFrequency: "weekly" as const, priority: 0.8 },
  { url: `${BASE}/pricing`, changeFrequency: "monthly" as const, priority: 0.8 },
  { url: `${BASE}/faq`, changeFrequency: "weekly" as const, priority: 0.8 },
  { url: `${BASE}/contact`, changeFrequency: "monthly" as const, priority: 0.7 },
  { url: `${BASE}/comparisons`, changeFrequency: "monthly" as const, priority: 0.7 },
  { url: `${BASE}/docs`, changeFrequency: "monthly" as const, priority: 0.7 },
  { url: `${BASE}/blog`, changeFrequency: "weekly" as const, priority: 0.8 },
  { url: `${BASE}/analytics`, changeFrequency: "monthly" as const, priority: 0.6 },
];

/** Feature sub-pages. */
const FEATURE_ROUTES = FEATURE_NAV.map((f) => ({
  url: `${BASE}${f.href}`,
  changeFrequency: "monthly" as const,
  priority: 0.8,
}));

/** Use case sub-pages. */
const USE_CASE_ROUTES = USE_CASE_NAV.map((u) => ({
  url: `${BASE}${u.href}`,
  changeFrequency: "monthly" as const,
  priority: 0.8,
}));

/** Documentation pages. */
const DOC_ROUTES = DOC_NAV.map((d) => ({
  url: `${BASE}${d.href}`,
  changeFrequency: "monthly" as const,
  priority: 0.7,
}));

/** Comparison pages. */
const COMPARISON_ROUTES = COMPARISON_NAV.map((c) => ({
  url: `${BASE}${c.href}`,
  changeFrequency: "monthly" as const,
  priority: 0.7,
}));

/** Blog posts. */
const BLOG_ROUTES = [
  { url: `${BASE}/blog/introduction-to-githena`, changeFrequency: "monthly" as const, priority: 0.7 },
  { url: `${BASE}/blog/how-it-work`, changeFrequency: "monthly" as const, priority: 0.7 },
  { url: `${BASE}/blog/tutorials`, changeFrequency: "monthly" as const, priority: 0.6 },
  { url: `${BASE}/blog/mermaid-diagrams-generator`, changeFrequency: "monthly" as const, priority: 0.6 },
  { url: `${BASE}/blog/bulk-operations-dry-run`, changeFrequency: "monthly" as const, priority: 0.6 },
  { url: `${BASE}/blog/health-check-repositories`, changeFrequency: "monthly" as const, priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES,
    ...FEATURE_ROUTES,
    ...USE_CASE_ROUTES,
    ...DOC_ROUTES,
    ...COMPARISON_ROUTES,
    ...BLOG_ROUTES,
  ];
}

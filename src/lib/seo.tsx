/**
 * SEO utility module for Githena.
 *
 * Provides reusable helpers for:
 * - Page metadata (title, description, Open Graph, Twitter)
 * - JSON-LD structured data (Organization, WebSite, WebPage, BreadcrumbList, FAQ, SoftwareApplication)
 * - Breadcrumb generation
 * - Canonical URL construction
 *
 * All functions are framework-agnostic pure functions so they can be used
 * in Server Components, Route Handlers, and static generation.
 */

import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

/* ------------------------------------------------------------------ */
/*  Constants                                                         */
/* ------------------------------------------------------------------ */

export const SITE_NAME = SITE_CONFIG.name;
export const SITE_URL = SITE_CONFIG.url;
export const SITE_DESCRIPTION = SITE_CONFIG.description;
export const SITE_EMAIL = SITE_CONFIG.email;
export const SITE_TWITTER = SITE_CONFIG.twitterHandle;

/* ------------------------------------------------------------------ */
/*  Breadcrumb types                                                  */
/* ------------------------------------------------------------------ */

export interface Breadcrumb {
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/*  Metadata factory                                                  */
/* ------------------------------------------------------------------ */

/**
 * Build a complete Metadata object for any page.
 *
 * @param opts - { title, description, path, type?, noIndex?, images?, authors?, publishedTime?, modifiedTime? }
 */
export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  images?: Array<{ url: string; width?: number; height?: number; alt?: string }>;
  authors?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const {
    title,
    description,
    path,
    type = "website",
    noIndex = false,
    images,
    authors,
    publishedTime,
    modifiedTime,
  } = opts;

  const url = `${SITE_URL}${path}`;
  const ogImage = images?.[0] ?? {
    url: "/image.png",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} - ${title}`,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      authors: authors ?? [SITE_NAME],
      images: [
        {
          url: ogImage.url,
          width: ogImage.width ?? 1200,
          height: ogImage.height ?? 630,
          alt: ogImage.alt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
      creator: SITE_TWITTER,
    },
    ...(authors ? { authors: authors.map((a) => ({ name: a })) } : {}),
    ...(publishedTime ? { other: { "article:published_time": publishedTime } } : {}),
    ...(modifiedTime ? { other: { "article:modified_time": modifiedTime } } : {}),
  };
}

/* ------------------------------------------------------------------ */
/*  Structured data factories                                         */
/* ------------------------------------------------------------------ */

/**
 * Organization schema for Githena (consistent across all pages).
 */
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/namebrand.png`,
    email: SITE_EMAIL,
    sameAs: [
      "https://github.com",
      "https://linkedin.com/company/githena",
    ],
    description: SITE_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: "Githena Inc.",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: null,
        contactType: "customer service",
        email: SITE_EMAIL,
        availableLanguage: ["en"],
      },
    ],
  };
}

/**
 * WebSite schema with potential search action.
 */
export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    ],
  };
}

/**
 * SoftwareApplication schema for the Githena product.
 */
export function buildSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "GitHub Repository Management",
    operatingSystem: "Web",
    browserRequirements: "Any modern web browser",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/image.png`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/contact`,
    },
    featureList: [
      "Portfolio sync with GitHub OAuth",
      "Custom workspace folders",
      "Repository health monitoring",
      "Bulk repository operations with dry-run preview",
      "AI architecture analysis",
      "Mermaid architecture diagram generation",
      "Natural-language repository Q&A",
      "AI documentation PR generation",
      "Multi-repo activity summaries",
      "Repository metadata governance",
    ],
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

/**
 * WebPage schema for any indexable page.
 */
export function buildWebPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  isPartOf?: string;
  breadcrumb?: Breadcrumb[];
}) {
  const { path, name, description, isPartOf, breadcrumb } = opts;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: isPartOf
      ? {
          "@type": "WebSite",
          "@id": `${SITE_URL}`,
          name: SITE_NAME,
          url: SITE_URL,
        }
      : undefined,
    breadcrumb: breadcrumb
      ? {
          "@type": "BreadcrumbList",
          itemListElement: breadcrumb.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.label,
            item: `${SITE_URL}${b.href}`,
          })),
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: "en-US",
  };
}

/**
 * FAQ schema for pages with frequently asked questions.
 */
export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * BreadcrumbList structured data.
 */
export function buildBreadcrumbSchema(breadcrumbs: Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      item: `${SITE_URL}${b.href}`,
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  Canonical URL                                                     */
/* ------------------------------------------------------------------ */

export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/* ------------------------------------------------------------------ */
/*  Breadcrumb helpers                                                */
/* ------------------------------------------------------------------ */

/**
 * Build a breadcrumb array from a path and optional parent label.
 */
export function buildBreadcrumbs(
  items: Array<{ label: string; href: string }>,
): Breadcrumb[] {
  return items.map((item) => ({ label: item.label, href: item.href }));
}

/**
 * Home breadcrumb.
 */
export const homeBreadcrumb: Breadcrumb = {
  label: "Home",
  href: "/",
};

/* ------------------------------------------------------------------ */
/*  JSON-LD script renderer                                           */
/* ------------------------------------------------------------------ */

/**
 * Renders a JSON-LD object as a safe <script type="application/ld+json"> element.
 * Use this inside React components.
 */
import { type ReactNode } from "react";

export function renderJsonLd(data: unknown): ReactNode {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Render multiple JSON-LD blocks at once.
 */
export function renderJsonLdAll(dataList: unknown[]): ReactNode[] {
  return dataList.map((data, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  ));
}

/* ------------------------------------------------------------------ */
/*  Internal link anchors                                             */
/* ------------------------------------------------------------------ */

/**
 * Generate an internal anchor link to a feature section on /features.
 */
export function featureAnchor(featureId: string): string {
  return `/features#${featureId}`;
}

/**
 * Generate an internal anchor link to a use case section on /use-cases.
 */
export function useCaseAnchor(roleId: string): string {
  return `/use-cases#${roleId}`;
}

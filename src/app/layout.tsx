import type { Metadata } from "next";
import { JetBrains_Mono, Urbanist } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InteractiveChrome } from "@/components/InteractiveChrome";
import { SITE_CONFIG, type NavItem } from "@/data/site";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildSoftwareApplicationSchema,
  buildWebPageSchema,
  renderJsonLdAll,
  homeBreadcrumb,
  buildBreadcrumbs,
} from "@/lib/seo";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "GitHub repository management tool",
    "AI GitHub command center",
    "bulk GitHub repository operations",
    "Mermaid architecture diagram generator",
    "repository health monitoring",
    "Githena",
    "GitHub portfolio sync",
    "repository management engine",
    "AI-powered developer tools",
    "multi-repo management",
    "GitHub automation",
    "Bulk repository operations",
    "Developer productivity",
    "Project architecture visualization",
    "AI codebase analysis",
    "Repository analytics",
    "Custom domains",
    "Free GitHub command center alternatives",
    "How to manage multiple repositories",
    "GitHub workflow manager",
    "All-in-one GitHub manager",
    "GitHub organization management",
    "Natural-language questions",
    "Open Graph tags",
    "Twitter card",
    "JSON-LD structured data",
    "Breadcrumb list",
    "FAQ page",
  ],
  authors: [{ name: "Githena Inc." }],
  creator: "Githena Inc.",
  publisher: "Githena Inc.",
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
    ...(publishedTime ? { publishedTime }) : {},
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
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLdBlocks = [
  buildOrganizationSchema(),
  buildWebSiteSchema(),
  buildSoftwareApplicationSchema(),
  buildWebPageSchema({
    path: "/",
    name: `${SITE_CONFIG.name} — Homepage`,
    description: SITE_CONFIG.description,
  }),
];

export default function RootLayout({
  children,
}: LayoutProps<"/"> & { breadcrumbs?: NavItem[] }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${urbanist.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <Navbar />
          <main
            id="main-content"
            style={{ paddingTop: "var(--nav-height)", flex: 1, width: "100%" }}
          >
            {children}
          </main>
          <Footer />
          <InteractiveChrome />
        </ThemeProvider>
        {renderJsonLdAll(jsonLdBlocks)}
      </body>
    </html>
  );
}

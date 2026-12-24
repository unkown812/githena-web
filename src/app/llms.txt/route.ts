import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";
import { FEATURE_NAV, USE_CASE_NAV, DOC_NAV, COMPARISON_NAV } from "@/data/site";

export async function GET() {
  const lines: string[] = [];

  lines.push(`# ${SITE_CONFIG.name}`);
  lines.push("");
  lines.push(`${SITE_CONFIG.tagline}`);
  lines.push("");
  lines.push(`Website: ${SITE_CONFIG.url}`);
  lines.push(`Email: ${SITE_CONFIG.email}`);
  lines.push(`Support: ${SITE_CONFIG.supportEmail}`);
  lines.push("");
  lines.push("## Product description");
  lines.push(
    SITE_CONFIG.description,
  );
  lines.push("");
  lines.push("## Category");
  lines.push("Developer tools, GitHub repository management, AI automation");
  lines.push("");
  lines.push("## Core features");
  FEATURE_NAV.forEach((f) => {
    lines.push(`- ${f.label}: ${f.description}`);
  });
  lines.push("");
  lines.push("## Use cases");
  USE_CASE_NAV.forEach((u) => {
    lines.push(`- ${u.label}: ${u.description}`);
  });
  lines.push("");
  lines.push("## Documentation");
  DOC_NAV.forEach((d) => {
    lines.push(`- ${d.label}: ${SITE_CONFIG.url}${d.href}`);
  });
  lines.push("");
  lines.push("## Comparisons");
  COMPARISON_NAV.forEach((c) => {
    lines.push(`- ${c.label}: ${SITE_CONFIG.url}${c.href}`);
  });
  lines.push("");
  lines.push("## Pricing");
  lines.push("- Starter: Free, up to 25 repositories");
  lines.push("- Pro Command: $19/mo ($15/yr annual), unlimited repos");
  lines.push("- Team & Enterprise: $49/mo ($39/yr annual), multi-org");
  lines.push("");
  lines.push("## Resources");
  lines.push(`- Features: ${SITE_CONFIG.url}/features`);
  lines.push(`- Workflow: ${SITE_CONFIG.url}/workflow`);
  lines.push(`- Pricing: ${SITE_CONFIG.url}/pricing`);
  lines.push(`- FAQ: ${SITE_CONFIG.url}/faq`);
  lines.push(`- Contact: ${SITE_CONFIG.url}/contact`);
  lines.push(`- Blog: ${SITE_CONFIG.url}/blog`);
  lines.push("");
  lines.push("## About");
  lines.push("Githena Inc. builds AI-powered developer tools for GitHub portfolio management.");

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

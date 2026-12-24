"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { CAPABILITIES, type CapabilityItem } from "@/data/githena";
import { CapabilityIcon } from "./CapabilityIcon";

const PILLARS: { id: "all" | CapabilityItem["pillar"]; label: string }[] = [
  { id: "all", label: "All 10 Capabilities" },
  { id: "organization", label: "Sync & Organization" },
  { id: "intelligence", label: "AI & Mermaid Intelligence" },
  { id: "automation", label: "Bulk Ops & Governance" },
];

export function FeaturesExplorer() {
  const [pillar, setPillar] = useState<"all" | CapabilityItem["pillar"]>("all");

  const items =
    pillar === "all"
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.pillar === pillar);

  return (
    <div>
      {/* Filter Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          padding: "20px 32px",
          borderBottom: "1px solid var(--hairline)",
          background: "var(--bg-soft)",
        }}
        role="tablist"
        aria-label="Filter capabilities by pillar"
      >
        {PILLARS.map((tab) => {
          const active = pillar === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPillar(tab.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "var(--radius-sm)",
                border: `1px solid ${
                  active ? "var(--accent-primary)" : "var(--hairline-strong)"
                }`,
                background: active ? "var(--accent-primary)" : "var(--bg-surface)",
                color: active ? "var(--on-primary)" : "var(--ink)",
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Hairline Grid of Capabilities */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        }}
      >
        {items.map((cap) => (
          <article
            key={cap.id}
            id={cap.id}
            style={{
              padding: "36px 32px",
              borderRight: "1px solid var(--hairline-soft)",
              borderBottom: "1px solid var(--hairline)",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              background: "var(--bg-surface)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "var(--radius-lg)",
                  background: "var(--accent-wash)",
                  color: "var(--accent-primary)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <CapabilityIcon name={cap.iconName} size={20} />
              </div>
              <span className="eyebrow-mono" style={{ fontSize: "0.7rem" }}>
                {cap.eyebrow}
              </span>
            </div>

            <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 600 }}>
              {cap.title}
            </h2>
            <p style={{ margin: 0, color: "var(--ink-body)", fontSize: "0.95rem" }}>
              {cap.summary}
            </p>
            <p style={{ margin: 0, color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              {cap.details}
            </p>

            <ul
              style={{
                margin: "6px 0 0",
                padding: "14px 0 0",
                borderTop: "1px solid var(--hairline-soft)",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "0.86rem",
                color: "var(--ink-body)",
              }}
            >
              {cap.highlights.map((h) => (
                <li
                  key={h}
                  style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
                >
                  <Check
                    size={15}
                    style={{
                      color: "var(--accent-primary)",
                      marginTop: "3px",
                      flexShrink: 0,
                    }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

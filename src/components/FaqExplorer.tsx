"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/data/githena";
import { FaqAccordion } from "./FaqAccordion";

const CATEGORIES: ("All" | FaqItem["category"])[] = [
  "All",
  "General",
  "Security",
  "AI & Diagrams",
  "Billing",
];

export function FaqExplorer() {
  const [category, setCategory] = useState<"All" | FaqItem["category"]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <div>
      <div
        style={{
          padding: "20px 32px",
          borderBottom: "1px solid var(--hairline)",
          background: "var(--bg-soft)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "14px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "var(--radius-sm)",
                  border: `1px solid ${
                    active ? "var(--accent-primary)" : "var(--hairline-strong)"
                  }`,
                  background: active ? "var(--accent-primary)" : "var(--bg-surface)",
                  color: active ? "var(--on-primary)" : "var(--ink)",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "0 12px",
            height: "38px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--hairline-strong)",
            background: "var(--bg-surface)",
            minWidth: "240px",
          }}
        >
          <Search size={15} style={{ color: "var(--ink-muted)" }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter questions..."
            aria-label="Filter FAQ questions"
            style={{
              border: "none",
              background: "transparent",
              color: "var(--ink)",
              fontSize: "0.88rem",
              outline: "none",
              width: "100%",
            }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: "48px 32px", textAlign: "center", color: "var(--ink-muted)" }}>
          No questions match &ldquo;{query}&rdquo;. Try clearing your filter.
        </div>
      ) : (
        <FaqAccordion items={filtered} />
      )}
    </div>
  );
}

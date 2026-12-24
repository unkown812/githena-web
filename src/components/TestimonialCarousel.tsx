"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/githena";

/**
 * Interactive testimonial carousel with pager buttons and dot indicators.
 */
export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        padding: "40px 32px",
        background: "var(--bg-surface)",
      }}
      aria-roledescription="carousel"
      aria-label="Engineering team testimonials"
    >
      <div
        aria-hidden="true"
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "var(--radius-lg)",
          background: "var(--accent-wash)",
          color: "var(--accent-primary)",
          display: "grid",
          placeItems: "center",
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "2rem",
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        “
      </div>

      <blockquote
        style={{
          margin: 0,
          fontSize: "clamp(1.25rem, 2.2vw, 1.65rem)",
          lineHeight: 1.4,
          fontWeight: 500,
          color: "var(--ink)",
          minHeight: "104px",
        }}
      >
        {current.quote}
      </blockquote>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          paddingTop: "16px",
          borderTop: "1px solid var(--hairline-soft)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <Image
            src={current.avatarUrl}
            alt={`${current.author}, ${current.role}`}
            width={48}
            height={48}
            style={{
              borderRadius: "9999px",
              border: "2px solid var(--accent-primary)",
              objectFit: "cover",
            }}
          />
          <div>
            <div style={{ fontWeight: 700, color: "var(--ink)" }}>
              {current.author}
            </div>
            <div
              style={{
                fontSize: "0.85rem",
                color: "var(--ink-muted)",
              }}
            >
              {current.role} · {current.org}
            </div>
          </div>
          <span
            className="eyebrow-mono"
            style={{
              marginLeft: "8px",
              padding: "4px 10px",
              borderRadius: "9999px",
              background: "var(--accent-wash)",
              color: "var(--accent-primary)",
              fontSize: "0.7rem",
            }}
          >
            {current.repoCount}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9999px",
              border: "1px solid var(--hairline-strong)",
              background: "var(--bg-pill)",
              color: "var(--ink)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <div style={{ display: "flex", gap: "6px" }}>
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial from ${item.author}`}
                aria-current={i === index ? "true" : undefined}
                style={{
                  width: i === index ? "20px" : "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  border: "none",
                  background:
                    i === index
                      ? "var(--accent-primary)"
                      : "var(--hairline-strong)",
                  cursor: "pointer",
                  transition: "width 180ms ease, background-color 180ms ease",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9999px",
              border: "1px solid var(--hairline-strong)",
              background: "var(--bg-pill)",
              color: "var(--ink)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

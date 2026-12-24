"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { COMPARE_MATRIX, PRICING_TIERS } from "@/data/githena";

export function PricingClient() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  return (
    <>
      {/* Billing Toggle */}
      <div
        style={{
          padding: "20px 32px",
          borderBottom: "1px solid var(--hairline)",
          background: "var(--bg-soft)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span className="eyebrow-mono">BILLING CYCLE</span>
        <div
          style={{
            display: "inline-flex",
            padding: "4px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--hairline-strong)",
            background: "var(--bg-surface)",
          }}
          role="group"
          aria-label="Billing interval"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
            style={{
              padding: "6px 14px",
              borderRadius: "4px",
              border: "none",
              background:
                billing === "monthly" ? "var(--accent-primary)" : "transparent",
              color: billing === "monthly" ? "var(--on-primary)" : "var(--ink)",
              fontSize: "0.86rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            aria-pressed={billing === "annual"}
            style={{
              padding: "6px 14px",
              borderRadius: "4px",
              border: "none",
              background:
                billing === "annual" ? "var(--accent-primary)" : "transparent",
              color: billing === "annual" ? "var(--on-primary)" : "var(--ink)",
              fontSize: "0.86rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {/* 3-Tier Hairline Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          borderBottom: "1px solid var(--hairline)",
        }}
      >
        {PRICING_TIERS.map((tier) => {
          const price =
            billing === "annual" ? tier.annualPrice : tier.monthlyPrice;
          return (
            <div
              key={tier.id}
              style={{
                display: "flex",
                flexDirection: "column",
                borderRight: "1px solid var(--hairline)",
                borderTop: tier.recommended
                  ? "3px solid var(--accent-primary)"
                  : "3px solid transparent",
                background: tier.recommended
                  ? "var(--bg-soft)"
                  : "var(--bg-surface)",
                padding: "32px 28px",
                gap: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "1.55rem", fontWeight: 600 }}>
                  {tier.name}
                </h2>
                {tier.recommended && (
                  <span
                    className="eyebrow-mono"
                    style={{
                      fontSize: "0.7rem",
                      padding: "3px 9px",
                      borderRadius: "9999px",
                      background: "var(--accent-primary)",
                      color: "var(--on-primary)",
                    }}
                  >
                    RECOMMENDED
                  </span>
                )}
              </div>

              <p
                style={{
                  margin: 0,
                  color: "var(--ink-muted)",
                  fontSize: "0.94rem",
                  minHeight: "46px",
                }}
              >
                {tier.description}
              </p>

              <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "2.35rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  ${price}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "0.82rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  USD / mo
                </span>
              </div>

              <Link
                href={tier.ctaHref}
                className={tier.recommended ? "btn-primary" : "btn-secondary"}
                style={{ width: "100%" }}
              >
                {tier.ctaLabel}
              </Link>

              <ul
                style={{
                  margin: "8px 0 0",
                  padding: "16px 0 0",
                  borderTop: "1px solid var(--hairline)",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "0.9rem",
                }}
              >
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
                  >
                    <Check
                      size={16}
                      style={{
                        color: "var(--accent-primary)",
                        marginTop: "3px",
                        flexShrink: 0,
                      }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Compare Plans Feature Matrix */}
      <section id="compare" aria-labelledby="compare-heading">
        <div
          style={{
            padding: "48px 32px 24px",
            borderBottom: "1px solid var(--hairline)",
          }}
        >
          <span className="eyebrow-mono">FEATURE MATRIX</span>
          <h2
            id="compare-heading"
            style={{ margin: "10px 0 0", fontSize: "1.8rem", fontWeight: 600 }}
          >
            Compare plans in detail
          </h2>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.92rem",
              minWidth: "640px",
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: "1px solid var(--hairline)",
                  background: "var(--bg-soft)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "16px 24px", width: "40%" }}>Capability</th>
                <th style={{ padding: "16px 24px" }}>Starter</th>
                <th style={{ padding: "16px 24px", color: "var(--accent-primary)" }}>
                  Pro Command
                </th>
                <th style={{ padding: "16px 24px" }}>Team & Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_MATRIX.map((group) => (
                <React.Fragment key={group.group}>
                  <tr style={{ background: "var(--bg-pill)" }}>
                    <th
                      colSpan={4}
                      style={{
                        textAlign: "left",
                        padding: "14px 24px",
                        fontFamily: "var(--font-jetbrains-mono), monospace",
                        fontSize: "0.78rem",
                        textTransform: "uppercase",
                        color: "var(--ink-muted)",
                        borderBottom: "1px solid var(--hairline)",
                      }}
                    >
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr
                      key={row.feature}
                      style={{ borderBottom: "1px solid var(--hairline-soft)" }}
                    >
                      <td style={{ padding: "14px 24px", fontWeight: 500 }}>
                        {row.feature}
                      </td>
                      {[row.starter, row.pro, row.team].map((val, i) => (
                        <td
                          key={i}
                          style={{
                            padding: "14px 24px",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {val === true ? (
                            <Check
                              size={17}
                              style={{ color: "var(--accent-primary)" }}
                              aria-label="Included"
                            />
                          ) : val === false ? (
                            <Minus
                              size={17}
                              style={{ color: "var(--ink-subtle)" }}
                              aria-label="Not included"
                            />
                          ) : (
                            <span style={{ color: "var(--ink)", fontWeight: 500 }}>
                              {val}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

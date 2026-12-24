"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/githena";

/**
 * Interactive 4-step workflow & CLI simulation for /workflow.
 */
export function WorkflowStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STEPS[activeIndex];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.15fr",
        borderBottom: "1px solid var(--hairline)",
      }}
      className="workflow-grid"
    >
      <div style={{ borderRight: "1px solid var(--hairline)" }}>
        {WORKFLOW_STEPS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "26px 28px",
                border: "none",
                borderBottom: "1px solid var(--hairline)",
                background: active ? "var(--accent-wash)" : "var(--bg-surface)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                transition: "background-color 160ms ease",
              }}
            >
              <span
                className="eyebrow-mono"
                style={{
                  color: active ? "var(--accent-primary)" : "var(--ink-muted)",
                }}
              >
                STEP {item.step}
              </span>
              <span
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                {item.title}
              </span>
              <span
                style={{
                  fontSize: "0.9rem",
                  color: "var(--ink-muted)",
                  lineHeight: 1.55,
                }}
              >
                {item.description}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="graph-paper"
        style={{
          padding: "36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "18px",
        }}
      >
        <div
          className="glass-card"
          style={{
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px 16px",
              borderBottom: "1px solid var(--hairline)",
              background: "var(--bg-surface)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.78rem",
              color: "var(--ink-muted)",
            }}
          >
            <Terminal size={14} style={{ color: "var(--accent-primary)" }} />
            <span>githena-cli — Step {current.step}</span>
          </div>

          <div
            style={{
              padding: "24px 20px",
              background: "var(--bg-surface)",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.86rem",
              lineHeight: 1.7,
            }}
          >
            <div style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--accent-primary)", marginRight: "8px" }}>
                $
              </span>
              {current.command}
            </div>
            <div
              style={{
                marginTop: "14px",
                padding: "12px 14px",
                borderRadius: "var(--radius-sm)",
                background: "var(--status-healthy-bg)",
                color: "var(--status-healthy)",
              }}
            >
              {current.output}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .workflow-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

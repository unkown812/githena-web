"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Check,
  Copy,
  Folder,
  GitBranch,
  GitPullRequest,
  Sparkles,
} from "lucide-react";
import { DEMO_REPOS } from "@/data/githena";

const FOLDERS = ["All", "Core Platform", "AI Analyzers", "Client Work", "Open Source"];

const MERMAID_SNIPPET = `flowchart LR
  GH[GitHub OAuth & Webhooks] --> IDX[Githena Portfolio Index]
  IDX --> FLD[Custom Workspace Folders]
  IDX --> HLT[Health & CI Monitor]
  IDX --> AST[AI Architecture Engine]
  AST --> MRD[Mermaid Diagram Generator]
  FLD --> BLK[Dry-Run Bulk Operations]`;

/**
 * Interactive Command Center preview seated inside a graph-paper tray
 * with subtle scroll-linked parallax depth.
 */
export function WorkspacePreview() {
  const [activeFolder, setActiveFolder] = useState("All");
  const [viewMode, setViewMode] = useState<"portfolio" | "mermaid">("portfolio");
  const [copied, setCopied] = useState(false);
  const trayRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      const el = trayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const offset = (rect.top + rect.height / 2 - viewportCenter) * -0.04;
      setParallaxY(Math.max(-18, Math.min(18, offset)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredRepos =
    activeFolder === "All"
      ? DEMO_REPOS
      : DEMO_REPOS.filter((r) => r.folder === activeFolder);

  const handleCopyMermaid = () => {
    navigator.clipboard?.writeText(MERMAID_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      ref={trayRef}
      className="graph-paper"
      style={{
        padding: "28px",
        borderTop: "1px solid var(--hairline)",
        borderBottom: "1px solid var(--hairline)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="glass-card"
        style={{
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          transition: "transform 120ms linear",
          boxShadow: "0 18px 48px rgba(22, 17, 41, 0.08)",
        }}
      >
        {/* Top Window Chrome */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            padding: "12px 18px",
            borderBottom: "1px solid var(--hairline)",
            background: "var(--bg-surface)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.78rem",
                color: "var(--ink)",
                fontWeight: 600,
              }}
            >
              <GitBranch size={14} style={{ color: "var(--accent-primary)" }} />
              githena-workspace / @dev-studio
            </span>
            <span
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.7rem",
                padding: "2px 8px",
                borderRadius: "9999px",
                background: "var(--status-healthy-bg)",
                color: "var(--status-healthy)",
              }}
            >
              SYNCED • 128 REPOS
            </span>
          </div>

          <div style={{ display: "flex", gap: "6px" }} role="tablist" aria-label="Workspace preview mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "portfolio"}
              onClick={() => setViewMode("portfolio")}
              style={{
                padding: "5px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--hairline)",
                background:
                  viewMode === "portfolio"
                    ? "var(--accent-primary)"
                    : "var(--bg-soft)",
                color:
                  viewMode === "portfolio" ? "var(--on-primary)" : "var(--ink)",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Portfolio & Health
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "mermaid"}
              onClick={() => setViewMode("mermaid")}
              style={{
                padding: "5px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--hairline)",
                background:
                  viewMode === "mermaid"
                    ? "var(--accent-primary)"
                    : "var(--bg-soft)",
                color:
                  viewMode === "mermaid" ? "var(--on-primary)" : "var(--ink)",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Sparkles size={13} />
              Mermaid Architecture
            </button>
          </div>
        </div>

        {viewMode === "portfolio" ? (
          <div style={{ background: "var(--bg-surface)" }}>
            {/* Folder Filter Bar */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                padding: "12px 18px",
                borderBottom: "1px solid var(--hairline-soft)",
              }}
            >
              {FOLDERS.map((folder) => {
                const active = activeFolder === folder;
                return (
                  <button
                    key={folder}
                    type="button"
                    onClick={() => setActiveFolder(folder)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "5px 11px",
                      borderRadius: "9999px",
                      border: `1px solid ${
                        active ? "var(--accent-primary)" : "var(--hairline)"
                      }`,
                      background: active ? "var(--accent-wash)" : "transparent",
                      color: active ? "var(--ink)" : "var(--ink-muted)",
                      fontSize: "0.8rem",
                      fontWeight: active ? 600 : 500,
                      cursor: "pointer",
                    }}
                  >
                    <Folder size={13} aria-hidden="true" />
                    {folder}
                  </button>
                );
              })}
            </div>

            {/* Repository Rows */}
            <div>
              {filteredRepos.map((repo) => (
                <div
                  key={repo.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.6fr 0.8fr 0.7fr 0.6fr",
                    alignItems: "center",
                    gap: "12px",
                    padding: "14px 18px",
                    borderBottom: "1px solid var(--hairline-soft)",
                    fontSize: "0.88rem",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--ink)" }}>
                      {repo.name}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px",
                        marginTop: "4px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-jetbrains-mono), monospace",
                          fontSize: "0.72rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {repo.folder} · {repo.language}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "3px 9px",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        background:
                          repo.status === "Healthy"
                            ? "var(--status-healthy-bg)"
                            : "var(--status-warn-bg)",
                        color:
                          repo.status === "Healthy"
                            ? "var(--status-healthy)"
                            : "var(--status-warn)",
                      }}
                    >
                      <Activity size={12} aria-hidden="true" />
                      {repo.health}% · {repo.status}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "0.78rem",
                      color: "var(--ink-muted)",
                    }}
                  >
                    <GitPullRequest size={13} aria-hidden="true" />
                    {repo.openPrs} PRs
                  </div>

                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "0.76rem",
                      color: "var(--ink-subtle)",
                    }}
                  >
                    {repo.updated}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            style={{
              background: "var(--bg-surface)",
              padding: "20px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "18px",
            }}
          >
            <div
              style={{
                border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-sm)",
                padding: "16px",
                background: "var(--bg-soft)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <span className="eyebrow-mono" style={{ fontSize: "0.72rem" }}>
                  GENERATED MERMAID SOURCE
                </span>
                <button
                  type="button"
                  onClick={handleCopyMermaid}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "4px 9px",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--hairline-strong)",
                    background: "var(--bg-surface)",
                    color: "var(--ink)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                  }}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre
                style={{
                  margin: 0,
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "0.76rem",
                  lineHeight: 1.55,
                  color: "var(--ink-body)",
                  overflowX: "auto",
                }}
              >
                {MERMAID_SNIPPET}
              </pre>
            </div>

            <div
              style={{
                border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-sm)",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              <span className="eyebrow-mono" style={{ fontSize: "0.72rem" }}>
                VISUAL TOPOLOGY PREVIEW
              </span>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "0.75rem",
                }}
              >
                {[
                  "GitHub OAuth & Webhooks",
                  "Githena Portfolio Index",
                  "Custom Workspace Folders",
                  "AI Architecture Engine",
                  "Mermaid Diagram Gen",
                  "Dry-Run Bulk Ops",
                ].map((node) => (
                  <div
                    key={node}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--accent-lavender)",
                      background: "var(--accent-wash)",
                      color: "var(--ink)",
                      fontWeight: 500,
                    }}
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

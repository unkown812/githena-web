"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, Sparkles, X } from "lucide-react";

/**
 * Provides global interactive polish:
 * 1. Subtle GPU-accelerated custom cursor ring on desktop pointer-fine devices
 * 2. Back-to-top button after scrolling
 * 3. Sticky floating CTA pill (dismissible)
 */
export function InteractiveChrome() {
  const [showFloating, setShowFloating] = useState(false);
  const [ctaDismissed, setCtaDismissed] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const el = cursorRef.current;
    if (!el) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          el.style.transform = `translate3d(${targetX - 14}px, ${targetY - 14}px, 0)`;
          el.style.opacity = "1";
          rafId = 0;
        });
      }
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Subtle Custom Cursor Ring (desktop pointer-fine only) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "28px",
          height: "28px",
          borderRadius: "9999px",
          border: "1.5px solid var(--accent-lavender)",
          backgroundColor: "rgba(155, 142, 196, 0.08)",
          pointerEvents: "none",
          zIndex: 90,
          opacity: 0,
          transition: "opacity 200ms ease",
          willChange: "transform",
        }}
      />

      {/* Floating Bottom Controls: Sticky CTA + Back To Top */}
      {showFloating && (
        <div
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {!ctaDismissed && (
            <div
              className="glass-card"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 8px 6px 14px",
                borderRadius: "9999px",
                boxShadow: "0 10px 30px rgba(22, 17, 41, 0.12)",
              }}
            >
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "var(--ink)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                <Sparkles
                  size={14}
                  style={{ color: "var(--accent-primary)" }}
                  aria-hidden="true"
                />
                <span>Try Githena Free</span>
              </Link>
              <button
                type="button"
                onClick={() => setCtaDismissed(true)}
                aria-label="Dismiss sticky call to action"
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "9999px",
                  border: "none",
                  background: "var(--bg-control)",
                  color: "var(--ink-muted)",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                }}
              >
                <X size={12} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="glass-card"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "9999px",
              display: "grid",
              placeItems: "center",
              color: "var(--ink)",
              cursor: "pointer",
              boxShadow: "0 10px 30px rgba(22, 17, 41, 0.12)",
            }}
          >
            <ArrowUp size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

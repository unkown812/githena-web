"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

/**
 * Fused email input + primary CTA in the Home hero.
 */
export function HeroQuickForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email to continue.");
      return;
    }
    setError("");
    router.push(`/contact?email=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={onSubmit} noValidate style={{ maxWidth: "520px", width: "100%" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          padding: "5px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--hairline-strong)",
          background: "var(--bg-control)",
        }}
      >
        <label htmlFor="hero-email" className="skip-link">
          Work or developer email
        </label>
        <input
          id="hero-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@company.dev"
          style={{
            flex: "1 1 220px",
            minWidth: 0,
            height: "43px",
            padding: "0 14px",
            borderRadius: "var(--radius-sm)",
            border: "none",
            background: "var(--bg-surface)",
            color: "var(--ink)",
            fontSize: "0.95rem",
          }}
        />
        <button type="submit" className="btn-primary" style={{ flexShrink: 0 }}>
          <span>Start Free Workspace</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p
          role="alert"
          style={{
            margin: "8px 0 0",
            fontSize: "0.84rem",
            color: "var(--status-error)",
          }}
        >
          {error}
        </p>
      )}
    </form>
  );
}

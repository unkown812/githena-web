"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PRIMARY_NAV } from "@/data/site";
import { CAPABILITIES } from "@/data/githena";
import { useTheme } from "./ThemeProvider";
import styles from "./Navbar.module.css";

/**
 * Fixed glassmorphic top navigation bar with active state,
 * Dark/Light theme toggle, quick-search modal (`/`), and mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Global keyboard shortcut: `/` opens search, `Escape` closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "/" && !isInput) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pageMatches = PRIMARY_NAV.filter(
      (item) =>
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q)
    ).map((item) => ({
      title: item.label,
      subtitle: item.description ?? "Page",
      href: item.href,
      tag: "Page",
    }));

    const capMatches = CAPABILITIES.filter(
      (cap) =>
        !q ||
        cap.title.toLowerCase().includes(q) ||
        cap.summary.toLowerCase().includes(q) ||
        cap.eyebrow.toLowerCase().includes(q)
    )
      .slice(0, 5)
      .map((cap) => ({
        title: cap.title,
        subtitle: cap.summary,
        href: `/features#${cap.id}`,
        tag: cap.eyebrow,
      }));

    return [...pageMatches, ...capMatches];
  }, [query]);

  return (
    <>
      <header
        className={styles.header}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          e.currentTarget.style.setProperty("--lg-x", `${x.toFixed(1)}%`);
          e.currentTarget.style.setProperty("--lg-y", `${y.toFixed(1)}%`);
        }}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label="Githena Home">
            <Image
              src="/namebrand.png"
              alt="Githena"
              width={140}
              height={32}
              priority
              className="brand-logo-adaptive"
              style={{ height: "28px", width: "auto" }}
            />
          </Link>

          <nav aria-label="Primary navigation">
            <ul className={styles.navList}>
              {PRIMARY_NAV.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${
                        isActive ? styles.navLinkActive : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.searchTrigger}
              onClick={() => setSearchOpen(true)}
              aria-label="Search Githena pages and capabilities"
            >
              <Search size={14} aria-hidden="true" />
              <span>Search</span>
              <kbd className={styles.kbdHint}>/</kbd>
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <Moon size={16} aria-hidden="true" />
              ) : (
                <Sun size={16} aria-hidden="true" />
              )}
            </button>

            <Link href="/contact" className={styles.ctaBtn}>
              Get Started
            </Link>

            <button
              type="button"
              className={`${styles.iconBtn} ${styles.mobileToggle}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`${styles.mobileDrawer} glass-surface`}
          role="dialog"
          aria-label="Mobile navigation"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileLink} ${
                  isActive ? styles.mobileLinkActive : ""
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
          >
            <Search size={16} aria-hidden="true" />
            Search capabilities
          </button>
          <Link
            href="/contact"
            className="btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Request Early Access
          </Link>
        </div>
      )}

      {/* Quick Search Command Modal */}
      {searchOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation search"
        >
          <div
            className={styles.modalPanel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalInputRow}>
              <Search size={16} style={{ color: "var(--ink-muted)" }} />
              <input
                type="search"
                className={styles.modalInput}
                placeholder="Search pages, features, Mermaid diagrams, bulk ops..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label="Search Githena"
              />
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={15} />
              </button>
            </div>
            <div className={styles.modalResults}>
              {searchResults.length === 0 ? (
                <p
                  style={{
                    padding: "20px 12px",
                    textAlign: "center",
                    color: "var(--ink-muted)",
                    fontSize: "0.9rem",
                  }}
                >
                  No matching pages or capabilities found.
                </p>
              ) : (
                searchResults.map((res) => (
                  <Link
                    key={`${res.href}-${res.title}`}
                    href={res.href}
                    className={styles.modalItem}
                    onClick={() => setSearchOpen(false)}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.92rem" }}>
                        {res.title}
                      </div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {res.subtitle}
                      </div>
                    </div>
                    <span className="eyebrow-mono" style={{ fontSize: "0.68rem" }}>
                      {res.tag}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

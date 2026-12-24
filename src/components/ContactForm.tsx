"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  githubHandle: string;
  repoCount: string;
  inquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    githubHandle: "",
    repoCount: "25-100",
    inquiryType: "Early Access",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.githubHandle.trim()) {
      next.githubHandle = "Enter your GitHub username or organization name.";
    }
    if (form.message.trim().length < 15) {
      next.message =
        "Please share a brief note about your repository workflow (min 15 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        style={{
          padding: "36px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--accent-primary)",
          background: "var(--accent-wash)",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            color: "var(--accent-primary)",
            fontWeight: 700,
            fontSize: "1.15rem",
          }}
        >
          <CheckCircle2 size={22} />
          <span>Request received for @{form.githubHandle.replace(/^@/, "")}</span>
        </div>
        <p style={{ margin: 0, color: "var(--ink-body)" }}>
          Thanks, {form.name}. We&apos;ve logged your{" "}
          <strong>{form.inquiryType}</strong> inquiry and will reply to{" "}
          <strong>{form.email}</strong> within one business day.
        </p>
        <div>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                email: "",
                githubHandle: "",
                repoCount: "25-100",
                inquiryType: "Early Access",
                message: "",
              });
            }}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const inputStyle = (hasError?: boolean): React.CSSProperties => ({
    width: "100%",
    height: "42px",
    padding: "0 12px",
    borderRadius: "var(--radius-sm)",
    border: `1px solid ${hasError ? "var(--status-error)" : "var(--hairline-strong)"}`,
    background: "var(--bg-surface)",
    color: "var(--ink)",
    fontSize: "0.94rem",
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ display: "flex", flexDirection: "column", gap: "18px" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        <div>
          <label
            htmlFor="contact-name"
            style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Ada Lovelace"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            style={inputStyle(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="err-name" style={{ margin: "6px 0 0", fontSize: "0.82rem", color: "var(--status-error)" }}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
          >
            Work or Developer Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="ada@analytical.dev"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            style={inputStyle(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="err-email" style={{ margin: "6px 0 0", fontSize: "0.82rem", color: "var(--status-error)" }}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
        }}
      >
        <div>
          <label
            htmlFor="contact-github"
            style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
          >
            GitHub Handle or Org *
          </label>
          <input
            id="contact-github"
            type="text"
            value={form.githubHandle}
            onChange={(e) => updateField("githubHandle", e.target.value)}
            placeholder="@your-org"
            aria-invalid={Boolean(errors.githubHandle)}
            aria-describedby={errors.githubHandle ? "err-github" : undefined}
            style={inputStyle(Boolean(errors.githubHandle))}
          />
          {errors.githubHandle && (
            <p id="err-github" style={{ margin: "6px 0 0", fontSize: "0.82rem", color: "var(--status-error)" }}>
              {errors.githubHandle}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-repos"
            style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
          >
            Repositories Managed
          </label>
          <select
            id="contact-repos"
            value={form.repoCount}
            onChange={(e) => updateField("repoCount", e.target.value)}
            style={inputStyle()}
          >
            <option value="1-25">1 – 25 repos</option>
            <option value="25-100">25 – 100 repos</option>
            <option value="100-500">100 – 500 repos</option>
            <option value="500+">500+ repos (Enterprise)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-type"
            style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
          >
            Inquiry Type
          </label>
          <select
            id="contact-type"
            value={form.inquiryType}
            onChange={(e) => updateField("inquiryType", e.target.value)}
            style={inputStyle()}
          >
            <option value="Early Access">Start Free / Early Access</option>
            <option value="Team Demo">Team & Enterprise Demo</option>
            <option value="Security Review">Security & OAuth Review</option>
            <option value="General Support">General Support</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          style={{ display: "block", fontWeight: 600, marginBottom: "6px", fontSize: "0.9rem" }}
        >
          How can Githena help your portfolio? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Tell us about your repositories, folder structure, or team workflow..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          style={{
            ...inputStyle(Boolean(errors.message)),
            height: "auto",
            padding: "12px",
            resize: "vertical",
          }}
        />
        {errors.message && (
          <p id="err-message" style={{ margin: "6px 0 0", fontSize: "0.82rem", color: "var(--status-error)" }}>
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <button type="submit" className="btn-primary">
          <Send size={15} aria-hidden="true" />
          <span>Submit Request</span>
        </button>
      </div>
    </form>
  );
}

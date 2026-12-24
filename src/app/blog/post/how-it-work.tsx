import { Reveal } from "@/components/Reveal";

export default function HowItWorks() {
  return (
    <div className="reveal-up">
      <Reveal>
        <span className="eyebrow-mono">HOW IT WORKS & ARCHITECTURE</span>
        <h1 style={{ fontSize: "clamp(2.1rem, 4vw, 3.1rem)", fontWeight: 500 }}>
          From scattered GitHub repos to a unified command loop
        </h1>
        <p style={{ margin: 0, color: "var(--ink-muted)" }}>
          Githena layers cleanly over your existing GitHub account in four non-destructive steps—no migrations, no vendor lock-in, and full dry-run protection on every bulk action.
        </p>
      </Reveal>
    </div>
  );
}

import { Reveal } from "@/components/Reveal";

export default function IntroductionToGithena() {
  return (
    <div className="reveal-up">
      <Reveal>
        <span className="eyebrow-mono">INTRODUCTION TO GITHENA</span>
        <h1 style={{ fontSize: "clamp(2.35rem, 4.8vw, 3.65rem)", fontWeight: 500 }}>
          Githena — Your AI-Powered GitHub Command Center
        </h1>
        <p style={{ margin: 0, color: "var(--ink-muted)" }}>
          From scattered GitHub repos to a unified command loop.
        </p>
      </Reveal>
    </div>
  );
}

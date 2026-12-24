import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog & Tutorials",
  description: "How Githena works, how it analyzes repositories, and how to get started.",
};

export default function BlogIndex() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link href="/blog/introduction-to-githena" className="btn-secondary">Introduction to Githena</Link>
      <Link href="/blog/how-it-work" className="btn-secondary">How It Works & Architecture</Link>
      <Link href="/blog/tutorials" className="btn-secondary">Tutorials & Guides</Link>
    </main>
  );
}

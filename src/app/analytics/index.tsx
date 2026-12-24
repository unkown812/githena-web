import Link from "next/link";

export default function Analytics() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Link href="/features#sync" className="btn-secondary">Sync & AI Architecture Analysis</Link>
      <Link href="/features#architecture" className="btn-secondary">Architecture Analysis</Link>
      <Link href="/pricing#compare" className="btn-secondary">Compare Plans</Link>
    </main>
  );
}

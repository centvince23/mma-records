// app/fighters/[slug]/page.tsx
import Link from "next/link";
import { fighters } from "../../fighters";
import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

// Prebuild these pages at build-time on Vercel
export function generateStaticParams() {
  return fighters.map((f) => ({ slug: f.slug }));
}

export default function FighterProfile({ params }: Props) {
  const fighter = fighters.find((f) => f.slug === params.slug);
  if (!fighter) return notFound();

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem", maxWidth: 720 }}>
      <p style={{ marginBottom: "1rem" }}>
        <Link href="/">{`← Back`}</Link>
      </p>

      <h1 style={{ marginBottom: 0 }}>{fighter.name}</h1>
      <p style={{ marginTop: 4, color: "#666" }}>{fighter.weightClass}</p>

      <div style={{ marginTop: "1.5rem" }}>
        <p><strong>Record:</strong> {fighter.record}</p>
        {fighter.country && <p><strong>Country:</strong> {fighter.country}</p>}
        {fighter.style && <p><strong>Style:</strong> {fighter.style}</p>}
        {fighter.camp && <p><strong>Camp:</strong> {fighter.camp}</p>}
      </div>
    </main>
  );
}


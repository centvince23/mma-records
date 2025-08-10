import Link from "next/link";
import { fighters } from "./fighters";

export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>MMA Fighter Records</h1>
      <ul style={{ lineHeight: 1.8 }}>
        {fighters.map((f) => (
          <li key={f.slug}>
            <Link href={`/fighters/${f.slug}`}>{f.name}</Link> — {f.record}
          </li>
        ))}
      </ul>
    </main>
  );
}


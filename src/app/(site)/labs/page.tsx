import type { Metadata } from "next";
import Link from "next/link";
import { LABS } from "@/content/labs";

export const metadata: Metadata = { title: "Labs" };

export default function LabsPage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>Labs</h1>
          <p className="lead" style={{ marginTop: 8 }}>Safe practice spaces for assistants, agents, MCP and coding agents. All the data is pretend, so nothing real can break.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid">
          {LABS.map((l) => (
            <Link key={l.id} href={l.id === "studio" ? "/studio" : `/labs/${l.id}`} className="ccard">
              <span className="tag">{l.tag}</span>
              <h3>{l.name}</h3>
              <span className="sub">{l.what}</span>
              <span className="sub" style={{ marginTop: "auto", color: "var(--blue)", fontWeight: 700 }}>Open lab →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

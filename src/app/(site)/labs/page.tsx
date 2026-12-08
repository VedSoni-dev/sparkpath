import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Gamepad2, Plug, ShieldCheck, Workflow } from "lucide-react";
import { LABS } from "@/content/labs";
import { MagicCard } from "@/components/ui/magic-card";

const ICONS = { studio: Gamepad2, office: Briefcase, mcp: Plug, code: Code2, agent: Workflow } as const;

export const metadata: Metadata = { title: "Labs", description: "Practice with AI in safe sandboxes: an office with an AI assistant, MCP connections, a coding agent and an agent builder.", alternates: { canonical: "/labs" } };

export default function LabsPage() {
  return (
    <main className="labx labx-page">
      <header className="labx-head">
        <div>
          <h1>Labs</h1>
          <p>Practice spaces for assistants, agents, MCP and coding agents. Every lab runs on pretend data, so nothing real can break.</p>
        </div>
      </header>
      <div className="labx-body">
        <div className="labx-grid">
          {LABS.map((l) => {
            const Icon = ICONS[l.id as keyof typeof ICONS] ?? Workflow;
            return (
              <Link key={l.id} href={l.id === "studio" ? "/studio" : `/labs/${l.id}`} className={`labx-card${l.id === "studio" ? " big" : ""}`}>
                <MagicCard glow={l.id === "studio" ? "#f08c2e" : "var(--route)"}>
                  <span className="lc-ico" aria-hidden><Icon size={18} strokeWidth={1.8} /></span>
                  <span className="lc-tag">{l.tag}</span>
                  <h3>{l.name}</h3>
                  <p>{l.what}</p>
                  <span className="lc-go">Open lab <ArrowRight size={14} aria-hidden /></span>
                </MagicCard>
              </Link>
            );
          })}
        </div>
        <p className="labx-note"><ShieldCheck size={15} aria-hidden /> Assistants in the labs ask before anything risky, and you can deny any action.</p>
      </div>
    </main>
  );
}

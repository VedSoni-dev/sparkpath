"use client";

import Link from "next/link";
import { useState } from "react";
import { courseBySlug } from "@/content/catalog";
import { setProfile, useProgress } from "@/lib/progress";
import { CourseCard } from "@/components/CourseCard";
import { Sparky } from "@/components/Sparky";

const ROLES: { id: string; label: string; note: string; path: string[] }[] = [
  { id: "Sprout (5–7)", label: "I'm 5 to 7", note: "With a grown-up", path: ["kind-and-safe", "real-or-pretend", "draw-with-words", "hello-ai"] },
  { id: "Explorer (8–10)", label: "I'm 8 to 10", note: "Chatbots, pictures, stories", path: ["talking-to-chatbots", "draw-with-words-2", "stay-safe-with-ai", "spot-the-fake"] },
  { id: "Maker (11–13)", label: "I'm 11 to 13", note: "Bots, games, comics", path: ["talking-to-chatbots", "draw-with-words-2", "build-a-bot", "make-a-game-with-ai"] },
  { id: "Teen", label: "I'm a teen", note: "School, creating, careers", path: ["ai-101", "prompting-essentials", "research-and-fact-checking", "ai-for-school-honestly"] },
  { id: "College student", label: "I'm in college", note: "Research, writing, studying", path: ["prompting-essentials", "learn-anything", "research-and-fact-checking", "writing-with-ai"] },
  { id: "Finance and business", label: "I'm in finance or business", note: "Models, Excel, analysis", path: ["prompting-essentials", "coding-agents-for-excel", "ai-in-finance", "ai-for-data-analysis"] },
  { id: "Science and health", label: "I'm in science or health", note: "Papers, data, lab work", path: ["research-and-fact-checking", "ai-in-scientific-research", "ai-for-data-analysis", "ai-in-healthcare"] },
  { id: "New to AI", label: "I'm new to AI", note: "Start from zero", path: ["ai-101", "prompting-essentials", "research-and-fact-checking", "privacy-and-safety"] },
  { id: "AI at work", label: "I want AI for work", note: "Email, docs, meetings, MCP", path: ["ai-101", "prompting-essentials", "core-work-skills", "connectors-and-mcp-for-non-coders"] },
  { id: "Creator", label: "I make things", note: "Images, writing, video", path: ["prompting-essentials", "draw-with-words-2", "image-generation", "writing-with-ai"] },
  { id: "Builder", label: "I want to build with AI", note: "IDEs, coding agents, MCP", path: ["how-chatbots-think", "prompting-essentials", "vibe-coding-101", "working-with-coding-agents"] },
  { id: "Teacher or parent", label: "I'm a teacher or parent", note: "Help kids use AI well", path: ["ai-101", "talking-to-chatbots", "teaching-with-ai", "parents-guide-to-ai"] },
];

export default function StartPage() {
  const p = useProgress();
  const [pick, setPick] = useState<string | null>(null);
  const role = ROLES.find((r) => r.id === (pick ?? p.profile?.role));

  return (
    <main className="band">
      <div className="wrap">
        <div className="row" style={{ alignItems: "flex-end", flexWrap: "nowrap", gap: 16 }}>
          <Sparky mood={role ? "cheer" : "wave"} size={110} />
          <div className="bubble">
            <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)" }}>{role ? "Here's your path!" : "Who are you?"}</h1>
            <p className="sub" style={{ margin: "6px 0 0" }}>Pick one. You can change it anytime, and still jump into any course.</p>
          </div>
        </div>
        <div className="grid" style={{ marginTop: 26 }}>
          {ROLES.map((r) => (
            <button
              key={r.id}
              className="btn"
              aria-pressed={role?.id === r.id}
              style={{ minHeight: 84, flexDirection: "column", alignItems: "flex-start", textAlign: "left" }}
              onClick={() => {
                setPick(r.id);
                setProfile({ role: r.id, path: r.path });
              }}
            >
              <span style={{ font: "600 19px var(--display)" }}>{r.label}</span>
              <span style={{ fontWeight: 600, fontSize: 14, opacity: 0.8 }}>{r.note}</span>
            </button>
          ))}
        </div>
        {role && (
          <section className="step-in" style={{ marginTop: 34 }}>
            <h2>Your path: {role.id}</h2>
            <div className="grid" style={{ marginTop: 14 }}>
              {role.path.map((s) => {
                const c = courseBySlug(s);
                return c ? <CourseCard key={s} course={c} /> : null;
              })}
            </div>
            <Link href="/" className="btn go" style={{ marginTop: 18 }}>
              Save and start
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}

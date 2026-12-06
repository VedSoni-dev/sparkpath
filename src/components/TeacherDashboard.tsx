"use client";

import Link from "next/link";
import { useState } from "react";
import { COURSES, courseBySlug, SUBJECTS } from "@/content/catalog";
import { lessonsFor } from "@/content/lessons/index";
import { classStore } from "@/lib/store";

/** Sample learners so the grid shows what a real class looks like. Clearly labelled as samples. */
const SAMPLE = ["Ava (sample)", "Ben (sample)", "Chloe (sample)", "Dev (sample)", "Emi (sample)", "Femi (sample)"];
const seeded = (s: string) => {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
};

export function TeacherDashboard() {
  const { cls } = classStore.use();
  const [name, setName] = useState("");
  const [tab, setTab] = useState<"progress" | "assign" | "share">("progress");
  const [pick, setPick] = useState("kids");

  if (!cls)
    return (
      <div className="panel" style={{ padding: 24, maxWidth: 560 }}>
        <h2>Create your class</h2>
        <p className="sub" style={{ marginTop: 6 }}>You&apos;ll get a join code to share. You can assign any course afterwards.</p>
        <form
          className="row"
          style={{ marginTop: 14 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            const code = Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
            classStore.set(() => ({ cls: { name: name.trim(), code, assigned: ["talking-to-chatbots", "stay-safe-with-ai"], created: new Date().toISOString().slice(0, 10) } }));
          }}
        >
          <input className="field" style={{ flex: 1 }} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Year 5 Maple" aria-label="Class name" />
          <button className="btn go" disabled={!name.trim()}>Create class</button>
        </form>
      </div>
    );

  const assigned = cls.assigned.map(courseBySlug).filter((c) => !!c);
  const toggle = (slug: string) => classStore.set((v) => ({ cls: v.cls && { ...v.cls, assigned: v.cls.assigned.includes(slug) ? v.cls.assigned.filter((s) => s !== slug) : [...v.cls.assigned, slug] } }));
  const joinUrl = typeof window !== "undefined" ? `${window.location.origin}/join?code=${cls.code}&n=${encodeURIComponent(cls.name)}&c=${cls.assigned.join(",")}` : "";

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <span className="eyebrow">Class</span>
          <h2>{cls.name}</h2>
        </div>
        <div className="panel row" style={{ padding: "10px 16px" }}>
          <span className="sub">Join code</span>
          <b style={{ font: "900 24px ui-monospace, Menlo, monospace", letterSpacing: ".12em" }}>{cls.code}</b>
        </div>
      </div>
      <div className="tabs" role="tablist">
        {(["progress", "assign", "share"] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t === "progress" ? "Progress" : t === "assign" ? `Assignments (${assigned.length})` : "Share and settings"}
          </button>
        ))}
      </div>

      {tab === "progress" && (
        <>
          <p className="note">These learners are <b>samples</b> so you can see how the grid works. Real students will appear here once class accounts (Sign in with publik) are switched on.</p>
          {assigned.map((c) => {
            const ls = lessonsFor(c.slug);
            return (
              <div key={c.slug} className="panel" style={{ padding: 0 }}>
                <div className="row" style={{ justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid var(--line)" }}>
                  <Link href={`/learn/${c.slug}`}><b>{c.title}</b></Link>
                  <span className="sub">{ls.length} lessons</span>
                </div>
                <div className="scroll-x">
                  <table className="t">
                    <thead>
                      <tr>
                        <th>Learner</th>
                        {ls.map((l, i) => <th key={l.slug} title={l.title}>L{i + 1}</th>)}
                        <th>Done</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SAMPLE.map((s) => {
                        const reach = seeded(s + c.slug) % (ls.length + 2);
                        const n = Math.min(reach, ls.length);
                        return (
                          <tr key={s}>
                            <td style={{ whiteSpace: "nowrap" }}>{s}</td>
                            {ls.map((l, i) => <td key={l.slug}><span className={`cell${i < n ? " done" : i === n ? " part" : ""}`} title={i < n ? "Done" : i === n ? "Started" : "Not started"} /></td>)}
                            <td>{Math.round((n / Math.max(ls.length, 1)) * 100)}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
          {!assigned.length && <p className="lead">No courses assigned yet. Open the Assignments tab.</p>}
          <div className="legend"><span><i className="cell done" /> done</span><span><i className="cell part" /> started</span><span><i className="cell" /> not started</span></div>
        </>
      )}

      {tab === "assign" && (
        <>
          <div className="chips">
            {SUBJECTS.map((s) => <button key={s.id} className="btn small" aria-pressed={pick === s.id} onClick={() => setPick(s.id)}>{s.name}</button>)}
          </div>
          <div className="panel">
            <table className="t">
              <tbody>
                {COURSES.filter((c) => c.subject === pick).map((c) => (
                  <tr key={c.slug}>
                    <td><b>{c.title}</b><span className="sub" style={{ display: "block" }}>{c.level} · {lessonsFor(c.slug).length} lessons</span></td>
                    <td style={{ textAlign: "right" }}>
                      <button className={`btn small ${cls.assigned.includes(c.slug) ? "ok" : ""}`} onClick={() => toggle(c.slug)}>
                        {cls.assigned.includes(c.slug) ? "Assigned ✓" : "Assign"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "share" && (
        <div className="panel" style={{ padding: 20, display: "grid", gap: 12, maxWidth: 640 }}>
          <b>Join link</b>
          <div className="row">
            <input className="field" readOnly value={joinUrl} style={{ flex: 1 }} aria-label="Join link" />
            <button className="btn" onClick={() => navigator.clipboard?.writeText(joinUrl)}>Copy</button>
          </div>
          <p className="sub">Students open the link, type their first name only, and get the assigned courses as their path. No email needed.</p>
          <p className="sub">Teaching tips are in the course <Link href="/learn/running-sparkpath-in-class">Running Sparkpath in class</Link>.</p>
          <button className="btn small danger" style={{ justifySelf: "start" }} onClick={() => confirm("Delete this class from this browser?") && classStore.set(() => ({ cls: null }))}>Delete class</button>
        </div>
      )}
    </div>
  );
}

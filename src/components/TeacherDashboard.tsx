"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { COURSES, courseBySlug, SUBJECTS } from "@/content/catalog";
import { lessonId, lessonsFor } from "@/content/lessons/index";
import { classApi, type Roster } from "@/lib/classes";
import { classStore, type ClassData } from "@/lib/store";

const DEFAULT_COURSES = ["talking-to-chatbots", "stay-safe-with-ai"];
type Live = NonNullable<ClassData> & { ownerKey: string };

function ago(day: string) {
  if (!day) return "";
  const d = Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(day)) / 864e5);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

function CreateClass({ legacy }: { legacy?: NonNullable<ClassData> }) {
  const [name, setName] = useState(legacy?.name ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const create = async () => {
    if (!name.trim() || busy) return;
    setBusy(true);
    setErr("");
    try {
      const r = await classApi<{ code: string; ownerKey: string; name: string; assigned: string[]; created: string }>("create", { name: name.trim(), assigned: legacy?.assigned ?? DEFAULT_COURSES });
      classStore.set(() => ({ cls: { name: r.name, code: r.code, assigned: r.assigned, created: r.created, ownerKey: r.ownerKey } }));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="panel" style={{ padding: 24, maxWidth: 600, display: "grid", gap: 12 }}>
      <h2>{legacy ? "Turn on live progress" : "Create your class"}</h2>
      <p className="sub" style={{ margin: 0 }}>
        {legacy
          ? "This class was made before live classes and only exists in this browser. Turn it on to get a new join code. Students who join with it show up here with their real progress."
          : "You'll get a 6-character join code. Students sign in, type the code and their first name, and their progress in your courses shows up here."}
      </p>
      <form className="row" onSubmit={(e) => { e.preventDefault(); void create(); }}>
        <input className="field" style={{ flex: 1 }} value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} placeholder="e.g. Year 5 Maple" aria-label="Class name" />
        <button className="btn go" disabled={!name.trim() || busy}>{busy ? "Creating…" : legacy ? "Turn on" : "Create class"}</button>
      </form>
      {err && <p className="note" role="alert">{err}</p>}
      <p className="sub" style={{ margin: 0 }}>Only first names and which lessons are done are shared with you. No emails, no chats.</p>
    </div>
  );
}

export function TeacherDashboard() {
  const { cls } = classStore.use();
  if (!cls) return <CreateClass />;
  if (!cls.ownerKey) return <CreateClass legacy={cls} />;
  return <LiveClass cls={cls as Live} />;
}

function LiveClass({ cls }: { cls: Live }) {
  const [tab, setTab] = useState<"progress" | "assign" | "share">("progress");
  const [pick, setPick] = useState("kids");
  const [roster, setRoster] = useState<Roster | null>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRoster(await classApi<Roster>("roster", { code: cls.code, ownerKey: cls.ownerKey }));
      setErr("");
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [cls.code, cls.ownerKey]);

  useEffect(() => {
    const first = setTimeout(() => void load(), 0);
    const t = setInterval(() => document.visibilityState === "visible" && void load(), 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [load]);

  const assigned = cls.assigned.map(courseBySlug).filter((c) => !!c);
  const toggle = (slug: string) => {
    const next = cls.assigned.includes(slug) ? cls.assigned.filter((s) => s !== slug) : [...cls.assigned, slug];
    classStore.set((v) => ({ cls: v.cls && { ...v.cls, assigned: next } }));
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => void classApi("update", { code: cls.code, ownerKey: cls.ownerKey, assigned: next }).catch((e) => setErr((e as Error).message)), 800);
  };
  const remove = async (id: string, name: string) => {
    if (!confirm(`Remove ${name} from ${cls.name}? Their own progress stays on their account.`)) return;
    await classApi("remove", { code: cls.code, ownerKey: cls.ownerKey, memberId: id }).catch((e) => setErr((e as Error).message));
    void load();
  };
  const joinUrl = typeof window !== "undefined" ? `${window.location.origin}/join?code=${cls.code}` : "";
  const members = roster?.members ?? [];

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <span className="eyebrow">Class · live</span>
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
            {t === "progress" ? `Progress (${members.length})` : t === "assign" ? `Assignments (${assigned.length})` : "Share and settings"}
          </button>
        ))}
      </div>
      {err && <p className="note" role="alert">{err}</p>}

      {tab === "progress" && (
        <>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <p className="sub" style={{ margin: 0 }}>
              {members.length ? `${members.length} ${members.length === 1 ? "learner" : "learners"}. Progress arrives a few seconds after each lesson.` : roster ? "" : "Loading the class…"}
            </p>
            <button className="btn small" onClick={() => void load()} disabled={loading}>{loading ? "Refreshing…" : "Refresh"}</button>
          </div>
          {roster && !members.length && (
            <div className="panel" style={{ padding: 20, display: "grid", gap: 8 }}>
              <b>No one has joined yet</b>
              <p className="sub" style={{ margin: 0 }}>
                Put the code <b>{cls.code}</b> on the board, or share the join link from the Share tab. Students sign in, enter their first name, and appear here.
              </p>
            </div>
          )}
          {!!members.length &&
            assigned.map((c) => {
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
                          <th>Last seen</th>
                        </tr>
                      </thead>
                      <tbody>
                        {members.map((m) => {
                          const set = new Set(m.done);
                          const n = ls.filter((l) => set.has(lessonId(c.slug, l.slug))).length;
                          return (
                            <tr key={m.id}>
                              <td style={{ whiteSpace: "nowrap" }}>{m.name}</td>
                              {ls.map((l) => {
                                const d = set.has(lessonId(c.slug, l.slug));
                                return <td key={l.slug}><span className={`cell${d ? " done" : ""}`} title={`${l.title}: ${d ? "done" : "not yet"}`} /></td>;
                              })}
                              <td>{Math.round((n / Math.max(ls.length, 1)) * 100)}%</td>
                              <td className="sub" style={{ whiteSpace: "nowrap" }}>{ago(m.updated)}</td>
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
          {!!members.length && <div className="legend"><span><i className="cell done" /> done</span><span><i className="cell" /> not yet</span></div>}
          {!!members.length && (
            <div className="panel" style={{ padding: 0 }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)" }}><b>Roster</b></div>
              <table className="t">
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td><b>{m.name}</b><span className="sub" style={{ display: "block" }}>joined {ago(m.joined)} · {m.xp} XP</span></td>
                      <td style={{ textAlign: "right" }}><button className="btn small" onClick={() => void remove(m.id, m.name)}>Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {tab === "assign" && (
        <>
          <p className="sub" style={{ margin: 0 }}>Changes reach students the next time they open Sparkpath.</p>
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
          <p className="sub">Students sign in with publik, then type their first name. Or they go to <b>Join a class</b> and type the code <b>{cls.code}</b>.</p>
          <p className="sub">You see first names and which lessons in your assigned courses are done. Nothing else from their account is shared.</p>
          <p className="sub">Teaching tips are in the course <Link href="/learn/running-sparkpath-in-class">Running Sparkpath in class</Link>.</p>
          <button
            className="btn small danger"
            style={{ justifySelf: "start" }}
            onClick={async () => {
              if (!confirm(`Delete ${cls.name}? The code stops working and the class list is erased. Students keep their own progress.`)) return;
              try {
                await classApi("delete", { code: cls.code, ownerKey: cls.ownerKey });
                classStore.set(() => ({ cls: null }));
              } catch (e) {
                setErr((e as Error).message);
              }
            }}
          >
            Delete class
          </button>
        </div>
      )}
    </div>
  );
}

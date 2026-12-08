"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/lib/types";
import { parentStore } from "@/lib/store";
import { readFolder, savePiece } from "@/lib/folder";
import { Coach, PlanNotice, post, type Report } from "./steps";

type Make = Extract<Step, { type: "make" }>;
type Draft = { text: string; ticks: boolean[]; saved: boolean };

const draftKey = (id: string) => `sparkpath:make:${id}`;

/**
 * The lesson's piece: ask the AI for a start, make it yours, check it against the taste list, and save it to the
 * course's project folder, where the final project picks it up.
 */
export function MakeStep({ step, kids, report }: { step: Make; kids: boolean; report: Report }) {
  const { piece, id } = step;
  const [course, lesson] = id.split("/");
  const [d, setD] = useState<Draft>({ text: "", ticks: piece.checklist.map(() => false), saved: false });
  const [ready, setReady] = useState(false);
  const [ask, setAsk] = useState(piece.prompts[0] ?? "");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [plan, setPlan] = useState<{ message: string; planUrl?: string } | null>(null);
  const aiOff = kids && !parentStore.use().liveChat;

  // Restore after mount: a saved draft first, else the piece already in the folder.
  useEffect(() => {
    let next: Draft | null = null;
    try {
      const raw = localStorage.getItem(draftKey(id));
      if (raw) next = JSON.parse(raw) as Draft;
    } catch {}
    if (!next || next.ticks?.length !== piece.checklist.length) {
      const inFolder = readFolder(course).find((p) => p.lesson === lesson);
      next = inFolder ? { text: inFolder.text, ticks: piece.checklist.map(() => true), saved: true } : null;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage
    if (next) setD(next);
    setReady(true);
  }, [id, course, lesson, piece.checklist]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(draftKey(id), JSON.stringify(d));
    } catch {}
  }, [d, ready, id]);
  useEffect(() => {
    report(d.saved ? "good" : "pending", d.saved ? (kids ? "Saved! It's in your project folder." : "Saved to your project folder. The final project will offer it back to you.") : kids ? "Make it, check it, then save it." : "Make your piece and save it to finish the lesson.");
  }, [d.saved, kids, report]);

  const min = kids ? 8 : 60;
  const long = d.text.trim().length >= min;
  const ok = long && d.ticks.every(Boolean);
  const edit = (text: string) => setD((x) => ({ ...x, text, saved: false }));

  async function askAI() {
    const q = ask.trim();
    if (!q || busy) return;
    setBusy(true);
    setNote(null);
    const content = `I'm making this: ${piece.title}. ${piece.goal}${d.text.trim() ? `\n\nMy draft so far:\n${d.text.trim().slice(-2000)}` : ""}\n\n${q}`;
    const res = await post<{ reply: string }>("/api/chat", { messages: [{ role: "user", content }], kids });
    setBusy(false);
    if (res.error === "plan") return setPlan({ message: res.message ?? "", planUrl: res.planUrl });
    if (res.error) return setNote(res.message ?? "Something went wrong. Try again.");
    setReply(res.reply);
  }

  const save = () => {
    savePiece(course, { lesson, title: piece.title, text: d.text.trim(), ...(piece.feeds !== undefined ? { feeds: piece.feeds } : {}), at: Date.now() });
    setD((x) => ({ ...x, saved: true }));
  };

  return (
    <div className="project-step make-step">
      <Coach mood={d.saved ? "cheer" : busy ? "think" : "happy"}>
        <span className="eyebrow">{kids ? "Now make it!" : "Make it"}</span>
        <h2>{piece.title}</h2>
      </Coach>
      <h3 style={{ margin: "4px 0" }}>{piece.goal}</h3>
      <p className="why">{piece.why}</p>

      {!aiOff && (
        <>
          <h4>{kids ? "1. Ask the AI for ideas" : "1. Get a start from the AI"}</h4>
          <textarea className="ask" value={ask} onChange={(e) => setAsk(e.target.value)} aria-label="What to ask the AI" />
          <div className="row" style={{ gap: 8, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn small" onClick={askAI} disabled={busy || !ask.trim()}>{busy ? "Thinking…" : "Ask the AI"}</button>
            {piece.prompts.slice(1).map((p) => (
              <button key={p} className="btn small ghost" onClick={() => setAsk(p)} title={p}>Try: {p.length > 48 ? `${p.slice(0, 46)}…` : p}</button>
            ))}
          </div>
          {!kids && <p className="sub" style={{ marginTop: 6 }}>Swap the [brackets] for your real details. The AI only knows what you tell it.</p>}
          {reply && (
            <>
              <div className="ai-reply" aria-live="polite">{reply}</div>
              <button className="btn small ghost" onClick={() => edit(d.text.trim() ? `${d.text}\n\n${reply}` : reply)}>
                Use it as my starting draft
              </button>
            </>
          )}
          {note && <p className="note" style={{ marginTop: 10 }}>{note}</p>}
          {plan && <PlanNotice {...plan} />}
        </>
      )}

      <h4>{aiOff ? "1. Make your piece" : kids ? "2. Make it yours" : "2. Make it yours"}</h4>
      <textarea
        value={d.text}
        onChange={(e) => edit(e.target.value)}
        placeholder={piece.placeholder ?? (kids ? "Write it here, in your own words." : "Write it, or paste the AI's start and rework it: cut what's generic, fix what's wrong, add what only you know.")}
        aria-label={`Your ${piece.title}`}
      />
      <p className="sub">{long ? (kids ? "Nice!" : "That's a real draft.") : `Write at least ${min} characters.`}</p>

      <h4>{aiOff ? "2. Check it" : "3. Taste check"}</h4>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
        {piece.checklist.map((c, j) => (
          <li key={j}>
            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
              <input type="checkbox" checked={d.ticks[j]} onChange={() => setD((x) => ({ ...x, saved: false, ticks: x.ticks.map((v, k) => (k === j ? !v : v)) }))} />
              <span>{c}</span>
            </label>
          </li>
        ))}
      </ul>
      <button className="btn go" style={{ marginTop: 12 }} disabled={!ok || d.saved} onClick={save}>
        {d.saved ? "Saved to your folder ✓" : kids ? "Save it to my folder" : "Save to my project folder"}
      </button>
      {piece.feeds !== undefined && !d.saved && <p className="sub">{kids ? "You'll use this in your big project at the end." : "This becomes a head start on part of your final project."}</p>}
    </div>
  );
}

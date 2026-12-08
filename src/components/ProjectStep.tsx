"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/lib/types";
import { Coach, PlanNotice, post, type Report } from "./steps";
import { parentStore } from "@/lib/store";
import { courseFromPath, readFolder, type FolderPiece } from "@/lib/folder";

type Project = Extract<Step, { type: "project" }>;
type Saved = { at: number; parts: string[]; ticks: boolean[][]; rubric: boolean[]; done: boolean };

const keyFor = (title: string) => `sparkpath:project:${typeof location === "undefined" ? "" : location.pathname}:${title}`;

function load(step: Project): Saved {
  const empty: Saved = { at: 0, parts: step.stages.map(() => ""), ticks: step.stages.map((s) => s.checklist.map(() => false)), rubric: step.rubric.map(() => false), done: false };
  try {
    const raw = localStorage.getItem(keyFor(step.title));
    if (!raw) return empty;
    const s = JSON.parse(raw) as Saved;
    return s.parts?.length === empty.parts.length && s.rubric?.length === empty.rubric.length ? { ...empty, ...s } : empty;
  } catch {
    return empty;
  }
}

/** The finished thing as plain text with headings, ready to paste anywhere. */
const assemble = (step: Project, parts: string[]) =>
  [`# ${step.product.charAt(0).toUpperCase()}${step.product.slice(1)}`, ...step.stages.map((s, i) => `## ${s.title}\n\n${parts[i].trim()}`)].join("\n\n") + "\n";

/**
 * A capstone: make one finished thing, part by part. Each part: ask the AI for a draft, judge it, write your own
 * version, tick the taste check. The parts join into one document to copy or download.
 */
export function ProjectStep({ step, kids, report }: { step: Project; kids: boolean; report: Report }) {
  const [s, setS] = useState<Saved>(() => ({ at: 0, parts: step.stages.map(() => ""), ticks: step.stages.map((x) => x.checklist.map(() => false)), rubric: step.rubric.map(() => false), done: false }));
  const [ready, setReady] = useState(false);
  const [ask, setAsk] = useState("");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [plan, setPlan] = useState<{ message: string; planUrl?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [folder, setFolder] = useState<FolderPiece[]>([]);
  // A grown-up can turn live chat off for kids; the project still works, just without the AI helper.
  const aiOff = kids && !parentStore.use().liveChat;

  // Read saved work after mount so the server render and the first client render match.
  useEffect(() => {
    const saved = load(step);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage
    setS(saved);
    setFolder(readFolder(courseFromPath()));
    setAsk(step.stages[Math.min(saved.at, step.stages.length - 1)].prompts[0] ?? "");
    setReady(true);
  }, [step]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(keyFor(step.title), JSON.stringify(s));
    } catch {}
  }, [s, ready, step.title]);
  useEffect(() => {
    report(s.done ? "good" : "pending", s.done ? (kids ? "You made the whole thing!" : "Shipped. Copy it or download it, then put it to use this week.") : undefined);
  }, [s.done, kids, report]);

  const min = kids ? 8 : 60;
  const finalView = s.at >= step.stages.length;
  const stage = step.stages[Math.min(s.at, step.stages.length - 1)];
  const partOk = (i: number) => s.parts[i].trim().length >= min && s.ticks[i].every(Boolean);
  const go = (i: number) => {
    setS((x) => ({ ...x, at: i }));
    setReply("");
    setNote(null);
    if (i < step.stages.length) setAsk(step.stages[i].prompts[0] ?? "");
  };

  async function askAI() {
    const q = ask.trim();
    if (!q || busy) return;
    setBusy(true);
    setNote(null);
    const before = step.stages
      .slice(0, s.at)
      .map((st, i) => (s.parts[i].trim() ? `${st.title}:\n${s.parts[i].trim()}` : ""))
      .filter(Boolean)
      .join("\n\n")
      .slice(-2500);
    const content = `I'm making ${step.product}. Right now I'm working on the part called "${stage.title}": ${stage.goal}${before ? `\n\nWhat I have so far:\n${before}` : ""}\n\n${q}`;
    const res = await post<{ reply: string }>("/api/chat", { messages: [{ role: "user", content }], kids });
    setBusy(false);
    if (res.error === "plan") return setPlan({ message: res.message ?? "", planUrl: res.planUrl });
    if (res.error) return setNote(res.message ?? "Something went wrong. Try again.");
    setReply(res.reply);
  }

  const text = assemble(step, s.parts);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setNote("Copy didn't work here. Use Download instead.");
    }
  };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    a.download = `${step.product.replace(/[^\w -]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "my-project"}.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="project-step">
      <Coach mood={s.done ? "cheer" : busy ? "think" : "happy"}>
        <span className="eyebrow">{kids ? "Your big project" : "Capstone project"}</span>
        <h2>{step.title}</h2>
      </Coach>
      <nav className="pills" aria-label="Parts">
        {step.stages.map((st, i) => (
          <button key={i} className={i === s.at ? "now" : partOk(i) ? "ok" : ""} onClick={() => go(i)} aria-current={i === s.at ? "step" : undefined}>
            {partOk(i) ? "✓ " : ""}{i + 1}. {st.title}
          </button>
        ))}
        <button className={finalView ? "now" : s.done ? "ok" : ""} onClick={() => go(step.stages.length)} disabled={!step.stages.every((_, i) => partOk(i))}>
          {s.done ? "✓ " : ""}Finished
        </button>
      </nav>

      {!finalView ? (
        <div>
          <span className="sub">Part {s.at + 1} of {step.stages.length}</span>
          <h3 style={{ margin: "4px 0" }}>{stage.goal}</h3>
          <p className="why">{stage.why}</p>
          {folder.filter((p) => p.feeds === s.at).map((p) => (
            <div key={p.lesson} className="folder-pick">
              <b>{kids ? "From your folder: " : "From your project folder: "}{p.title}</b>
              <p>{p.text}</p>
              <button className="btn small ghost" disabled={s.parts[s.at].includes(p.text)} onClick={() => setS((x) => ({ ...x, parts: x.parts.map((q, i) => (i === x.at ? (q.trim() ? `${q}\n\n${p.text}` : p.text) : q)) }))}>
                {s.parts[s.at].includes(p.text) ? "Added" : "Add it to this part"}
              </button>
            </div>
          ))}

          {!aiOff && (<>
          <h4>{kids ? "1. Ask the AI for ideas" : "1. Get a first draft from the AI"}</h4>
          <textarea className="ask" value={ask} onChange={(e) => setAsk(e.target.value)} aria-label="What to ask the AI" />
          <div className="row" style={{ gap: 8, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn small" onClick={askAI} disabled={busy || !ask.trim()}>{busy ? "Thinking…" : "Ask the AI"}</button>
            {stage.prompts.slice(1).map((p) => (
              <button key={p} className="btn small ghost" onClick={() => setAsk(p)} title={p}>Try: {p.length > 48 ? `${p.slice(0, 46)}…` : p}</button>
            ))}
          </div>
          <p className="sub" style={{ marginTop: 6 }}>Add your own details to the ask. The AI only knows what you tell it.</p>
          {reply && (
            <>
              <div className="ai-reply" aria-live="polite">{reply}</div>
              <button className="btn small ghost" onClick={() => setS((x) => ({ ...x, parts: x.parts.map((p, i) => (i === x.at ? (p.trim() ? `${p}\n\n${reply}` : reply) : p)) }))}>
                Use it as my starting draft
              </button>
            </>
          )}
          {note && <p className="note" style={{ marginTop: 10 }}>{note}</p>}
          {plan && <PlanNotice {...plan} />}
          </>)}

          <h4>{aiOff ? "1. Write your part" : kids ? "2. Write your part" : "2. Your version"}</h4>
          <textarea
            value={s.parts[s.at]}
            onChange={(e) => setS((x) => ({ ...x, parts: x.parts.map((p, i) => (i === x.at ? e.target.value : p)) }))}
            placeholder={stage.placeholder ?? (kids ? "Write it here, in your own words." : "Write or paste your part here, then make it yours: cut what's generic, fix what's wrong, add what only you know.")}
            aria-label={`Your ${stage.title}`}
          />
          <p className="sub">{s.parts[s.at].trim().length < min ? `Write at least ${min} characters.` : "Looks like a real draft."}</p>

          <h4>{aiOff ? "2. Check it" : kids ? "3. Check it" : "3. Taste check before you move on"}</h4>
          <ul className="build-list" style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
            {stage.checklist.map((c, j) => (
              <li key={j}>
                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
                  <input type="checkbox" checked={s.ticks[s.at][j]} onChange={() => setS((x) => ({ ...x, ticks: x.ticks.map((t, i) => (i === x.at ? t.map((v, k) => (k === j ? !v : v)) : t)) }))} />
                  <span>{c}</span>
                </label>
              </li>
            ))}
          </ul>
          <button className="btn go" style={{ marginTop: 12 }} disabled={!partOk(s.at)} onClick={() => go(s.at + 1)}>
            {s.at === step.stages.length - 1 ? "See the finished thing →" : `Next: ${step.stages[s.at + 1].title} →`}
          </button>
        </div>
      ) : (
        <div>
          <h3 style={{ marginTop: 0 }}>{kids ? "Here it is, all together" : "Here it is, finished"}</h3>
          <div className="final">{text}</div>
          <div className="row" style={{ gap: 8, marginTop: 10 }}>
            <button className="btn small" onClick={copy}>{copied ? "Copied" : "Copy it"}</button>
            <button className="btn small ghost" onClick={download}>Download (.md)</button>
          </div>
          <h4>{kids ? "Last check" : "Read it once, top to bottom, as the person it's for"}</h4>
          <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
            {step.rubric.map((c, j) => (
              <li key={j}>
                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
                  <input type="checkbox" checked={s.rubric[j]} onChange={() => setS((x) => ({ ...x, rubric: x.rubric.map((v, k) => (k === j ? !v : v)) }))} />
                  <span>{c}</span>
                </label>
              </li>
            ))}
          </ul>
          <button className="btn go" style={{ marginTop: 12 }} disabled={!s.rubric.every(Boolean) || s.done} onClick={() => setS((x) => ({ ...x, done: true }))}>
            {s.done ? "Shipped ✓" : "Call it done"}
          </button>
          {!s.done && <p className="sub">Something not quite there? Click a part above, fix it, and come back.</p>}
        </div>
      )}
    </div>
  );
}

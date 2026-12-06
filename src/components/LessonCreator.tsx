"use client";

import { useState } from "react";
import type { Lesson, Step } from "@/lib/types";
import { COURSES } from "@/content/catalog";
import { makeStore } from "@/lib/store";
import { LessonPlayer } from "./LessonPlayer";

type Draft = { title: string; course: string; minutes: number; steps: Step[] };
const drafts = makeStore<{ list: Draft[] }>("sparkpath:drafts", { list: [] });

const NEW: Record<string, () => Step> = {
  card: () => ({ type: "card", title: "Big idea", body: ["Explain one idea in a sentence or two."] }),
  quiz: () => ({ type: "quiz", question: "Which is true?", options: ["Right answer", "Wrong answer", "Another wrong answer"], answer: 0, explain: "Say why in one sentence." }),
  chat: () => ({ type: "chat", goal: "Ask the AI to…", check: "The learner asks for … and includes …", placeholder: "Example message", hint: "A small idea to get started" }),
  sort: () => ({ type: "sort", title: "Sort these", bins: ["Group A", "Group B"], items: [{ text: "Item 1", bin: 0 }, { text: "Item 2", bin: 1 }, { text: "Item 3", bin: 0 }, { text: "Item 4", bin: 1 }] }),
};
const START: Draft = { title: "My lesson", course: "ai-101", minutes: 5, steps: [NEW.card(), NEW.quiz()] };

export function LessonCreator() {
  const [d, setD] = useState<Draft>(START);
  const [preview, setPreview] = useState(0);
  const [copied, setCopied] = useState(false);
  const saved = drafts.use();
  const up = (i: number, s: Step) => setD((x) => ({ ...x, steps: x.steps.map((y, j) => (j === i ? s : y)) }));
  const move = (i: number, by: number) => setD((x) => {
    const steps = [...x.steps];
    const j = i + by;
    if (j < 0 || j >= steps.length) return x;
    [steps[i], steps[j]] = [steps[j], steps[i]];
    return { ...x, steps };
  });
  const lesson: Lesson = {
    slug: d.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-lesson",
    title: d.title,
    unit: 0,
    minutes: d.minutes,
    steps: [...d.steps, { type: "celebrate", badge: "Finisher", xp: 20, line: `You finished “${d.title}”.` }],
  };

  if (preview)
    return (
      <div className="panel" style={{ position: "relative", minHeight: 600 }}>
        <div className="row" style={{ padding: 10, borderBottom: "1px solid var(--line)" }}>
          <b>Preview</b>
          <button className="btn small" style={{ marginLeft: "auto" }} onClick={() => setPreview(0)}>Back to editing</button>
        </div>
        <div style={{ transform: "translateZ(0)", height: 640, overflow: "auto" }}>
          <LessonPlayer key={preview} lesson={lesson} id={`draft/${lesson.slug}`} courseTitle="Preview" courseHref="/create" nextHref={null} kids={false} />
        </div>
      </div>
    );

  return (
    <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", alignItems: "start" }}>
      <div style={{ display: "grid", gap: 14 }}>
        <div className="panel" style={{ padding: 16, display: "grid", gap: 10 }}>
          <label className="lab">Lesson title<input className="field" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} /></label>
          <div className="row">
            <label className="lab" style={{ flex: 2 }}>Course
              <select className="field" value={d.course} onChange={(e) => setD({ ...d, course: e.target.value })}>
                {COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
              </select>
            </label>
            <label className="lab" style={{ flex: 1 }}>Minutes<input className="field" type="number" min={1} max={30} value={d.minutes} onChange={(e) => setD({ ...d, minutes: Number(e.target.value) || 1 })} /></label>
          </div>
        </div>
        {d.steps.map((s, i) => (
          <div key={i} className="panel" style={{ padding: 16, display: "grid", gap: 8 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="eyebrow">Step {i + 1} · {s.type}</span>
              <span className="row" style={{ gap: 4 }}>
                <button className="btn small ghost" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
                <button className="btn small ghost" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
                <button className="btn small ghost danger" onClick={() => setD({ ...d, steps: d.steps.filter((_, j) => j !== i) })}>Remove</button>
              </span>
            </div>
            <StepFields step={s} onChange={(n) => up(i, n)} />
          </div>
        ))}
        <div className="row">
          <b>Add a step:</b>
          {Object.keys(NEW).map((k) => <button key={k} className="btn small" onClick={() => setD({ ...d, steps: [...d.steps, NEW[k]()] })}>{k}</button>)}
        </div>
      </div>
      <div style={{ display: "grid", gap: 14, position: "sticky", top: 74 }}>
        <div className="panel" style={{ padding: 16, display: "grid", gap: 10 }}>
          <b>{d.steps.length + 1} steps · ends with a badge automatically</b>
          <div className="row">
            <button className="btn go" onClick={() => setPreview(Date.now())} disabled={!d.steps.length}>Preview lesson</button>
            <button className="btn" onClick={() => { navigator.clipboard?.writeText(JSON.stringify(lesson, null, 2)); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Copied!" : "Copy JSON"}</button>
            <button className="btn" onClick={() => drafts.set((x) => ({ list: [d, ...x.list.filter((y) => y.title !== d.title)].slice(0, 20) }))}>Save draft</button>
          </div>
          <p className="sub" style={{ margin: 0 }}>The JSON matches Sparkpath&apos;s lesson format, so it can be added to a course in <code>src/content/lessons</code>.</p>
        </div>
        {saved.list.length > 0 && (
          <div className="panel" style={{ padding: 16 }}>
            <b>Saved drafts</b>
            <ul className="list">{saved.list.map((x) => <li key={x.title}><button className="btn small ghost" onClick={() => setD(x)}>{x.title}</button><span className="sub">{x.steps.length} steps</span></li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}

function StepFields({ step, onChange }: { step: Step; onChange: (s: Step) => void }) {
  const txt = (label: string, value: string, set: (v: string) => void, area = false) => (
    <label className="lab">{label}{area ? <textarea className="field" rows={3} value={value} onChange={(e) => set(e.target.value)} /> : <input className="field" value={value} onChange={(e) => set(e.target.value)} />}</label>
  );
  switch (step.type) {
    case "card":
      return <>{txt("Title", step.title, (v) => onChange({ ...step, title: v }))}{txt("Text (one paragraph per line)", step.body.join("\n"), (v) => onChange({ ...step, body: v.split("\n") }), true)}</>;
    case "quiz":
      return (
        <>
          {txt("Question", step.question, (v) => onChange({ ...step, question: v }))}
          {step.options.map((o, i) => (
            <div key={i} className="row" style={{ flexWrap: "nowrap" }}>
              <input type="radio" name={`ans-${step.question}`} checked={step.answer === i} onChange={() => onChange({ ...step, answer: i })} aria-label={`Option ${i + 1} is correct`} />
              <input className="field" value={o} onChange={(e) => onChange({ ...step, options: step.options.map((x, j) => (j === i ? e.target.value : x)) })} aria-label={`Option ${i + 1}`} />
            </div>
          ))}
          {txt("Why (shown after answering)", step.explain, (v) => onChange({ ...step, explain: v }))}
        </>
      );
    case "chat":
      return <>{txt("What the learner should ask", step.goal, (v) => onChange({ ...step, goal: v }))}{txt("What the AI grader checks for", step.check, (v) => onChange({ ...step, check: v }))}{txt("Example message", step.placeholder, (v) => onChange({ ...step, placeholder: v }))}{txt("Hint", step.hint, (v) => onChange({ ...step, hint: v }))}</>;
    case "sort":
      return (
        <>
          {txt("Instructions", step.title, (v) => onChange({ ...step, title: v }))}
          {txt("Groups (comma separated)", step.bins.join(", "), (v) => onChange({ ...step, bins: v.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 3) }))}
          {step.items.map((it, i) => (
            <div key={i} className="row" style={{ flexWrap: "nowrap" }}>
              <input className="field" value={it.text} onChange={(e) => onChange({ ...step, items: step.items.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)) })} aria-label={`Item ${i + 1}`} />
              <select className="field" style={{ width: 150 }} value={it.bin} onChange={(e) => onChange({ ...step, items: step.items.map((x, j) => (j === i ? { ...x, bin: Number(e.target.value) } : x)) })} aria-label={`Group for item ${i + 1}`}>
                {step.bins.map((b, j) => <option key={j} value={j}>{b}</option>)}
              </select>
            </div>
          ))}
        </>
      );
    default:
      return null;
  }
}

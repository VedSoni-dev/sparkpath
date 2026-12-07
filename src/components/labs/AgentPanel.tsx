"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { openPlan } from "@/lib/plan";
import { Agent, type AgentEvent, type DemoPlanner, type ToolSpec } from "@/lib/agent";

/** Mutable lab world in a ref, plus a re-render trigger. Tools always see the latest state. */
export function useWorld<T>(init: () => T) {
  const ref = useRef<T | null>(null);
  if (ref.current === null) ref.current = init();
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const mutate = (fn: (w: T) => void) => {
    fn(ref.current as T);
    bump();
  };
  const reset = () => {
    ref.current = init();
    bump();
  };
  return { world: ref as { current: T }, mutate, reset };
}

type Pending = { name: string; args: Record<string, unknown>; resolve: (ok: boolean) => void };

type AgentConfig = { endpoint?: string; maxTurns?: number; resultLimit?: number; stepDelay?: number };

export function useAgent(opts: { system: () => string; tools: () => ToolSpec[]; demo: DemoPlanner; kids?: boolean; config?: AgentConfig }) {
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const optsRef = useRef(opts);
  useEffect(() => {
    optsRef.current = opts;
  });
  // Built on first use (in an event handler); callbacks read the latest lab state through optsRef.
  const agentRef = useRef<Agent | null>(null);
  const getAgent = () =>
    (agentRef.current ??= new Agent({
      system: () => optsRef.current.system(),
      tools: () => optsRef.current.tools(),
      demo: (t, c) => optsRef.current.demo(t, c),
      kids: optsRef.current.kids,
      ...optsRef.current.config,
      onEvent: (e) => setEvents((l) => [...l, e]),
      approve: (name, args) => new Promise<boolean>((resolve) => setPending({ name, args, resolve })),
    }));
  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      await getAgent().send(text.trim());
    } finally {
      setBusy(false);
    }
  };
  const answer = (ok: boolean) => {
    pending?.resolve(ok);
    setPending(null);
  };
  const reset = () => {
    getAgent().reset();
    setEvents([]);
  };
  const stop = () => {
    agentRef.current?.stop();
    if (pending) answer(false);
  };
  return { events, busy, pending, send, answer, reset, stop };
}

const short = (v: unknown, n = 140) => {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s.length > n ? s.slice(0, n) + "…" : s;
};

export function AgentPanel({
  title = "AI assistant",
  agent,
  suggestions = [],
  placeholder = "Ask the assistant to do something…",
  showTimeline = true,
}: {
  title?: string;
  agent: ReturnType<typeof useAgent>;
  suggestions?: string[];
  placeholder?: string;
  showTimeline?: boolean;
}) {
  const [text, setText] = useState("");
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [agent.events.length, agent.pending, agent.busy]);

  const submit = (t: string) => {
    if (!t.trim()) return;
    agent.send(t);
    setText("");
  };

  return (
    <div className="appwin" aria-label={title}>
      <div className="bar2">
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--green)" }} />
        {title}
        <button className="btn small ghost" style={{ marginLeft: "auto" }} onClick={agent.reset} disabled={agent.busy}>
          Clear
        </button>
      </div>
      <div ref={log} className="body chatlog" style={{ maxHeight: 520, minHeight: 260 }} aria-live="polite">
        {!agent.events.length && <p className="sub" style={{ margin: "auto", textAlign: "center" }}>Tell the assistant what you want done. You&apos;ll see every tool it uses.</p>}
        {agent.events.map((e, i) => {
          if (e.kind === "user") return <div key={i} className="msg me">{e.text}</div>;
          if (e.kind === "assistant") return <div key={i} className="msg bot">{e.text}</div>;
          if (e.kind === "error")
            return (
              <div key={i} className="msg bot" style={{ borderColor: "var(--coral)" }}>
                {e.text}{" "}
                {e.planUrl !== undefined && <button className="btn small go" onClick={() => openPlan(e.planUrl)}>Get a plan</button>}
              </div>
            );
          if (!showTimeline) return null;
          if (e.kind === "call")
            return (
              <div key={i} className="msg tool">
                → {e.server ? `${e.server} · ` : ""}<b>{e.name}</b>({short(e.args, 90)})
              </div>
            );
          if (e.kind === "denied") return <div key={i} className="msg tool" style={{ background: "var(--coral-l)", borderColor: "#f2b8b0" }}>✕ You denied <b>{e.name}</b></div>;
          return <div key={i} className="msg tool" style={{ opacity: .85 }}>← {short(e.result)}</div>;
        })}
        {agent.pending && (
          <div className="approve" role="alertdialog" aria-label="Approval needed">
            <b>The assistant wants to run {agent.pending.name}</b>
            <code style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{short(agent.pending.args, 400)}</code>
            <div className="row">
              <button className="btn small ok" onClick={() => agent.answer(true)}>Allow</button>
              <button className="btn small danger" onClick={() => agent.answer(false)}>Deny</button>
            </div>
          </div>
        )}
        {agent.busy && !agent.pending && <div className="msg bot typing" aria-label="Working"><span /><span /><span /></div>}
      </div>
      {suggestions.length > 0 && (
        <div className="row" style={{ padding: "8px 12px 0", gap: 6 }}>
          {suggestions.map((s) => (
            <button key={s} className="btn small" style={{ fontWeight: 400, fontSize: 13, minHeight: 30, textAlign: "left" }} onClick={() => setText(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      <form className="composer" onSubmit={(e) => { e.preventDefault(); submit(text); }}>
        <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label="Message the assistant" disabled={agent.busy} />
        <button className="btn go" disabled={agent.busy || !text.trim()}>Send</button>
      </form>
    </div>
  );
}

export function MissionBanner({ title, goal, done }: { title: string; goal: string; done: boolean }) {
  return (
    <div className={done ? "info" : "note"} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12, background: done ? "var(--green-l)" : undefined, borderColor: done ? "#9bd8a1" : undefined }}>
      <span className={`ico${done ? " done" : ""}`} aria-hidden>{done ? "✓" : "★"}</span>
      <span>
        <b>{done ? "Mission complete: " : "Mission: "}{title}</b>
        <span style={{ display: "block" }}>{goal}</span>
      </span>
    </div>
  );
}

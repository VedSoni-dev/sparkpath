"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { openPlan } from "@/lib/plan";
import { Agent, type AgentEvent, type DemoPlanner, type ToolSpec } from "@/lib/agent";
import { AnimatePresence, motion } from "motion/react";
import { Ban, Bot, CornerDownRight, ShieldAlert, Sparkles, Wrench } from "lucide-react";
import { ChatBubble, ChatInput, Suggestions } from "../ui/chat";
import { TextShimmer } from "../ui/typing";
import { ShineBorder } from "../ui/shine-border";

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
    <div className={`appwin agentwin${agent.busy ? " busy" : ""}`} aria-label={title}>
      {agent.busy && <ShineBorder width={2} duration={6} />}
      <div className="bar2 agent-head">
        <span className="agent-av" aria-hidden><Bot size={18} /></span>
        <span className="agent-title">
          <b>{title}</b>
          <small>{agent.pending ? "waiting for you" : agent.busy ? "working" : "ready"}</small>
        </span>
        <button className="btn small ghost" style={{ marginLeft: "auto" }} onClick={agent.reset} disabled={agent.busy}>
          Clear
        </button>
      </div>
      <div ref={log} className="body agent-log" aria-live="polite">
        {!agent.events.length && (
          <div className="agent-empty">
            <span className="agent-empty-ico" aria-hidden><Sparkles size={22} /></span>
            <p>Tell the assistant what you want done. You&apos;ll see every tool it uses.</p>
          </div>
        )}
        {agent.events.map((e, i) => {
          if (e.kind === "user") return <ChatBubble key={i} role="me">{e.text}</ChatBubble>;
          if (e.kind === "assistant") return <ChatBubble key={i} role="bot" avatar={<Bot size={16} />}>{e.text}</ChatBubble>;
          if (e.kind === "error")
            return (
              <ChatBubble key={i} role="bot" avatar={<ShieldAlert size={16} />} className="err">
                {e.text}{" "}
                {e.planUrl !== undefined && <button className="btn small go" onClick={() => openPlan(e.planUrl)}>Get a plan</button>}
              </ChatBubble>
            );
          if (!showTimeline) return null;
          if (e.kind === "call")
            return (
              <motion.div key={i} className="tool-row call" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                <Wrench size={13} aria-hidden />
                <span>{e.server ? <i>{e.server}</i> : null}<b>{e.name}</b><code>{short(e.args, 90)}</code></span>
              </motion.div>
            );
          if (e.kind === "denied")
            return (
              <motion.div key={i} className="tool-row denied" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                <Ban size={13} aria-hidden /> <span>You denied <b>{e.name}</b></span>
              </motion.div>
            );
          return (
            <motion.div key={i} className="tool-row result" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
              <CornerDownRight size={13} aria-hidden /> <code>{short(e.result)}</code>
            </motion.div>
          );
        })}
        <AnimatePresence>
          {agent.pending && (
            <motion.div
              className="approve"
              role="alertdialog"
              aria-label="Approval needed"
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
            >
              <b><ShieldAlert size={16} aria-hidden style={{ verticalAlign: -3, marginRight: 6 }} />The assistant wants to run {agent.pending.name}</b>
              <code style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{short(agent.pending.args, 400)}</code>
              <div className="row">
                <button className="btn small ok" onClick={() => agent.answer(true)}>Allow</button>
                <button className="btn small danger" onClick={() => agent.answer(false)}>Deny</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {agent.busy && !agent.pending && <div className="agent-working"><TextShimmer>Working on it...</TextShimmer></div>}
      </div>
      {suggestions.length > 0 && !agent.busy && <Suggestions items={suggestions} onPick={setText} className="agent-sugg" />}
      <ChatInput value={text} onChange={setText} onSubmit={() => submit(text)} busy={agent.busy} glow={false} onStop={agent.stop} placeholder={placeholder} label="Message the assistant" />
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

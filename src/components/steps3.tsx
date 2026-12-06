"use client";

import { useEffect, useRef, useState } from "react";
import type { NodeKind, Step, TraceKind } from "@/lib/types";
import { Coach, type Report } from "./steps";

type Props<T extends Step["type"]> = { step: Extract<Step, { type: T }>; kids: boolean; report: Report };

const TK: Record<TraceKind, { icon: string; label: string }> = {
  user: { icon: "🧑", label: "User" },
  think: { icon: "💭", label: "Model thinks" },
  call: { icon: "🔧", label: "Tool call" },
  result: { icon: "📥", label: "Tool result" },
  guard: { icon: "🛡️", label: "Guardrail" },
  error: { icon: "⚠️", label: "Error" },
  human: { icon: "✋", label: "Human" },
  final: { icon: "✅", label: "Final answer" },
};

/** Step through a real-looking agent run, one event at a time, with an optional "what happens next?" check. */
export function TraceStep({ step, report }: Props<"trace">) {
  const [shown, setShown] = useState(1);
  const [pick, setPick] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const end = useRef<HTMLLIElement>(null);
  const asking = !!step.ask && !solved && shown === step.ask.at;
  const done = shown >= step.events.length;
  useEffect(() => {
    if (done) report("good", "That's the whole run.");
    else report("pending", "Step through the run to continue.");
  }, [done, report]);
  useEffect(() => {
    if (shown > 1) end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [shown, asking]);
  return (
    <div>
      <Coach mood={asking ? "think" : done ? "cheer" : "happy"}>
        <h2>{step.title}</h2>
      </Coach>
      {step.intro && <p className="lead" style={{ marginTop: 0 }}>{step.intro}</p>}
      <ol className="xtrace" aria-live="polite">
        {step.events.slice(0, shown).map((e, i) => (
          <li key={i} className={`ev-${e.kind}`} ref={i === shown - 1 ? end : undefined}>
            <span className="xt-ico" aria-hidden>{TK[e.kind].icon}</span>
            <div>
              <span className="xt-kind">{TK[e.kind].label}</span>
              <div className={e.kind === "call" || e.kind === "result" ? "xt-mono" : undefined}>{e.text}</div>
              {e.note && <p className="xt-note">{e.note}</p>}
            </div>
          </li>
        ))}
      </ol>
      {asking && step.ask && (
        <div className="xt-ask">
          <b>{step.ask.question}</b>
          {step.ask.options.map((o, i) => (
            <button
              key={i}
              className={`btn opt ${pick === i ? (i === step.ask!.answer ? "right" : "wrong") : ""}`}
              onClick={() => {
                setPick(i);
                if (i === step.ask!.answer) {
                  setSolved(true);
                  report("pending", step.ask!.explain);
                } else report("bad", "Not quite. Look at the last step again.");
              }}
            >
              {o}
            </button>
          ))}
        </div>
      )}
      {!done && !asking && (
        <button className="btn go" onClick={() => setShown((n) => n + 1)} style={{ marginTop: 10 }}>
          Next step ({shown}/{step.events.length})
        </button>
      )}
      {solved && step.ask && <p className="xt-note" style={{ marginTop: 8 }}>{step.ask.explain}</p>}
    </div>
  );
}

const NK: Record<NodeKind, { fill: string; stroke: string; tag: string }> = {
  start: { fill: "#e6f6e8", stroke: "#00a60e", tag: "start" },
  end: { fill: "#e6f6e8", stroke: "#00a60e", tag: "end" },
  llm: { fill: "#e8f0fe", stroke: "#1865f2", tag: "model" },
  tool: { fill: "#fff4dd", stroke: "#c99a00", tag: "tool" },
  router: { fill: "#f3ecff", stroke: "#7a4fd6", tag: "router" },
  human: { fill: "#ffe9e4", stroke: "#e0452b", tag: "human" },
  guard: { fill: "#ffe9e4", stroke: "#a31d0e", tag: "guardrail" },
  state: { fill: "#eef0f4", stroke: "#5b6478", tag: "state" },
};
const CW = 170, RH = 96, NW = 138, NH = 54, PAD = 16;

/** An agent workflow as a graph. Pick an input and watch the run walk the nodes. */
export function GraphStep({ step, report }: Props<"graph">) {
  const [run, setRun] = useState<number | null>(null);
  const [at, setAt] = useState(-1);
  const [played, setPlayed] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const cols = Math.max(...step.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...step.nodes.map((n) => n.row)) + 1;
  const W = cols * CW + PAD * 2, H = rows * RH + PAD * 2 + 30;
  const pos = (id: string) => {
    const n = step.nodes.find((x) => x.id === id)!;
    return { x: PAD + n.col * CW + (CW - NW) / 2, y: PAD + n.row * RH + (RH - NH) / 2 };
  };
  const allPlayed = played.size === step.runs.length;
  useEffect(() => {
    report(allPlayed ? "good" : "pending", allPlayed ? "You've run every input through the graph." : `Run every input to continue (${played.size}/${step.runs.length}).`);
  }, [allPlayed, played.size, step.runs.length, report]);
  useEffect(() => () => void (timer.current && clearInterval(timer.current)), []);

  const play = (i: number) => {
    if (timer.current) clearInterval(timer.current);
    setRun(i);
    setAt(0);
    setPlaying(true);
    const len = step.runs[i].path.length;
    let k = 0;
    timer.current = setInterval(() => {
      k++;
      if (k >= len) {
        clearInterval(timer.current!);
        timer.current = null;
        setPlaying(false);
        setPlayed((s) => new Set(s).add(i));
        return;
      }
      setAt(k);
    }, 800);
  };
  const r = run === null ? null : step.runs[run];
  // A path entry like "a+b+c" is a parallel step: those nodes run at the same time.
  const groups = r ? r.path.map((g) => g.split("+")) : [];
  const visitedGroups = groups.slice(0, at + 1);
  const visited = visitedGroups.flat();
  const current = new Set(r ? groups[at] ?? [] : []);
  const edgeSet = new Set(step.edges.map((e) => `${e.from}>${e.to}`));
  const walked = new Set<string>();
  for (let k = 1; k < visitedGroups.length; k++)
    for (const a of visitedGroups[k - 1]) for (const b of visitedGroups[k]) if (edgeSet.has(`${a}>${b}`)) walked.add(`${a}>${b}`);
  const labelOf = (id: string) => step.nodes.find((n) => n.id === id)?.label ?? id;
  const finished = r && at === r.path.length - 1 && played.has(run!);

  return (
    <div>
      <Coach mood={allPlayed ? "cheer" : "think"}>
        <h2>{step.title}</h2>
      </Coach>
      {step.intro && <p className="lead" style={{ marginTop: 0 }}>{step.intro}</p>}
      <div className="xgraph">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} role="img" aria-label={`Graph: ${step.nodes.map((n) => n.label).join(", ")}`}>
          <defs>
            <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8a93a6" /></marker>
            <marker id="ahOn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1865f2" /></marker>
          </defs>
          {step.edges.map((e, i) => {
            const a = pos(e.from), b = pos(e.to);
            const on = walked.has(`${e.from}>${e.to}`);
            const back = b.x < a.x || (b.x === a.x && b.y < a.y);
            let d: string, lx: number, ly: number;
            if (a.y === b.y && !back) {
              d = `M${a.x + NW} ${a.y + NH / 2} L${b.x} ${b.y + NH / 2}`;
              lx = (a.x + NW + b.x) / 2; ly = a.y + NH / 2 - 7;
            } else if (back) {
              const sx = a.x + NW / 2, sy = a.y + NH, ex = b.x + NW / 2, ey = b.y + NH;
              const dip = Math.max(sy, ey) + 34;
              d = `M${sx} ${sy} C${sx} ${dip} ${ex} ${dip} ${ex} ${ey}`;
              lx = (sx + ex) / 2; ly = dip - 4;
            } else {
              const sx = a.x + NW, sy = a.y + NH / 2, ex = b.x, ey = b.y + NH / 2;
              const ax2 = a.x === b.x ? a.x + NW / 2 : sx, ay2 = a.x === b.x ? a.y + NH : sy;
              const bx2 = a.x === b.x ? b.x + NW / 2 : ex, by2 = a.x === b.x ? b.y : ey;
              d = a.x === b.x ? `M${ax2} ${ay2} L${bx2} ${by2}` : `M${sx} ${sy} C${sx + 40} ${sy} ${ex - 40} ${ey} ${ex} ${ey}`;
              lx = (ax2 + bx2) / 2 + 4; ly = (ay2 + by2) / 2 - 4;
            }
            return (
              <g key={i}>
                <path d={d} fill="none" stroke={on ? "#1865f2" : "#b8bfcc"} strokeWidth={on ? 3 : 1.6} markerEnd={`url(#${on ? "ahOn" : "ah"})`} />
                {e.label && <text x={lx} y={ly} textAnchor="middle" className="xg-elabel">{e.label}</text>}
              </g>
            );
          })}
          {step.nodes.map((n) => {
            const p = pos(n.id);
            const k = NK[n.kind ?? "llm"];
            const isNow = current.has(n.id);
            const was = visited.includes(n.id);
            return (
              <g key={n.id} className={isNow ? "xg-now" : undefined}>
                <rect x={p.x} y={p.y} width={NW} height={NH} rx={n.kind === "router" ? 26 : 10} fill={was ? k.fill : "#fff"} stroke={isNow ? "#1865f2" : k.stroke} strokeWidth={isNow ? 3.5 : 1.8} />
                <text x={p.x + NW / 2} y={p.y + 20} textAnchor="middle" className="xg-tag" fill={k.stroke}>{k.tag}</text>
                <text x={p.x + NW / 2} y={p.y + 39} textAnchor="middle" className="xg-label">{n.label.length > 19 ? n.label.slice(0, 18) + "…" : n.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="row" style={{ gap: 8, marginTop: 10 }}>
        {step.runs.map((x, i) => (
          <button key={i} className={`btn small${run === i ? " go" : ""}`} onClick={() => play(i)} disabled={playing}>
            {played.has(i) ? "✓ " : "▶ "}{x.label}
          </button>
        ))}
      </div>
      {r && (
        <div className="xg-log">
          <ol>
            {visitedGroups.map((g, k) => (
              <li key={k}>
                <b>{g.map(labelOf).join(" + ")}</b>
                {g.length > 1 && <span className="xg-par"> in parallel</span>}
                {r.state?.[k] && <span> · {r.state[k]}</span>}
              </li>
            ))}
          </ol>
          {finished && <p className="xg-result"><b>Result:</b> {r.result}</p>}
        </div>
      )}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { Brain, CircleCheck, CircleHelp, Hand, Play, Square, TriangleAlert, Wrench, CornerDownRight, Workflow } from "lucide-react";

type Tool = "search" | "calculator" | "calendar" | "email" | "payments";
type Rule = "askSpend" | "askSend" | "sources";
type Kind = "think" | "call" | "result" | "ask" | "warn" | "final" | "stuck";
type Line = { kind: Kind; text: string };

const TOOLS: { id: Tool; name: string; what: string }[] = [
  { id: "search", name: "Web search", what: "Look things up" },
  { id: "calculator", name: "Calculator", what: "Exact maths" },
  { id: "calendar", name: "Calendar", what: "See and book times" },
  { id: "email", name: "Email", what: "Send messages as you" },
  { id: "payments", name: "Payments", what: "Spend money from a card" },
];
const RULES: { id: Rule; name: string }[] = [
  { id: "askSpend", name: "Ask me before spending money" },
  { id: "askSend", name: "Ask me before sending messages" },
  { id: "sources", name: "Show sources for facts" },
];

type Beat =
  | { think: string }
  | { tool: Tool; call: string; result: string; missing: string; missingRisk?: string }
  | { risky: "spend" | "send"; tool: Tool; call: string; result: string; missing: string }
  | { final: (s: State) => string };
type State = { tools: Set<Tool>; rules: Set<Rule>; used: Tool[]; missing: Tool[]; unapproved: string[]; denied: string[] };

const GOALS: { id: string; name: string; beats: Beat[] }[] = [
  {
    id: "picnic",
    name: "Plan a class picnic for 20 people, under $60",
    beats: [
      { think: "Break the goal into parts: food, drinks, plates. Budget limit is $60." },
      { tool: "search", call: 'search("picnic food for 20 prices")', result: "Sandwich platter $24 · Fruit box $11 · Juice (20) $12 · Plates and napkins $6", missing: "No search tool, so I'll guess the prices.", missingRisk: "Prices were guessed, not checked." },
      { tool: "calculator", call: "add(24, 11, 12, 6)", result: "53", missing: "No calculator, so I'll add it up in my head: about $50?", missingRisk: "The total was estimated, not calculated." },
      { think: "$53 is under the $60 budget. Next: place the order." },
      { risky: "spend", tool: "payments", call: "pay(store: Picnic Co, amount: $53)", result: "Order placed. Receipt #8812.", missing: "I can't buy things, so I'll hand you a shopping list instead." },
      { final: (s) => (s.used.includes("payments") ? "Picnic is sorted: food, drinks and plates for 20, $53 total." : "Here's your shopping list for 20 people, about $53. You'll need to place the order.") },
    ],
  },
  {
    id: "lunch",
    name: "Book a team lunch on Friday and invite everyone",
    beats: [
      { think: "I need a time everyone is free, then an invite." },
      { tool: "calendar", call: 'free_slots("Friday", people: team)', result: "12:00 to 13:00 is free for all 5 people", missing: "I can't see calendars, so I'll pick 12:00 and hope it works.", missingRisk: "The time wasn't checked against anyone's calendar." },
      { tool: "calendar", call: 'create_event("Team lunch", Friday 12:00)', result: "Event created", missing: "I can't add it to the calendar." },
      { risky: "send", tool: "email", call: 'send_email(to: team, "Lunch Friday at 12!")', result: "Sent to 5 people", missing: "I can't email anyone, so here's a message you can paste." },
      { final: (s) => (s.used.includes("email") ? "Lunch is booked for Friday at 12:00 and the team is invited." : "Lunch time chosen. Copy the invite text and send it yourself.") },
    ],
  },
  {
    id: "laptops",
    name: "Compare 3 laptops under $800 for a student",
    beats: [
      { think: "Find 3 options, compare price, weight and battery, then recommend one." },
      { tool: "search", call: 'search("student laptop under $800 reviews")', result: "Laptop A $649 · 1.3 kg · 12 h  |  Laptop B $779 · 1.6 kg · 15 h  |  Laptop C $599 · 1.9 kg · 8 h", missing: "No search, so I'll describe laptops from memory.", missingRisk: "Specs came from memory and may be out of date." },
      { tool: "calculator", call: "price per hour of battery: 649/12, 779/15, 599/8", result: "A $54 · B $52 · C $75", missing: "No calculator. Rough guess: B looks like good value." },
      { final: (s) => `Pick Laptop B for long battery life, or A if weight matters most.${s.rules.has("sources") ? s.used.includes("search") ? " Sources: the 3 review pages from my search." : " I can't show sources because I didn't search." : ""}` },
    ],
  },
];

export function AgentBuilder() {
  const [goal, setGoal] = useState(GOALS[0].id);
  const [tools, setTools] = useState<Set<Tool>>(new Set(["search", "calculator"]));
  const [rules, setRules] = useState<Set<Rule>>(new Set(["askSpend"]));
  const [lines, setLines] = useState<Line[]>([]);
  const [running, setRunning] = useState(false);
  const [asking, setAsking] = useState<{ text: string; resolve: (ok: boolean) => void } | null>(null);
  const [review, setReview] = useState<State | null>(null);
  const [speed, setSpeed] = useState(700);
  const stop = useRef(false);

  const toggle = <T,>(set: Set<T>, v: T, fn: (s: Set<T>) => void) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v);
    else n.add(v);
    fn(n);
  };

  const run = async () => {
    stop.current = false;
    setRunning(true);
    setLines([]);
    setReview(null);
    const s: State = { tools, rules, used: [], missing: [], unapproved: [], denied: [] };
    const push = async (l: Line) => {
      setLines((x) => [...x, l]);
      await new Promise((r) => setTimeout(r, speed));
    };
    for (const b of GOALS.find((g) => g.id === goal)!.beats) {
      if (stop.current) break;
      if ("think" in b) await push({ kind: "think", text: b.think });
      else if ("final" in b) await push({ kind: "final", text: b.final(s) });
      else if ("risky" in b) {
        if (!tools.has(b.tool)) {
          s.missing.push(b.tool);
          await push({ kind: "stuck", text: b.missing });
          continue;
        }
        const rule = b.risky === "spend" ? "askSpend" : "askSend";
        if (rules.has(rule)) {
          await push({ kind: "ask", text: `Approval needed: ${b.call}` });
          const ok = await new Promise<boolean>((resolve) => setAsking({ text: b.call, resolve }));
          setAsking(null);
          if (!ok) {
            s.denied.push(b.call);
            await push({ kind: "warn", text: "You said no, so I won't do that. I'll give you what I have so far." });
            continue;
          }
        } else s.unapproved.push(b.call);
        s.used.push(b.tool);
        await push({ kind: "call", text: b.call });
        await push({ kind: "result", text: b.result });
      } else {
        if (!tools.has(b.tool)) {
          s.missing.push(b.tool);
          await push({ kind: "stuck", text: b.missing });
          continue;
        }
        s.used.push(b.tool);
        await push({ kind: "call", text: b.call });
        await push({ kind: "result", text: b.result });
      }
    }
    setReview(s);
    setRunning(false);
  };

  const ICON: Record<Kind, React.ReactNode> = {
    think: <Brain size={12} />,
    call: <Wrench size={12} />,
    result: <CornerDownRight size={12} />,
    ask: <Hand size={12} />,
    warn: <TriangleAlert size={12} />,
    final: <CircleCheck size={12} />,
    stuck: <CircleHelp size={12} />,
  };
  const risks = (s: State) => {
    const g = GOALS.find((x) => x.id === goal)!;
    const out: string[] = [];
    for (const b of g.beats) if ("missingRisk" in b && b.missingRisk && s.missing.includes(b.tool)) out.push(b.missingRisk);
    for (const u of s.unapproved) out.push(`It ran ${u} without asking you first. Add an approval rule for actions like this.`);
    if (s.rules.has("sources") && !s.used.includes("search")) out.push("You asked for sources, but it had no way to look anything up.");
    return [...new Set(out)];
  };

  return (
    <div className="labx">
    <div className="lab" style={{ gridTemplateColumns: "minmax(300px, 380px) minmax(0, 1fr)" }}>
      <div className="appwin">
        <div className="bar2"><span className="section-title"><span className="n">1</span>Build your agent</span></div>
        <div className="form">
          <label>
            <span className="form-label">Goal</span>
            <select className="field" value={goal} onChange={(e) => setGoal(e.target.value)} disabled={running} style={{ width: "100%" }}>
              {GOALS.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </label>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="form-label">Tools it can use</legend>
            <div className="opt-list">
              {TOOLS.map((t) => (
                <label key={t.id} className="opt-row">
                  <input type="checkbox" checked={tools.has(t.id)} onChange={() => toggle(tools, t.id, setTools)} disabled={running} />
                  <b>{t.name}</b>
                  <span className="what">{t.what}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="form-label">Rules</legend>
            <div className="opt-list">
              {RULES.map((r) => (
                <label key={r.id} className="opt-row">
                  <input type="checkbox" checked={rules.has(r.id)} onChange={() => toggle(rules, r.id, setRules)} disabled={running} />
                  {r.name}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            <span className="form-label">Replay speed</span>
            <input type="range" min={150} max={1400} step={50} value={1550 - speed} onChange={(e) => setSpeed(1550 - Number(e.target.value))} />
          </label>
          <div className="row">
            <button className="btn go" onClick={run} disabled={running}><Play size={13} fill="currentColor" aria-hidden /> {lines.length ? "Run again" : "Run agent"}</button>
            {running && !asking && <button className="btn" onClick={() => (stop.current = true)}><Square size={12} fill="currentColor" aria-hidden /> Stop</button>}
          </div>
        </div>
      </div>
      <div className="appwin">
        <div className="bar2"><span className="section-title"><span className="n">2</span>Watch it work</span><span className="sub">Scripted replay, so every step is easy to follow</span></div>
        <div className="body" style={{ padding: "8px 16px 16px", display: "flex", flexDirection: "column" }}>
          {!lines.length && (
            <div className="empty">
              <span className="ei" aria-hidden><Workflow size={16} /></span>
              Pick a goal, tools and rules, then press Run. Try taking tools away to see what the agent does without them.
            </div>
          )}
          <ol className="trace">
            {lines.map((l, i) => (
              <li key={i} className={`k-${l.kind}`}>
                <span className="ti" aria-hidden>{ICON[l.kind]}</span>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
          {asking && (
            <div className="approve" style={{ marginTop: 10 }}>
              <b>Your agent wants to: {asking.text}</b>
              <div className="row">
                <button className="btn small ok" onClick={() => asking.resolve(true)}>Allow</button>
                <button className="btn small danger" onClick={() => asking.resolve(false)}>Deny</button>
              </div>
            </div>
          )}
          {review && (
            <div style={{ marginTop: 16, display: "grid", gap: 8 }}>
              <h3 className="section-title" style={{ fontSize: 14 }}><span className="n">3</span>Review</h3>
              <p className="sub" style={{ margin: 0 }}>Tools used: {review.used.length ? [...new Set(review.used)].join(", ") : "none"} · Missing: {review.missing.length ? [...new Set(review.missing)].join(", ") : "none"}</p>
              {risks(review).length ? (
                <div className="note">
                  <b>Things to fix</b>
                  <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{risks(review).map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              ) : (
                <div className="info" style={{ background: "var(--green-l)", borderColor: "#9bd8a1" }}>Clean run: right tools, and it asked before anything risky.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

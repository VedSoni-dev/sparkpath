"use client";

import { openPlan } from "@/lib/plan";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Mood, Step } from "@/lib/types";
import { Sparky } from "./Sparky";
import { useBuddyMood } from "./Buddy";
import { ChatBubble, ChatInput } from "./ui/chat";
import { TypingIndicator } from "./ui/typing";
import { Lightbulb, SkipForward } from "lucide-react";
import { drawScene, sceneFromText, type Scene } from "./scene";

export type Report = (state: "good" | "bad" | "pending", feedback?: string) => void;
type Props<T extends Step["type"]> = { step: Extract<Step, { type: T }>; kids: boolean; report: Report };

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function post<T>(url: string, body: unknown): Promise<T & { error?: string; message?: string; planUrl?: string }> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    return await r.json();
  } catch {
    return { error: "net", message: "publik is not reachable. Check your connection." } as T & { error: string; message: string };
  }
}

/** A step's heading. Inside a lesson it also sets the talking buddy's face; elsewhere it shows Sparky inline. */
export function Coach({ mood, children }: { mood: Mood; children: React.ReactNode }) {
  const setMood = useBuddyMood();
  useEffect(() => {
    setMood?.(mood);
  }, [setMood, mood]);
  if (setMood) return <div className="coach docked">{children}</div>;
  return (
    <div className="coach">
      <Sparky mood={mood} />
      <div className="bubble">{children}</div>
    </div>
  );
}

function ReadAloud({ text }: { text: string }) {
  const ok = useSyncExternalStore(
    () => () => {},
    () => "speechSynthesis" in window,
    () => false,
  );
  if (!ok) return null;
  return (
    <button
      className="btn small ghost"
      onClick={() => {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.92;
        speechSynthesis.speak(u);
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
      Read it to me
    </button>
  );
}

export function PlanNotice({ message, planUrl }: { message: string; planUrl?: string }) {
  return (
    <div className="bubble" style={{ marginTop: 12 }}>
      <p>{message}</p>
      <div className="row">
        <button className="btn small go" onClick={() => openPlan(planUrl)}>
          Get a plan
        </button>
        <span className="sub">Kids: ask a grown-up to help.</span>
      </div>
    </div>
  );
}

/* ---------- card ---------- */
/** Card examples that are code (a file name label, or code-looking text) show as code, not as a quote. */
const isCode = (label: string, text: string) =>
  /\.(js|ts|tsx|py|html|css|json|sql)\b|console|code|terminal|log/i.test(label) || /[{};]\s*$|=>|^\s*(const|let|function|if|for|import|def|SELECT)\b/m.test(text);

export function CardStep({ step, kids, report }: Props<"card">) {
  useEffect(() => {
    report("good");
  }, [report]);
  return (
    <div>
      <Coach mood={step.mood ?? "happy"}>
        <h2>{step.title}</h2>
      </Coach>
      {step.body.map((p, i) => (
        <p key={i} style={{ fontSize: kids ? 21 : 19, fontWeight: kids ? 700 : 600 }}>
          {p}
        </p>
      ))}
      {step.example && (
        <div className="grid" style={{ marginTop: 18 }}>
          {step.example.map((e) => (
            <div key={e.label} className="panel" style={{ padding: 16 }}>
              <span className="tag">{e.label}</span>
              {isCode(e.label, e.text) ? (
                <pre className="code-ex">{e.text}</pre>
              ) : (
                <p style={{ margin: "8px 0 0", fontWeight: 700 }}>&ldquo;{e.text}&rdquo;</p>
              )}
            </div>
          ))}
        </div>
      )}
      {kids && (
        <div style={{ marginTop: 12 }}>
          <ReadAloud text={`${step.title}. ${step.body.join(" ")}`} />
        </div>
      )}
    </div>
  );
}

/* ---------- quiz ---------- */
export function QuizStep({ step, kids, report }: Props<"quiz">) {
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState<number | null>(null);
  /** Wrong options crossed out after a miss, one per ask. */
  const [out, setOut] = useState<number[]>([]);
  const missedOnce = checked !== null && checked !== step.answer;
  const canRuleOut = step.options.some((_, i) => i !== step.answer && i !== checked && !out.includes(i));
  return (
    <div>
      <Coach mood={checked === null ? "think" : checked === step.answer ? "cheer" : "oops"}>
        <h2>{step.question}</h2>
      </Coach>
      {step.options.map((o, i) => {
        const gone = out.includes(i);
        const cls = gone ? "out" : checked === i ? (i === step.answer ? "right" : "wrong") : pick === i ? "picked" : "";
        return (
          <button
            key={i}
            className={`btn opt ${cls}`}
            disabled={checked === step.answer || gone}
            aria-label={gone ? `${o} (ruled out)` : undefined}
            onClick={() => {
              setPick(i);
              setChecked(null);
              report("pending");
            }}
          >
            {o}
          </button>
        );
      })}
      {kids && <ReadAloud text={`${step.question} ${step.options.join(". Or, ")}`} />}
      {checked !== step.answer && (
        <button
          className="btn go"
          style={{ marginTop: 8 }}
          disabled={pick === null}
          onClick={() => {
            setChecked(pick);
            report(pick === step.answer ? "good" : "bad", pick === step.answer ? step.explain : "Not quite. Try another one!");
          }}
        >
          Check
        </button>
      )}
      {missedOnce && canRuleOut && (
        <button
          className="btn small ghost rule-out"
          onClick={() => {
            const wrong = step.options.map((_, i) => i).filter((i) => i !== step.answer && i !== checked && !out.includes(i));
            const i = wrong[0];
            setOut([...out, i]);
            if (pick === i) setPick(null);
          }}
        >
          {kids ? "Cross one out" : "Rule one out"}
        </button>
      )}
    </div>
  );
}

/* ---------- chat ---------- */
type Msg = { role: "user" | "assistant"; content: string };

export function ChatStep({ step, kids, report }: Props<"chat">) {
  const [log, setLog] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [tries, setTries] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [plan, setPlan] = useState<{ message: string; planUrl?: string } | null>(null);
  const [passed, setPassed] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" });
  }, [log, busy]);

  async function send() {
    const msg = text.trim();
    if (!msg || busy) return;
    const next: Msg[] = [...log, { role: "user", content: msg }];
    setLog(next);
    setText("");
    setBusy(true);
    setNote(null);
    const [res, grade] = await Promise.all([
      post<{ reply: string; redacted?: boolean }>("/api/chat", { messages: next, kids }),
      passed ? Promise.resolve(null) : post<{ pass: boolean; feedback: string }>("/api/check", { kind: "chat", goal: step.goal, check: step.check, attempt: msg, kids }),
    ]);
    setBusy(false);
    if (res.error === "plan") return setPlan({ message: res.message ?? "", planUrl: res.planUrl });
    if (res.error) {
      setLog(next);
      return setNote(res.message ?? "Something went wrong. Try again.");
    }
    setLog([...next, { role: "assistant", content: res.reply }]);
    if (res.redacted) setNote("Sparky hid some private info in your message. Keep things like your address and school secret!");
    if (grade && !grade.error) {
      setTries((t) => t + 1);
      if (grade.pass) setPassed(true);
      report(grade.pass ? "good" : "bad", grade.feedback);
    }
  }

  return (
    <div>
      <Coach mood={passed ? "cheer" : busy ? "think" : "happy"}>
        <span className="sub">Your mission</span>
        <h3 style={{ marginTop: 4 }}>{step.goal}</h3>
      </Coach>
      <div className={`chat-card${busy ? " busy" : ""}${passed ? " passed" : ""}`}>
        <div className="chat-head">
          <span className="chat-av"><Sparky mood={busy ? "think" : passed ? "cheer" : "happy"} size={30} /></span>
          <span>
            <b>Chat Buddy</b>
            <small>{busy ? "typing..." : "online"}</small>
          </span>
          {passed && <span className="chat-done">Goal reached</span>}
        </div>
        <div className="chat-log" aria-live="polite">
          {log.length === 0 && (
            <div className="chat-empty">
              <Sparky mood="wave" size={64} />
              <p>{kids ? "Say hi! I'm ready to chat." : "Chat Buddy is ready. Say hello, or tap \u201cGive me an idea.\u201d"}</p>
            </div>
          )}
          {log.map((m, i) => (
            <ChatBubble key={i} role={m.role === "user" ? "me" : "bot"} avatar={<Sparky mood="happy" size={26} />}>
              {m.content}
            </ChatBubble>
          ))}
          {busy && (
            <ChatBubble role="bot" avatar={<Sparky mood="think" size={26} />}>
              <TypingIndicator label="Chat Buddy is typing" />
            </ChatBubble>
          )}
          <div ref={end} />
        </div>
        <ChatInput id="chat-input" value={text} onChange={setText} onSubmit={send} busy={busy} placeholder={step.placeholder} label="Your message" maxLength={600}>
          <button type="button" className="ui-chip" onClick={() => setText(step.hint.replace(/^(Try something like|Try): ?/i, ""))}>
            <Lightbulb size={14} /> Give me an idea
          </button>
          {tries >= 2 && !passed && (
            <button type="button" className="ui-chip" onClick={() => report("good", "Skipped for now. Come back and try again anytime!")}>
              <SkipForward size={14} /> Skip for now
            </button>
          )}
        </ChatInput>
      </div>
      {note && <p className="sub" style={{ marginTop: 10 }}>{note}</p>}
      {plan && <PlanNotice {...plan} />}
    </div>
  );
}

/* ---------- compare (scripted) ---------- */
function Typer({ text, go, onDone }: { text: string; go: boolean; onDone?: () => void }) {
  const [n, setN] = useState(0);
  const words = text.split(" ");
  useEffect(() => {
    if (!go) return;
    if (reduced()) {
      const t = setTimeout(() => {
        setN(words.length);
        onDone?.();
      }, 0);
      return () => clearTimeout(t);
    }
    let i = 0;
    const t = setInterval(() => {
      setN(++i);
      if (i >= words.length) {
        clearInterval(t);
        onDone?.();
      }
    }, 55);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);
  return <>{go ? words.slice(0, n).join(" ") : ""}</>;
}

export function CompareStep({ step, report }: Props<"compare">) {
  const [go, setGo] = useState(false);
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done >= 2) report("good", step.takeaway);
  }, [done, report, step.takeaway]);
  return (
    <div>
      <Coach mood={done >= 2 ? "cheer" : "happy"}>
        <h2>{step.title}</h2>
      </Coach>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
        {[step.a, step.b].map((s, i) => (
          <div key={i} className="panel">
            <div style={{ padding: "12px 16px", borderBottom: "2px solid var(--line)" }}>
              <span className="tag" style={{ ["--c" as string]: i ? "var(--green)" : "var(--coral)" }}>{s.label}</span>
            </div>
            <div className="chatlog" style={{ minHeight: 200 }}>
              <div className="msg me">{s.prompt}</div>
              {go && (
                <div className="msg bot">
                  <Typer text={s.reply} go={go} onDone={() => setDone((d) => d + 1)} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {!go && (
        <button className="btn go pulse" style={{ marginTop: 16 }} onClick={() => setGo(true)}>
          Send both
        </button>
      )}
    </div>
  );
}

/* ---------- makeover ---------- */
export function MakeoverStep({ step, report }: Props<"makeover">) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [plan, setPlan] = useState<{ message: string; planUrl?: string } | null>(null);
  async function go() {
    if (!text.trim() || busy) return;
    setBusy(true);
    report("pending");
    const [res, grade] = await Promise.all([
      post<{ reply: string }>("/api/chat", { messages: [{ role: "user", content: text }], kids: false }),
      post<{ pass: boolean; feedback: string }>("/api/check", { kind: "makeover", goal: step.task, check: step.check, attempt: text, kids: false }),
    ]);
    setBusy(false);
    if (res.error === "plan") return setPlan({ message: res.message ?? "", planUrl: res.planUrl });
    setReply(res.error ? res.message ?? "Something went wrong." : res.reply);
    if (!grade.error) report(grade.pass ? "good" : "bad", grade.feedback);
  }
  return (
    <div>
      <Coach mood={busy ? "think" : "happy"}>
        <span className="sub">Prompt makeover</span>
        <h3 style={{ marginTop: 4 }}>{step.task}</h3>
      </Coach>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
        <div className="panel">
          <div style={{ padding: "12px 16px", borderBottom: "2px solid var(--line)" }}>
            <span className="tag" style={{ ["--c" as string]: "var(--coral)" }}>Before</span>
          </div>
          <div className="chatlog" style={{ minHeight: 0 }}>
            <div className="msg me">{step.weak}</div>
            <div className="msg bot">{step.weakReply}</div>
          </div>
        </div>
        <div className="panel">
          <div style={{ padding: "12px 16px", borderBottom: "2px solid var(--line)" }}>
            <span className="tag" style={{ ["--c" as string]: "var(--green)" }}>After: your version</span>
          </div>
          <div style={{ padding: 14 }}>
            <label htmlFor="makeover" className="sub">Your better prompt</label>
            <textarea id="makeover" className="field" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder={step.hint} maxLength={800} style={{ marginTop: 6 }} />
            <button className="btn go" style={{ marginTop: 10 }} disabled={busy || !text.trim()} onClick={go}>
              {busy ? "Trying it…" : "Try my prompt"}
            </button>
          </div>
          {reply && (
            <div className="chatlog" style={{ minHeight: 0 }}>
              <div className="msg bot">{reply}</div>
            </div>
          )}
        </div>
      </div>
      {plan && <PlanNotice {...plan} />}
    </div>
  );
}

/* ---------- picture ---------- */
const CHIPS: { key: keyof Scene; label: string; opts: string[] }[] = [
  { key: "who", label: "Who?", opts: ["dragon", "cat", "robot"] },
  { key: "where", label: "Where?", opts: ["space", "beach", "forest"] },
  { key: "when", label: "When?", opts: ["day", "night"] },
];
const NAMES: Record<string, string> = { dragon: "A friendly dragon", cat: "A fluffy cat", robot: "A shiny robot", space: "floating in space", beach: "at the beach", forest: "in a forest", day: "in the daytime", night: "at night" };

export function PictureStep({ step, kids, report }: Props<"picture">) {
  const [sel, setSel] = useState<Scene>({ who: "cat", where: "beach", when: "day" });
  const [text, setText] = useState("");
  const [svg, setSvg] = useState<string>(() => drawScene({ who: "cat", where: "beach", when: "day" }));
  const [src, setSrc] = useState<string | null>(null);
  const [gen, setGen] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [plan, setPlan] = useState<{ message: string; planUrl?: string } | null>(null);
  const prompt = step.chips ? `${NAMES[sel.who]} ${NAMES[sel.where]} ${NAMES[sel.when]}` : text.trim();

  async function make() {
    if (!prompt || gen) return;
    setGen(true);
    setMsg(null);
    report("pending");
    const started = Date.now();
    const res = await post<{ src?: string; demo?: boolean }>("/api/image", { prompt, kids });
    const wait = Math.max(0, 900 - (Date.now() - started));
    setTimeout(() => {
      setGen(false);
      if (res.error === "plan") return setPlan({ message: res.message ?? "", planUrl: res.planUrl });
      if (res.error) return setMsg(res.message ?? "The picture maker got stuck. Try again!");
      if (res.src) setSrc(res.src);
      else {
        setSrc(null);
        setSvg(drawScene(step.chips ? sel : sceneFromText(prompt)));
        if (res.demo) setMsg("Practice mode: Sparky drew this one. Connect publik for real AI pictures.");
      }
      const words = prompt.toLowerCase();
      const ok = !step.mustIncludeAny || step.mustIncludeAny.some((w) => words.includes(w));
      report(ok ? "good" : "bad", ok ? "Look what your words made!" : step.hint);
    }, wait);
  }

  return (
    <div>
      <Coach mood={gen ? "think" : "happy"}>
        <span className="sub">Picture Maker</span>
        <h3 style={{ marginTop: 4 }}>{step.goal}</h3>
      </Coach>
      <div className="pm">
        <div>
          <div className={`canvas${gen ? " gen" : ""}`}>
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={`AI picture: ${prompt}`} />
            ) : (
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Picture: ${prompt || "a sample scene"}`} dangerouslySetInnerHTML={{ __html: svg }} />
            )}
            <div className="shine" />
          </div>
          {msg && <p className="sub" style={{ marginTop: 8 }}>{msg}</p>}
        </div>
        <div>
          {step.chips ? (
            CHIPS.map((g) => (
              <div key={g.key} style={{ marginBottom: 12 }}>
                <span className="sub">{g.label}</span>
                <div className="chips" style={{ marginTop: 6 }}>
                  {g.opts.map((o) => (
                    <button key={o} className="btn small" aria-pressed={sel[g.key] === o} onClick={() => setSel((s) => ({ ...s, [g.key]: o }))}>
                      {o[0].toUpperCase() + o.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <>
              <label htmlFor="pic" className="sub">Describe your picture</label>
              <textarea id="pic" className="field" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder={step.hint} maxLength={300} style={{ marginTop: 6 }} />
            </>
          )}
          <div className="bubble" style={{ margin: "12px 0", fontFamily: "var(--display)", fontSize: 18 }}>
            &ldquo;{prompt || "…"}&rdquo;
          </div>
          <button className="btn go pulse" disabled={gen || !prompt} onClick={make}>
            {gen ? "Drawing…" : "Make my picture"}
          </button>
          {plan && <PlanNotice {...plan} />}
        </div>
      </div>
    </div>
  );
}

/* ---------- sort ---------- */
export function SortStep({ step, kids, report }: Props<"sort">) {
  const [placed, setPlaced] = useState<Record<number, number>>({});
  const [sel, setSel] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const left = step.items.map((_, i) => i).filter((i) => placed[i] === undefined);
  function drop(bin: number) {
    if (sel === null) return;
    if (step.items[sel].bin === bin) {
      const next = { ...placed, [sel]: bin };
      setPlaced(next);
      setSel(null);
      if (Object.keys(next).length === step.items.length) report("good", step.explain ?? "All sorted!");
      else report("pending");
    } else {
      setWrong(sel);
      report("bad", "Hmm, not that one. Think again!");
      setTimeout(() => setWrong(null), 450);
    }
  }
  return (
    <div>
      <Coach mood={left.length === 0 ? "cheer" : wrong !== null ? "oops" : "think"}>
        <h3>{step.title}</h3>
      </Coach>
      {kids && <ReadAloud text={step.title} />}
      <div className="pool" aria-label="Cards to sort">
        {left.map((i) => (
          <button key={i} className={`chip${sel === i ? " sel" : ""}${wrong === i ? " wrong" : ""}`} onClick={() => setSel(sel === i ? null : i)} aria-pressed={sel === i}>
            {step.items[i].text}
          </button>
        ))}
        {left.length === 0 && <p className="live">All sorted!</p>}
      </div>
      <div className="bins">
        {step.bins.map((b, bi) => (
          <div
            key={b}
            className={`bin${sel !== null ? " ready" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={`Put it in ${b}`}
            onClick={() => drop(bi)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), drop(bi))}
          >
            <h4>{b}</h4>
            {step.items.map((it, i) =>
              placed[i] === bi ? (
                <span key={i} className="chip right" style={{ cursor: "default" }}>
                  {it.text}
                </span>
              ) : null,
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- tokens ---------- */
const TC = ["#ffd43b", "#9fd3ff", "#ffb7a6", "#b6f0cf", "#e2ccff", "#ffd8a8"];
export function tokenize(t: string): string[] {
  const parts = t.match(/\s*[A-Za-z]+|\s*\d+|\s*[^\sA-Za-z\d]/g) || [];
  const out: string[] = [];
  for (const p of parts) {
    const w = p.trim();
    if (w.length > 7 && /^[A-Za-z]+$/.test(w)) {
      const lead = p.slice(0, p.length - w.length);
      for (let i = 0; i < w.length; i += 5) out.push((i ? "" : lead) + w.slice(i, i + 5));
    } else out.push(p);
  }
  return out;
}
export function TokensStep({ step, report }: Props<"tokens">) {
  const [t, setT] = useState(step.sample);
  useEffect(() => {
    report("good");
  }, [report]);
  const toks = tokenize(t);
  return (
    <div>
      <Coach mood="happy">
        <h2>{step.title}</h2>
      </Coach>
      <p>{step.body}</p>
      <input className="field" value={t} onChange={(e) => setT(e.target.value)} aria-label="Text to split into tokens" maxLength={300} />
      <div className="toks" aria-live="polite">
        {toks.map((k, i) => (
          <span key={`${i}-${k}`} style={{ background: TC[i % TC.length], animationDelay: `${Math.min(i, 30) * 30}ms` }}>
            {k}
          </span>
        ))}
      </div>
      <p className="sub" style={{ marginTop: 10 }}>
        {toks.length} tokens from {t.length} characters. A rough demo: real tokenizers split a little differently.
      </p>
    </div>
  );
}

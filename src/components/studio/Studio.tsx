"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { lineDiff, params, type DemoPlanner, type ToolSpec } from "@/lib/agent";
import { useAgent, useWorld } from "@/components/labs/AgentPanel";
import { openPlan } from "@/lib/plan";
import { modeStore } from "@/lib/mode";
import { applyTweak, bundle, findTweaks, type Tweak } from "@/lib/studio/bundle";
import { TEMPLATES, templateById, type Files, type TemplateId } from "@/lib/studio/templates";
import { atStage, createProject, deleteProject, missionStore, openProject, projectStore, saveProject, type Project } from "@/lib/studio/projects";

const CodeEditor = dynamic(() => import("./CodeEditor"), { ssr: false, loading: () => <div className="studio-editor loading">Loading editor…</div> });

type Line = { level: "log" | "info" | "warn" | "error"; text: string };
type Change = { file: string; before: string; after: string };
type World = { files: Files };

const FILE_RE = /^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\.(?:html|css|js|json|txt|md)$/;
const MAX_FILES = 30;
const MAX_FILE = 200_000;
const order = (names: string[]) =>
  [...names].sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));

/** PLAYER_SPEED → "Player speed", startFallSpeed → "Start fall speed". */
const label = (name: string) => {
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export default function Studio() {
  const { projects, current } = projectStore.use();
  const project = projects.find((p) => p.id === current) ?? null;
  const [picking, setPicking] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(location.search).get("mission") !== "1") return;
    const m = missionStore.read().mission;
    const { projects: all, current: cur } = projectStore.read();
    if (m?.stages) {
      // A capstone builds one game from scratch: its own project, reopened on every visit.
      if (m.project && all.some((p) => p.id === m.project)) projectStore.set((s) => ({ ...s, current: m.project! }));
      else {
        const p = createProject(m.template, m.title);
        missionStore.set((s) => (s.mission ? { mission: { ...s.mission, project: p.id } } : s));
      }
    } else if (m && !all.some((p) => p.id === cur && p.template === m.template)) createProject(m.template);
    history.replaceState(null, "", "/studio");
  }, []);

  if (!project || picking)
    return <TemplatePicker onPick={(t) => { createProject(t); setPicking(false); }} onCancel={project ? () => setPicking(false) : undefined} />;
  return <Workspace key={project.id} project={project} projects={projects} onNew={() => setPicking(true)} />;
}

function TemplatePicker({ onPick, onCancel }: { onPick: (t: TemplateId) => void; onCancel?: () => void }) {
  return (
    <div className="studio-pick">
      <div className="studio-pick-in">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <h1>Game Studio</h1>
            <p className="lead">Pick a starter game. It runs right away, and the coding agent can change anything in it.</p>
          </div>
          {onCancel ? <button className="btn ghost" onClick={onCancel}>Back to my game</button> : <Link className="btn ghost" href="/learn/your-first-real-game">Lessons</Link>}
        </div>
        <div className="studio-templates">
          {TEMPLATES.map((t) => (
            <button key={t.id} className="studio-tpl" onClick={() => onPick(t.id)}>
              <b>{t.name}</b>
              <span>{t.blurb}</span>
              <span className="go">Start →</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Workspace({ project, projects, onNew }: { project: Project; projects: Project[]; onNew: () => void }) {
  const kids = modeStore.use().kids;
  const { mission } = missionStore.use();
  const { world, mutate } = useWorld<World>(() => ({ files: { ...project.files } }));
  const files = world.current.files;
  const names = order(Object.keys(files));
  const [active, setActive] = useState(names.includes("game.js") ? "game.js" : names[0]);
  const saveKey = `sparkpath:game-save:${project.id}`;
  const readSave = useCallback((): Record<string, string> => {
    try {
      return JSON.parse(localStorage.getItem(saveKey) || "{}");
    } catch {
      return {};
    }
  }, [saveKey]);
  const [doc, setDoc] = useState(() => bundle(project.files, "studio", readSave()));
  const [runKey, setRunKey] = useState(0);
  const [lines, setLines] = useState<Line[]>([]);
  const linesRef = useRef<Line[]>([]);
  const [autoRun, setAutoRun] = useState(true);
  const [ask, setAsk] = useState(false);
  const [lower, setLower] = useState<"console" | "tweak">("tweak");
  const [pane, setPane] = useState<"code" | "game" | "agent">("game");
  const [name, setName] = useState(project.name);
  const frame = useRef<HTMLIFrameElement>(null);
  const changes = useRef<Change[]>([]);
  const checkpoints = useRef<{ label: string; files: Files }[]>([]);
  const [checkCount, setCheckCount] = useState(0);
  const aiCalls = useRef<number[]>([]);

  /* ---------- files ---------- */
  const persist = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autorun = useRef<ReturnType<typeof setTimeout> | null>(null);
  const run = (focus = false) => {
    linesRef.current = [];
    setLines([]);
    setDoc(bundle(world.current.files, "studio", readSave()));
    setRunKey((k) => k + 1);
    if (focus) setTimeout(() => frame.current?.contentWindow?.focus(), 150);
  };

  const touched = () => {
    if (persist.current) clearTimeout(persist.current);
    persist.current = setTimeout(() => saveProject(project.id, { files: { ...world.current.files } }), 400);
    if (autorun.current) clearTimeout(autorun.current);
    if (autoRun) autorun.current = setTimeout(() => run(), 900);
  };

  const setFile = (path: string, text: string | null) => {
    mutate((w) => {
      if (text === null) delete w.files[path];
      else w.files[path] = text;
    });
    touched();
  };

  /* ---------- preview messages: console + in-game AI ---------- */
  useEffect(() => {
    const onMsg = async (e: MessageEvent) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return;
      const d = e.data as { __studio?: number; type?: string; level?: Line["level"]; text?: string; id?: number; prompt?: string; system?: string; json?: boolean };
      if (!d || d.__studio !== 1) return;
      if (d.type === "console") {
        const l = { level: d.level ?? "log", text: String(d.text ?? "") };
        linesRef.current = [...linesRef.current, l].slice(-200);
        setLines(linesRef.current);
        if (l.level === "error") setLower("console");
      }
      if (d.type === "save") {
        const text = JSON.stringify((d as { data?: unknown }).data ?? {});
        if (text.length < 50_000) try { localStorage.setItem(saveKey, text); } catch {}
      }
      if (d.type === "ai") {
        const reply = (m: Record<string, unknown>) => frame.current?.contentWindow?.postMessage({ __studio: 1, type: "ai-result", id: d.id, ...m }, "*");
        const now = Date.now();
        aiCalls.current = aiCalls.current.filter((t) => now - t < 60_000);
        if (aiCalls.current.length >= 20) return reply({ error: "The game asked the AI too many times this minute. Wait a moment." });
        aiCalls.current.push(now);
        try {
          const res = await fetch("/api/game-ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: d.prompt, system: d.system, json: d.json, kids }) });
          const data = (await res.json()) as { text?: string; message?: string };
          reply(res.ok ? { text: data.text ?? "" } : { error: data.message || "The AI did not answer." });
        } catch {
          reply({ error: "Could not reach the AI." });
        }
      }
    };
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, [kids, saveKey]);

  /* ---------- agent tools ---------- */
  const record = (file: string, before: string, after: string) => {
    changes.current.push({ file, before, after });
    const d = lineDiff(before, after);
    return { diff: changes.current.length - 1, added: d.filter((x) => x.t === "+").length, removed: d.filter((x) => x.t === "-").length };
  };
  const runAndCheck = () =>
    new Promise<unknown>((resolve) => {
      run();
      setTimeout(() => {
        const errors = linesRef.current.filter((l) => l.level === "error").map((l) => l.text);
        const logs = linesRef.current.filter((l) => l.level !== "error").slice(-15).map((l) => `${l.level}: ${l.text}`);
        resolve(errors.length ? { ok: false, errors, logs } : { ok: true, note: "Ran for 2.5 seconds with no errors.", logs });
      }, 2500);
    });

  const tools = (): ToolSpec[] => [
    { name: "list_files", description: "List the project's files with their sizes.", parameters: params({}), run: () => order(Object.keys(world.current.files)).map((n) => ({ path: n, chars: world.current.files[n].length })) },
    {
      name: "read_file",
      description: "Read a file's full text.",
      parameters: params({ path: { type: "string" } }),
      run: ({ path }) => world.current.files[String(path)] ?? { error: `No file called ${path}. Use list_files.` },
    },
    {
      name: "write_file",
      description: "Create a file, or replace a file's entire contents. Use for new files and big rewrites.",
      parameters: params({ path: { type: "string", description: "e.g. game.js or levels.js" }, content: { type: "string", description: "The complete file" } }),
      needsApproval: ask,
      run: ({ path, content }) => {
        const p = String(path), text = String(content ?? "");
        if (!FILE_RE.test(p)) return { error: "Use a simple file name like game.js, enemies.js or style.css." };
        if (text.length > MAX_FILE) return { error: "That file is too big. Split it into smaller files." };
        const before = world.current.files[p];
        if (before === undefined && Object.keys(world.current.files).length >= MAX_FILES) return { error: "The project has too many files." };
        setFile(p, text);
        setActive(p);
        return { ok: true, path: p, created: before === undefined, ...record(p, before ?? "", text) };
      },
    },
    {
      name: "edit_file",
      description: "Replace one exact piece of text in a file. old_text must appear exactly once; include a few lines of context.",
      parameters: params({ path: { type: "string" }, old_text: { type: "string" }, new_text: { type: "string" } }),
      needsApproval: ask,
      run: ({ path, old_text, new_text }) => {
        const p = String(path), o = String(old_text ?? ""), n = String(new_text ?? "");
        const before = world.current.files[p];
        if (before === undefined) return { error: `No file called ${p}.` };
        if (!o) return { error: "old_text is empty." };
        const count = before.split(o).length - 1;
        if (count === 0) return { error: "old_text was not found. Read the file again and copy the exact text, including spaces." };
        if (count > 1) return { error: `old_text appears ${count} times. Include more surrounding lines so it is unique.` };
        const after = before.replace(o, () => n);
        setFile(p, after);
        setActive(p);
        return { ok: true, path: p, ...record(p, before, after) };
      },
    },
    {
      name: "delete_file",
      description: "Delete a file. index.html cannot be deleted.",
      parameters: params({ path: { type: "string" } }),
      needsApproval: true,
      run: ({ path }) => {
        const p = String(path);
        if (p === "index.html") return { error: "index.html is needed to run the game." };
        const before = world.current.files[p];
        if (before === undefined) return { error: `No file called ${p}.` };
        setFile(p, null);
        setActive("index.html");
        return { ok: true, deleted: p, ...record(p, before, "") };
      },
    },
    { name: "run_game", description: "Reload the game, let it run for 2.5 seconds, and return console errors and recent logs.", parameters: params({}), run: runAndCheck },
  ];

  const demo: DemoPlanner = async (text, call) => {
    const t = text.toLowerCase();
    const tw = findTweaks(world.current.files).filter((x): x is Extract<Tweak, { kind: "number" }> => x.kind === "number");
    const speed = tw.find((x) => /SPEED/.test(x.name));
    if (speed && /faster|slower|speed/.test(t)) {
      const v = Math.min(speed.max, Math.max(speed.min, Math.round(speed.value * (/slower/.test(t) ? 0.6 : 1.5) * 10) / 10));
      const f = (await call("read_file", { path: speed.file })) as string;
      const line = f.split("\n")[speed.line];
      await call("edit_file", { path: speed.file, old_text: line, new_text: applyTweak(line, { ...speed, line: 0 }, v) });
      await call("run_game");
      return `I made it ${v > speed.value ? "faster" : "slower"}: ${label(speed.name).toLowerCase()} went from ${speed.value} to ${v}. Play a round and see if it feels better. If not, drag the slider or press Undo.`;
    }
    await call("list_files");
    return "I'm in demo mode (the AI isn't connected), so I can only do small things like \"make it faster\". Sign in to Sparkpath to use the full coding agent. You can still tune the game with the sliders.";
  };

  const fileList = () => order(Object.keys(world.current.files)).map((n) => `${n} (${world.current.files[n].length} chars)`).join(", ");
  const agent = useAgent({
    system: () =>
      `Project "${name}" (started from the ${project.template} template). Files: ${fileList()}.
The learner currently has ${active} open.${mission ? `\nThe learner's current lesson goal: ${mission.goal}` : ""}${kids ? "\nThe learner is about 11 to 13. Explain in short, simple sentences." : ""}`,
    tools,
    demo,
    kids,
    config: { endpoint: "/api/studio", maxTurns: 24, resultLimit: 40000, stepDelay: 60 },
  });

  const send = (text: string) => {
    if (!text.trim() || agent.busy) return;
    checkpoints.current.push({ label: text.trim().slice(0, 60), files: { ...world.current.files } });
    checkpoints.current = checkpoints.current.slice(-20);
    setCheckCount(checkpoints.current.length);
    agent.send(text);
  };
  const undo = () => {
    const cp = checkpoints.current.pop();
    setCheckCount(checkpoints.current.length);
    if (!cp) return;
    mutate((w) => void (w.files = { ...cp.files }));
    if (!(active in cp.files)) setActive("index.html");
    touched();
    run();
  };

  /* ---------- tweaks, download, rename ---------- */
  const tweaks = useMemo(() => findTweaks(files), [files, runKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const setTweak = (t: Tweak, v: number | string) => setFile(t.file, applyTweak(world.current.files[t.file], t, v));

  const download = () => {
    const blob = new Blob([bundle(world.current.files, "export")], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${name.replace(/[^\w -]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "my-game"}.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const newFile = () => {
    const n = prompt("New file name (for example enemies.js or levels.js)");
    if (!n) return;
    if (!FILE_RE.test(n)) return alert("Use a simple name like enemies.js, levels.js or notes.md.");
    if (files[n] !== undefined) return setActive(n);
    setFile(n, n.endsWith(".js") ? `// ${n}\n// Remember to load it in index.html: <script src="${n}"></script>\n` : "");
    setActive(n);
  };
  const removeFile = (n: string) => {
    if (n === "index.html" || !confirm(`Delete ${n}?`)) return;
    setFile(n, null);
    setActive("index.html");
  };

  const errors = lines.filter((l) => l.level === "error").length;

  return (
    <div className={`studio pane-${pane}`}>
      <header className="studio-bar">
        <Link href="/" className="studio-home" aria-label="Sparkpath home">Sparkpath</Link>
        <span className="studio-sep">/</span>
        <span className="studio-title">Game Studio</span>
        <input className="studio-name" value={name} aria-label="Game name" onChange={(e) => setName(e.target.value)} onBlur={() => saveProject(project.id, { name: name.trim() || "My game" })} />
        <select className="studio-select" aria-label="Open a project" value={project.id} onChange={(e) => (e.target.value === "__new" ? onNew() : openProject(e.target.value))}>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          <option value="__new">+ New game…</option>
        </select>
        <div className="studio-actions">
          <button className="btn small go" onClick={() => run(true)} title="Run the game (restart)">▶ Run</button>
          <label className="studio-check"><input type="checkbox" checked={autoRun} onChange={(e) => setAutoRun(e.target.checked)} /> Auto-run</label>
          <button className="btn small ghost" onClick={download} title="Download as one HTML file">Download</button>
          <button className="btn small ghost" onClick={() => { if (confirm(`Delete "${name}"? This can't be undone.`)) deleteProject(project.id); }}>Delete</button>
        </div>
      </header>

      {mission && <MissionBar onDownload={download} />}

      <nav className="studio-tabs" aria-label="Studio panels">
        {(["code", "game", "agent"] as const).map((p) => (
          <button key={p} aria-pressed={pane === p} onClick={() => setPane(p)}>{p === "code" ? "Code" : p === "game" ? "Game" : "Agent"}</button>
        ))}
      </nav>

      <div className="studio-grid">
        <aside className="studio-files" aria-label="Files">
          <div className="studio-head">Files <button className="studio-icon" onClick={newFile} aria-label="New file" title="New file">+</button></div>
          <ul>
            {names.map((n) => (
              <li key={n}>
                <button className={n === active ? "on" : ""} onClick={() => { setActive(n); setPane("code"); }}>{n}</button>
                {n !== "index.html" && <button className="studio-del" aria-label={`Delete ${n}`} onClick={() => removeFile(n)}>×</button>}
              </li>
            ))}
          </ul>
          <div className="studio-ideas">
            <div className="studio-head">Ideas to try</div>
            {(templateById(project.template)?.ideas ?? []).map((i) => (
              <button key={i} onClick={() => { send(i); setPane("agent"); }} disabled={agent.busy}>{i}</button>
            ))}
          </div>
        </aside>

        <section className="studio-code" aria-label="Code">
          <div className="studio-head mono">{active}</div>
          {files[active] !== undefined && <CodeEditor path={active} value={files[active]} onChange={(v) => setFile(active, v)} />}
        </section>

        <section className="studio-run" aria-label="Game">
          <div className="studio-frame">
            <iframe ref={frame} key={runKey} title="Your game" sandbox="allow-scripts allow-pointer-lock" srcDoc={doc} />
          </div>
          <div className="studio-lower">
            <div className="studio-head">
              <button aria-pressed={lower === "tweak"} onClick={() => setLower("tweak")}>Tweak{tweaks.length ? ` (${tweaks.length})` : ""}</button>
              <button aria-pressed={lower === "console"} onClick={() => setLower("console")}>Console{errors ? <span className="studio-err"> {errors} error{errors > 1 ? "s" : ""}</span> : ""}</button>
              {lower === "console" && <button className="studio-icon" style={{ marginLeft: "auto" }} onClick={() => { linesRef.current = []; setLines([]); }}>Clear</button>}
            </div>
            {lower === "console" ? (
              <div className="studio-console" aria-live="polite">
                {!lines.length && <p className="dim">console.log output and errors show up here.</p>}
                {lines.map((l, i) => <div key={i} className={`cl ${l.level}`}>{l.text}</div>)}
              </div>
            ) : (
              <div className="studio-tweaks">
                {!tweaks.length && <p className="dim">No sliders yet. Ask the agent: &ldquo;Give me sliders for the things I&rsquo;ll want to tune, like speed and colours.&rdquo;</p>}
                {tweaks.map((t) => (
                  <label key={`${t.file}:${t.name}`} className="tw">
                    <span title={t.name}>{label(t.name)}</span>
                    {t.kind === "number" ? (
                      <>
                        <input type="range" min={t.min} max={t.max} step={t.step} value={t.value} onChange={(e) => setTweak(t, Number(e.target.value))} />
                        <output className="mono">{t.value}</output>
                      </>
                    ) : (
                      <input type="color" value={t.value.length === 4 ? "#" + [...t.value.slice(1)].map((c) => c + c).join("") : t.value.slice(0, 7)} onChange={(e) => setTweak(t, e.target.value)} />
                    )}
                  </label>
                ))}
              </div>
            )}
          </div>
        </section>

        <AgentColumn agent={agent} send={send} undo={undo} canUndo={checkCount > 0} ask={ask} setAsk={setAsk} changes={changes} files={files} suggestions={templateById(project.template)?.ideas ?? []} mission={mission?.prompts ?? []} />
      </div>
    </div>
  );
}

function MissionBar({ onDownload }: { onDownload: () => void }) {
  const { mission } = missionStore.use();
  const [open, setOpen] = useState(true);
  if (!mission) return null;
  const done = mission.done ?? mission.checklist.map(() => false);
  const tick = (i: number) => missionStore.set((s) => (s.mission ? { mission: { ...s.mission, done: done.map((d, j) => (j === i ? !d : d)) } } : s));
  const all = done.every(Boolean);
  const stages = mission.stages ?? [];
  const at = mission.stage ?? 0;
  const last = at >= stages.length - 1;
  const next = () => missionStore.set((s) => (s.mission ? { mission: last ? { ...s.mission, finished: true } : atStage(s.mission, at + 1) } : s));
  return (
    <div className={`studio-mission${all ? " done" : ""}`}>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <b>{all ? "✓ " : "★ "}{mission.title}</b>
        {stages.length > 0 && <span className="studio-stage">Stage {at + 1} of {stages.length}: {stages[at]?.title}</span>}
        {stages.length ? <span style={{ flex: 1 }} /> : <span className="sub" style={{ flex: 1 }}>{mission.goal}</span>}
        <button className="btn small ghost" onClick={() => setOpen(!open)}>{open ? "Hide" : "Checklist"}</button>
        {mission.lesson && <Link className="btn small" href={`/play/${mission.lesson}`}>Back to lesson</Link>}
        <button className="btn small ghost" onClick={() => missionStore.set(() => ({ mission: null }))} aria-label="Close mission">×</button>
      </div>
      {open && stages.length > 0 && (
        <ol className="studio-stages" aria-label="Stages">
          {stages.map((st, i) => (
            <li key={i} className={i < at || mission.finished ? "past" : i === at ? "now" : ""}>
              <button disabled={i > (mission.reached ?? at)} onClick={() => missionStore.set((s) => (s.mission ? { mission: atStage(s.mission, i) } : s))} title={i > (mission.reached ?? at) ? "Finish the stages before this one first" : st.goal}>{i + 1}. {st.title}</button>
            </li>
          ))}
        </ol>
      )}
      {stages.length > 0 && <p className="studio-goal">{mission.goal}</p>}
      {open && stages[at]?.why && <p className="sub studio-why">{stages[at].why}</p>}
      {open && (
        <ul className="studio-checklist">
          {mission.checklist.map((c, i) => (
            <li key={i}>
              <label><input type="checkbox" checked={done[i] ?? false} onChange={() => tick(i)} /> {c}</label>
            </li>
          ))}
        </ul>
      )}
      {stages.length > 0 && all && !mission.finished && (
        <div className="row" style={{ gap: 10, marginTop: 8, alignItems: "center" }}>
          <button className="btn small go" onClick={next}>{last ? "Finish my game" : `Next stage: ${stages[at + 1]?.title} →`}</button>
          <span className="sub">{last ? "Every stage works. Time to ship it." : "This stage works. Save a moment to play it once more first."}</span>
        </div>
      )}
      {mission.finished && (
        <div className="row" style={{ gap: 10, marginTop: 8, alignItems: "center" }}>
          <b>Your game is finished.</b>
          <button className="btn small go" onClick={onDownload}>Download it as one file</button>
          <span className="sub">It opens in any browser. Send it to a friend and watch them play without helping.</span>
        </div>
      )}
    </div>
  );
}

const callLabel = (name: string, args: Record<string, unknown>) => {
  const p = String(args.path ?? "");
  return name === "read_file" ? `Read ${p}` : name === "write_file" ? `Wrote ${p}` : name === "edit_file" ? `Edited ${p}` : name === "delete_file" ? `Deleted ${p}` : name === "run_game" ? "Ran the game" : name === "list_files" ? "Looked at the files" : name;
};

function DiffView({ before, after }: { before: string; after: string }) {
  const d = lineDiff(before, after);
  // Show changed lines with 2 lines of context.
  const keep = d.map((x, i) => x.t !== " " || d.slice(Math.max(0, i - 2), i + 3).some((y) => y.t !== " "));
  return (
    <pre className="diff studio-diff">
      {d.map((x, i) => (keep[i] ? <div key={i} className={x.t === "+" ? "add" : x.t === "-" ? "del" : ""}>{x.t} {x.s}</div> : keep[i - 1] ? <div key={i} className="dim">  …</div> : null))}
    </pre>
  );
}

function AgentColumn({
  agent, send, undo, canUndo, ask, setAsk, changes, files, suggestions, mission,
}: {
  agent: ReturnType<typeof useAgent>;
  send: (t: string) => void;
  undo: () => void;
  canUndo: boolean;
  ask: boolean;
  setAsk: (v: boolean) => void;
  changes: React.RefObject<Change[]>;
  files: Files;
  suggestions: string[];
  mission: string[];
}) {
  const [text, setText] = useState("");
  const [openDiff, setOpenDiff] = useState<Set<number>>(new Set());
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [agent.events.length, agent.pending, agent.busy]);
  const toggle = (i: number) => setOpenDiff((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const submit = () => { if (!text.trim()) return; send(text); setText(""); };
  const pend = agent.pending;

  return (
    <section className="studio-agent" aria-label="Coding agent">
      <div className="studio-head">
        <span className="dot" /> Agent
        <label className="studio-check" title="Review each change before it is made" style={{ marginLeft: "auto" }}>
          <input type="checkbox" checked={ask} onChange={(e) => setAsk(e.target.checked)} /> Ask first
        </label>
        <button className="studio-icon" onClick={undo} disabled={!canUndo || agent.busy} title="Undo the agent's last request">Undo</button>
        <button className="studio-icon" onClick={agent.reset} disabled={agent.busy}>Clear</button>
      </div>
      <div ref={log} className="studio-log" aria-live="polite">
        {!agent.events.length && (
          <div className="studio-empty">
            <p><b>Tell the agent what to build or change.</b> It reads your files, edits them, runs the game and fixes its own errors. You see every change.</p>
            <p className="dim">Be specific: what should happen, when, and how it should look.</p>
          </div>
        )}
        {agent.events.map((e, i) => {
          if (e.kind === "user") return <div key={i} className="msg me">{e.text}</div>;
          if (e.kind === "assistant") return <div key={i} className="msg bot">{e.text}</div>;
          if (e.kind === "error")
            return (
              <div key={i} className="msg bot" style={{ borderColor: "var(--coral)" }}>
                {e.text} {e.planUrl !== undefined && <button className="btn small go" onClick={() => openPlan(e.planUrl)}>Get a plan</button>}
              </div>
            );
          if (e.kind === "call") return <div key={i} className="act">{callLabel(e.name, e.args)}…</div>;
          if (e.kind === "denied") return <div key={i} className="act bad">✕ You said no to {callLabel(e.name, {})}</div>;
          const r = e.result as { diff?: number; added?: number; removed?: number; ok?: boolean; errors?: string[]; error?: string };
          if (r && typeof r === "object" && "error" in r && r.error) return <div key={i} className="act bad">↳ {r.error}</div>;
          if (e.name === "run_game")
            return <div key={i} className={`act ${r?.ok ? "good" : "bad"}`}>↳ {r?.ok ? "No errors" : `${r?.errors?.length ?? 0} error(s): ${r?.errors?.[0] ?? ""}`}</div>;
          if (r && typeof r.diff === "number") {
            const c = changes.current?.[r.diff];
            return (
              <div key={i}>
                <button className="act link" onClick={() => toggle(r.diff!)}>↳ +{r.added} −{r.removed} · {openDiff.has(r.diff) ? "Hide" : "Show"} diff</button>
                {openDiff.has(r.diff) && c && <DiffView before={c.before} after={c.after} />}
              </div>
            );
          }
          return null;
        })}
        {pend && (
          <div className="approve" role="alertdialog" aria-label="Approve change">
            <b>{callLabel(pend.name, pend.args)}?</b>
            {pend.name === "write_file" && <DiffView before={files[String(pend.args.path)] ?? ""} after={String(pend.args.content ?? "")} />}
            {pend.name === "edit_file" && <DiffView before={String(pend.args.old_text ?? "")} after={String(pend.args.new_text ?? "")} />}
            <div className="row">
              <button className="btn small ok" onClick={() => agent.answer(true)}>Keep change</button>
              <button className="btn small danger" onClick={() => agent.answer(false)}>Reject</button>
            </div>
          </div>
        )}
        {agent.busy && !pend && <div className="msg bot typing" aria-label="Working"><span /><span /><span /></div>}
      </div>
      {!agent.busy && (mission.length > 0 || (!agent.events.length && suggestions.length > 0)) && (
        <div className="studio-sugg">
          {(mission.length ? mission : suggestions).slice(0, 3).map((s) => (
            <button key={s} onClick={() => setText(s)}>{s}</button>
          ))}
        </div>
      )}
      <form className="studio-compose" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <textarea
          value={text}
          rows={3}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
          placeholder="e.g. Add coins that fall sometimes. Catching one gives +5 points and a little flash."
          aria-label="Message the coding agent"
          disabled={agent.busy}
        />
        {agent.busy ? <button type="button" className="btn small danger" onClick={agent.stop}>Stop</button> : <button className="btn small go" disabled={!text.trim()}>Send</button>}
      </form>
    </section>
  );
}

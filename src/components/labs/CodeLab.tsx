"use client";

import { useEffect, useState } from "react";
import { Eye, FileDiff } from "lucide-react";
import type { MissionId } from "@/lib/types";
import { MISSIONS } from "@/content/missions";
import { lineDiff, params, type DemoPlanner, type ToolSpec } from "@/lib/agent";
import { AgentPanel, MissionBanner, useAgent, useWorld } from "./AgentPanel";

type FileName = "index.html" | "style.css" | "script.js";
const NAMES: FileName[] = ["index.html", "style.css", "script.js"];
type Edit = { file: FileName; content: string; summary: string; resolve: (ok: boolean) => void };
type World = { files: Record<FileName, string>; accepted: FileName[] };

const START: Record<FileName, string> = {
  "index.html": `<main>
  <h1>My Page</h1>
  <p>Clicks: <span id="count">0</span></p>
  <button id="counter">Click me</button>
</main>`,
  "style.css": `body {
  font-family: system-ui, sans-serif;
  background: #fdf6e3;
  color: #222;
  display: grid;
  place-items: center;
  min-height: 90vh;
}
button {
  font-size: 18px;
  padding: 10px 18px;
  border-radius: 8px;
  border: 0;
  background: #1865f2;
  color: white;
  cursor: pointer;
}`,
  "script.js": `let count = 0;
const label = document.getElementById("count");

document.getElementById("counter").addEventListener("click", () => {
  count + 1;
  label.textContent = count;
});`,
};

const COLORS: [RegExp, string][] = [
  [/light green|mint/, "#dff7e3"], [/dark green/, "#1e5631"], [/green/, "#bdf0c6"], [/light blue|sky/, "#dbeafe"], [/navy|dark blue/, "#0b2149"],
  [/blue/, "#a9c8ff"], [/pink/, "#ffd6e7"], [/purple|violet/, "#e3d5ff"], [/yellow/, "#fff3b0"], [/orange/, "#ffd8a8"], [/red/, "#ffc9c9"],
  [/black|dark mode|dark/, "#111827"], [/white/, "#ffffff"], [/gr[ae]y/, "#e5e7eb"],
];

const isFixed = (js: string) => /count\s*(\+\+|\+=\s*1|=\s*count\s*\+\s*1)/.test(js);

export function codeMissionDone(id: MissionId, w: World) {
  if (id === "change-colors") return w.accepted.includes("style.css") && !/background:\s*#fdf6e3/.test(w.files["style.css"]);
  if (id === "add-button") return (w.files["index.html"].match(/<button/g) ?? []).length >= 2 && /joke/i.test(w.files["index.html"] + w.files["script.js"]);
  if (id === "fix-bug") return isFixed(w.files["script.js"]);
  return false;
}

export function CodeLab({ mission, onDone, kids }: { mission?: MissionId; onDone?: () => void; kids?: boolean }) {
  const { world, mutate, reset } = useWorld<World>(() => ({ files: { ...START }, accepted: [] }));
  const w = world.current;
  const [tab, setTab] = useState<FileName>("index.html");
  const [edit, setEdit] = useState<Edit | null>(null);
  const [view, setView] = useState<"preview" | "code">("preview");

  const propose = (file: FileName, content: string, summary: string) =>
    new Promise<boolean>((resolve) => {
      setTab(file);
      setEdit({ file, content, summary, resolve });
    });

  const decide = (ok: boolean) => {
    if (!edit) return;
    if (ok) mutate((x) => { x.files[edit.file] = edit.content; x.accepted.push(edit.file); });
    edit.resolve(ok);
    setEdit(null);
  };

  const tools = (): ToolSpec[] => [
    { name: "read_file", description: "Read one project file.", parameters: params({ name: { type: "string", enum: NAMES } }), run: ({ name }) => world.current.files[name as FileName] ?? { error: "No such file" } },
    {
      name: "propose_edit",
      description: "Propose new full contents for one file. The learner reviews a diff and accepts or rejects it.",
      parameters: params({ file: { type: "string", enum: NAMES }, content: { type: "string", description: "The complete new file" }, summary: { type: "string", description: "One sentence on what changed" } }),
      run: async ({ file, content, summary }) => {
        if (!NAMES.includes(file as FileName)) return { error: "Unknown file" };
        const ok = await propose(file as FileName, String(content), String(summary ?? ""));
        return ok ? { accepted: true } : { accepted: false, note: "The learner rejected this change." };
      },
    },
  ];

  const demo: DemoPlanner = async (text, call) => {
    const t = text.toLowerCase();
    const f = world.current.files;
    const color = COLORS.find(([re]) => re.test(t));
    if (color && /background|colou?r|theme|dark|make it|page/.test(t)) {
      await call("read_file", { name: "style.css" });
      const dark = ["#111827", "#0b2149", "#1e5631"].includes(color[1]);
      let css = f["style.css"].replace(/background:\s*[^;]+;/, `background: ${color[1]};`);
      css = css.replace(/(body \{[\s\S]*?)color:\s*[^;]+;/, `$1color: ${dark ? "#f9fafb" : "#222"};`);
      const r = (await call("propose_edit", { file: "style.css", content: css, summary: `Changed the page background to ${color[1]}.` })) as { accepted?: boolean };
      return r.accepted ? "Done. The background is updated in style.css; check the preview." : "No problem, I left style.css as it was. Want a different colour?";
    }
    if (/joke/.test(t)) {
      await call("read_file", { name: "index.html" });
      const html = f["index.html"].replace("</main>", `  <button id="joke">Tell me a joke</button>\n  <p id="joke-text"></p>\n</main>`);
      const r1 = (await call("propose_edit", { file: "index.html", content: html, summary: "Added a joke button and a place to show the joke." })) as { accepted?: boolean };
      if (!r1.accepted) return "Okay, I won't add the button.";
      const js = `${world.current.files["script.js"]}

const jokes = [
  "Why did the computer go to the doctor? It had a virus!",
  "Why was the robot tired? It had a hard drive.",
  "What do you call a fake noodle? An impasta!",
  "Why did the cookie go to the nurse? It felt crummy.",
];
document.getElementById("joke").addEventListener("click", () => {
  const pick = jokes[Math.floor(Math.random() * jokes.length)];
  document.getElementById("joke-text").textContent = pick;
});`;
      const r2 = (await call("propose_edit", { file: "script.js", content: js, summary: "Picks a random joke when the button is clicked." })) as { accepted?: boolean };
      return r2.accepted ? "Added a “Tell me a joke” button. Click it in the preview!" : "I added the button but not the code, so it won't do anything yet.";
    }
    if (/bug|count|fix|stays|doesn|broken|not work|zero|0/.test(t)) {
      const js = (await call("read_file", { name: "script.js" })) as string;
      if (isFixed(js)) return "The counter code already looks right to me. Try clicking it in the preview.";
      const fixed = js.replace(/count \+ 1;/, "count = count + 1;");
      const r = (await call("propose_edit", { file: "script.js", content: fixed, summary: "`count + 1` worked out a number but never saved it. `count = count + 1` stores the new value." })) as { accepted?: boolean };
      return r.accepted ? "Fixed: the line `count + 1;` calculated a new number but threw it away. Now it saves it back into count." : "Okay, I left the bug in place.";
    }
    const title = /(?:title|heading)\s+(?:to|say|says)\s+["“]?([^"”]+)["”]?/i.exec(text);
    if (title) {
      const html = f["index.html"].replace(/<h1>.*<\/h1>/, `<h1>${title[1].replace(/[<>]/g, "")}</h1>`);
      const r = (await call("propose_edit", { file: "index.html", content: html, summary: "Changed the heading." })) as { accepted?: boolean };
      return r.accepted ? "Heading updated." : "Left the heading alone.";
    }
    return "I'm a demo coding agent. Ask me to change a colour, add a joke button, change the heading, or fix the counter bug.";
  };

  const agent = useAgent({
    system: () => `You are a careful coding agent editing a tiny web page (index.html body markup, style.css, script.js). Current files:\n${NAMES.map((n) => `--- ${n}\n${world.current.files[n]}`).join("\n")}\nMake the smallest change that does what the learner asks. Always use propose_edit with the full new file. Explain changes in plain words${kids ? " a 12-year-old understands" : ""}.`,
    tools,
    demo,
    kids,
  });

  const done = mission ? codeMissionDone(mission, w) : false;
  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);
  const m = mission ? MISSIONS[mission] : null;
  const doc = `<!doctype html><html><head><style>${w.files["style.css"]}</style></head><body>${w.files["index.html"]}<script>${w.files["script.js"]}<\/script></body></html>`;

  return (
    <div className="labx">
      {m && <MissionBanner title={m.title} goal={m.goal} done={done} />}
      <div className="lab">
        <div className="appwin">
          <div className="bar2">
            <div className="tabs" role="tablist" style={{ border: 0 }}>
              <button role="tab" aria-selected={view === "preview"} onClick={() => setView("preview")}><Eye size={14} aria-hidden /> Preview</button>
              {NAMES.map((n) => (
                <button key={n} role="tab" className="file" aria-selected={view === "code" && tab === n} onClick={() => { setView("code"); setTab(n); }}>
                  {n}
                </button>
              ))}
            </div>
            <button className="btn small ghost" style={{ marginLeft: "auto" }} onClick={() => { reset(); agent.reset(); setEdit(null); }}>Reset</button>
          </div>
          {edit ? (
            <div className="body" style={{ display: "flex", flexDirection: "column" }}>
              <div className="approve" style={{ margin: 12 }}>
                <b><FileDiff size={15} aria-hidden style={{ verticalAlign: -3, marginRight: 6 }} />Review the change to <code style={{ display: "inline", padding: "1px 5px" }}>{edit.file}</code></b>
                <span>{edit.summary}</span>
                <div className="row">
                  <button className="btn small ok" onClick={() => decide(true)}>Accept</button>
                  <button className="btn small danger" onClick={() => decide(false)}>Reject</button>
                </div>
              </div>
              <pre className="diff" style={{ flex: 1 }} aria-label="Diff">
                {lineDiff(w.files[edit.file], edit.content).map((d, i) => (
                  <div key={i} className={d.t === "+" ? "add" : d.t === "-" ? "del" : ""}>{d.t} {d.s}</div>
                ))}
              </pre>
            </div>
          ) : view === "preview" ? (
            <iframe className="preview body" title="Your page" sandbox="allow-scripts" srcDoc={doc} />
          ) : (
            <textarea
              className="code body"
              spellCheck={false}
              aria-label={`Edit ${tab}`}
              value={w.files[tab]}
              onChange={(e) => mutate((x) => void (x.files[tab] = e.target.value))}
            />
          )}
        </div>
        <AgentPanel
          title="Coding agent"
          agent={agent}
          suggestions={m ? [m.try] : ["Make the background light green", "Add a button that shows a random joke", "The counter stays at 0 when I click. Fix it."]}
        />
      </div>
    </div>
  );
}

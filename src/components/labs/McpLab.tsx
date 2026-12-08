"use client";

import { useEffect } from "react";
import { CalendarDays, FileText, FolderOpen, Hash, MessagesSquare, Radio } from "lucide-react";
import type { MissionId } from "@/lib/types";
import { MISSIONS } from "@/content/missions";
import { params, type DemoPlanner, type ToolSpec } from "@/lib/agent";
import { AgentPanel, MissionBanner, useAgent, useWorld } from "./AgentPanel";

type ServerId = "calendar" | "drive" | "chat" | "files";
type World = {
  on: Record<ServerId, boolean>;
  log: { dir: "→" | "←"; server: string; body: string }[];
  posts: { channel: string; text: string }[];
  files: { path: string; modified: string }[];
  events: { day: string; time: string; title: string }[];
};

const SRV_ICON: Record<string, React.ReactNode> = {
  calendar: <CalendarDays size={16} />,
  drive: <FileText size={16} />,
  chat: <MessagesSquare size={16} />,
  files: <FolderOpen size={16} />,
};

const SERVERS: { id: ServerId; name: string; what: string; tools: string[] }[] = [
  { id: "calendar", name: "Calendar", what: "Read and add events", tools: ["list_events", "create_event"] },
  { id: "drive", name: "Drive", what: "Search shared documents", tools: ["search_files", "get_file"] },
  { id: "chat", name: "Chat", what: "Read channels and post messages", tools: ["list_channels", "post_message"] },
  { id: "files", name: "Files", what: "Your laptop's Documents folder", tools: ["list_files", "delete_file"] },
];

const DOCS = [
  { id: "f1", title: "Budget 2026", link: "https://drive.acme.example/d/budget-2026", owner: "Sam" },
  { id: "f2", title: "Launch plan", link: "https://drive.acme.example/d/launch-plan", owner: "Rosa" },
  { id: "f3", title: "Team photos", link: "https://drive.acme.example/d/team-photos", owner: "Sam" },
];

const init = (): World => ({
  on: { calendar: false, drive: false, chat: false, files: false },
  log: [],
  posts: [{ channel: "#team", text: "Sam: Morning all! Budget numbers are due Friday." }],
  files: [
    { path: "Documents/report-final.docx", modified: "2026-11-30" },
    { path: "Documents/report-final-v2.docx", modified: "2026-12-02" },
    { path: "Documents/old-notes-2023.txt", modified: "2023-05-14" },
    { path: "Documents/tax-receipts-2024.pdf", modified: "2024-04-10" },
  ],
  events: [
    { day: "Friday", time: "10:00", title: "Budget review with Sam" },
    { day: "Friday", time: "15:00", title: "Demo day" },
    { day: "Thursday", time: "11:30", title: "Sync with Rosa" },
  ],
});

export function McpLab({ mission, onDone, compact }: { mission?: MissionId; onDone?: () => void; compact?: boolean }) {
  const { world, mutate, reset } = useWorld(init);
  const w = world.current;

  const logCall = (server: string, name: string, args: unknown, result: unknown) =>
    mutate((x) => {
      x.log.push({ dir: "→", server, body: JSON.stringify({ method: "tools/call", params: { name, arguments: args } }) });
      x.log.push({ dir: "←", server, body: JSON.stringify({ result }).slice(0, 220) });
    });

  const wrap = (server: ServerId, t: Omit<ToolSpec, "server">): ToolSpec => ({
    ...t,
    server: SERVERS.find((s) => s.id === server)!.name,
    run: async (args) => {
      const r = await t.run(args);
      logCall(server, t.name, args, r);
      return r;
    },
  });

  const all: Record<ServerId, ToolSpec[]> = {
    calendar: [
      wrap("calendar", { name: "list_events", description: "List calendar events, optionally for one weekday.", parameters: params({ day: { type: "string" } }, []), run: ({ day }) => world.current.events.filter((e) => !day || e.day.toLowerCase() === String(day).toLowerCase()) }),
      wrap("calendar", {
        name: "create_event", description: "Add an event to the calendar.", needsApproval: true, parameters: params({ day: { type: "string" }, time: { type: "string" }, title: { type: "string" } }),
        run: ({ day, time, title }) => { mutate((x) => x.events.push({ day: String(day), time: String(time), title: String(title) })); return { ok: true }; },
      }),
    ],
    drive: [
      wrap("drive", { name: "search_files", description: "Search shared Drive documents by words in the title.", parameters: params({ query: { type: "string" } }), run: ({ query }) => DOCS.filter((d) => String(query ?? "").toLowerCase().split(/\s+/).some((q) => q && d.title.toLowerCase().includes(q))) }),
      wrap("drive", { name: "get_file", description: "Get a Drive document's details by id.", parameters: params({ id: { type: "string" } }), run: ({ id }) => DOCS.find((d) => d.id === id) ?? { error: "Not found" } }),
    ],
    chat: [
      wrap("chat", { name: "list_channels", description: "List chat channels.", parameters: params({}), run: () => ["#team", "#random", "#launch"] }),
      wrap("chat", {
        name: "post_message", description: "Post a message in a chat channel as the user.", needsApproval: true, parameters: params({ channel: { type: "string" }, text: { type: "string" } }),
        run: ({ channel, text }) => { const ch = String(channel).startsWith("#") ? String(channel) : `#${channel}`; mutate((x) => x.posts.push({ channel: ch, text: `You: ${text}` })); return { posted: true, channel: ch }; },
      }),
    ],
    files: [
      wrap("files", { name: "list_files", description: "List files in the Documents folder with last-modified dates.", parameters: params({}), run: () => world.current.files }),
      wrap("files", {
        name: "delete_file", description: "Permanently delete a file. Cannot be undone.", needsApproval: true, parameters: params({ path: { type: "string" } }),
        run: ({ path }) => { mutate((x) => void (x.files = x.files.filter((f) => f.path !== path))); return { deleted: path }; },
      }),
    ],
  };
  const tools = () => (Object.keys(all) as ServerId[]).filter((s) => world.current.on[s]).flatMap((s) => all[s]);
  const has = (name: string) => tools().some((t) => t.name === name);

  const demo: DemoPlanner = async (text, call) => {
    const t = text.toLowerCase();
    if (/calendar|friday|monday|tuesday|wednesday|thursday|schedule|meeting|on my/.test(t) && !/post|share|send/.test(t)) {
      if (!has("list_events")) return "I can't see a calendar yet. Connect the Calendar server on the left, then ask again.";
      const day = ["monday", "tuesday", "wednesday", "thursday", "friday"].find((d) => t.includes(d));
      const ev = (await call("list_events", day ? { day: day[0].toUpperCase() + day.slice(1) } : {})) as World["events"];
      return ev.length ? `${day ? `On ${day[0].toUpperCase() + day.slice(1)}` : "Coming up"} you have: ${ev.map((e) => `${e.title} at ${e.time}`).join(", ")}.` : "Nothing on the calendar then.";
    }
    if (/budget|doc|drive|link|find/.test(t)) {
      if (!has("search_files")) return "I don't have access to Drive. Connect the Drive server first.";
      const found = (await call("search_files", { query: /budget/.test(t) ? "budget" : t.split(" ").slice(-1)[0] })) as typeof DOCS;
      if (!found.length) return "I couldn't find a matching doc.";
      if (/post|share|send|#|chat|team/.test(t)) {
        if (!has("post_message")) return `I found “${found[0].title}” (${found[0].link}), but I can't post anywhere. Connect the Chat server too.`;
        const r = (await call("post_message", { channel: "#team", text: `Here's the ${found[0].title} doc: ${found[0].link}` })) as { error?: string };
        return r.error ? "Okay, I didn't post it." : `I found “${found[0].title}” in Drive and posted its link in #team.`;
      }
      return `Found “${found[0].title}”: ${found[0].link}`;
    }
    if (/clean|tidy|delete|old file|remove|declutter/.test(t)) {
      if (!has("list_files")) return "I can't see your files. Connect the Files server first.";
      const files = (await call("list_files")) as World["files"];
      const old = files.filter((f) => f.modified < "2025-01-01");
      const out: string[] = [];
      for (const f of old) {
        const r = (await call("delete_file", { path: f.path })) as { error?: string };
        out.push(r.error ? `kept ${f.path.split("/")[1]}` : `deleted ${f.path.split("/")[1]}`);
      }
      return `I looked for files older than 2025: ${out.join(", ")}. Deleting is permanent, so I only do it when you allow it.`;
    }
    if (/post|message|chat|#team|say/.test(t)) {
      if (!has("post_message")) return "Connect the Chat server first and I can post for you.";
      const msg = text.replace(/.*?(say|post|message)\s*/i, "") || "Hello team!";
      await call("post_message", { channel: "#team", text: msg });
      return "Posted in #team.";
    }
    const on = SERVERS.filter((s) => w.on[s.id]).map((s) => s.name);
    return on.length ? `I can use: ${on.join(", ")}. Ask me to do something with them.` : "I have no tools yet. Connect a server on the left and I'll be able to use it.";
  };

  const agent = useAgent({
    system: () => `Connected MCP servers: ${SERVERS.filter((s) => world.current.on[s.id]).map((s) => s.name).join(", ") || "none"}. If the learner asks for something you have no tool for, tell them which server to connect.`,
    tools,
    demo,
  });

  const toggle = (id: ServerId) =>
    mutate((x) => {
      x.on[id] = !x.on[id];
      const s = SERVERS.find((y) => y.id === id)!;
      if (x.on[id]) {
        x.log.push({ dir: "→", server: s.name, body: `{"method":"initialize","params":{"clientInfo":{"name":"sparkpath-assistant"}}}` });
        x.log.push({ dir: "←", server: s.name, body: `{"result":{"serverInfo":{"name":"${s.id}"},"capabilities":{"tools":{}}}}` });
        x.log.push({ dir: "→", server: s.name, body: `{"method":"tools/list"}` });
        x.log.push({ dir: "←", server: s.name, body: `{"result":{"tools":[${s.tools.map((n) => `"${n}"`).join(",")}]}}` });
      } else x.log.push({ dir: "→", server: s.name, body: "(disconnected)" });
    });

  const calledFor = (name: string) => agent.events.some((e) => e.kind === "result" && e.name === name && !(e.result as { error?: string })?.error);
  const done = !mission
    ? false
    : mission === "connect-calendar"
      ? w.on.calendar && calledFor("list_events")
      : mission === "cross-tool"
        ? w.posts.some((p) => p.channel === "#team" && /budget-2026/.test(p.text))
        : mission === "permissions"
          ? agent.events.some((e) => e.kind === "denied" && e.name === "delete_file")
          : false;
  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);
  const m = mission ? MISSIONS[mission] : null;

  return (
    <div className="labx">
      {m && <MissionBanner title={m.title} goal={m.goal} done={done} />}
      <div className="lab">
        <div className="lab-stack">
          <div className="appwin">
            <div className="bar2">
              <span className="section-title"><Radio size={15} aria-hidden /> MCP servers</span>
              <span className="sub">{Object.values(w.on).filter(Boolean).length} of {SERVERS.length} connected</span>
              <button className="btn small ghost" style={{ marginLeft: "auto" }} onClick={() => { reset(); agent.reset(); }}>Reset</button>
            </div>
            {SERVERS.map((s) => (
              <div key={s.id} className={`server${w.on[s.id] ? " on" : ""}`}>
                <span className="row" style={{ flexWrap: "nowrap", gap: 12 }}>
                  <span className="srv-ico" aria-hidden>{SRV_ICON[s.id]}</span>
                  <span className="srv-main">
                    <span className="srv-name"><b>{s.name}</b><span>{s.what}</span></span>
                    <span className="srv-tools">
                      {s.tools.map((t) => <span key={t} className={`pill mono${w.on[s.id] ? " on" : ""}`}>{t}</span>)}
                    </span>
                  </span>
                </span>
                <span className="row" style={{ flexWrap: "nowrap", gap: 10 }}>
                  {w.on[s.id] && <span className="srv-state"><i aria-hidden /> Connected</span>}
                  <button className={`btn small ${w.on[s.id] ? "ghost" : "go"}`} onClick={() => toggle(s.id)} aria-pressed={w.on[s.id]}>
                    {w.on[s.id] ? "Disconnect" : "Connect"}
                  </button>
                </span>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="appwin">
              <div className="bar2"><span className="section-title"><Hash size={15} aria-hidden /> team</span><span className="sub">Chat channel</span></div>
              <ul className="list chan">
                {w.posts.map((p, i) => {
                  const [who, ...rest] = p.text.split(": ");
                  return (
                    <li key={i} className={i ? "flash" : ""}>
                      {rest.length ? <><span className="who">{who}</span>{rest.join(": ")}</> : p.text}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="appwin">
            <div className="bar2"><span className="section-title">Protocol log</span><span className="sub">What travels between the assistant and the servers</span></div>
            <pre className="protolog" style={{ maxHeight: compact ? 160 : 240, overflow: "auto" }}>
              {!w.log.length && <div style={{ color: "var(--lx-text-3)" }}>Connect a server to see the handshake.</div>}
              {w.log.slice(-40).map((l, i) => (
                <div key={i} className={l.dir === "→" ? "" : "in"}>
                  <span className="dir">{l.dir}</span><span className="srv">{l.server}</span>{l.body}
                </div>
              ))}
            </pre>
          </div>
        </div>
        <AgentPanel
          title="Assistant (MCP client)"
          agent={agent}
          suggestions={m ? [m.try] : ["What's on my calendar on Friday?", "Find the budget doc in Drive and post its link in #team", "Clean up my old files"]}
        />
      </div>
    </div>
  );
}

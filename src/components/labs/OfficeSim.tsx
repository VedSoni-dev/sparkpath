"use client";

import { Archive, FileText, Flag, Mail } from "lucide-react";

import { useEffect, useState } from "react";
import type { MissionId } from "@/lib/types";
import { MISSIONS } from "@/content/missions";
import { params, type DemoPlanner, type ToolSpec } from "@/lib/agent";
import { AgentPanel, MissionBanner, useAgent, useWorld } from "./AgentPanel";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;
type Day = (typeof DAYS)[number];
type Email = { id: string; from: string; org: string; kind: "client" | "newsletter" | "team"; subject: string; body: string; archived: boolean; flagged: boolean };
type Ev = { id: string; title: string; day: Day; start: number; mins: number; who: string[]; fresh?: boolean };
type Doc = { id: string; title: string; body: string; fresh?: boolean };
type Draft = { to: string; subject: string; body: string };
type World = { emails: Email[]; events: Ev[]; docs: Doc[]; drafts: Draft[]; flash: string[] };

const toMin = (s: string) => {
  const m = /^(\d{1,2}):?(\d{2})?\s*(am|pm)?$/i.exec(String(s).trim());
  if (!m) return NaN;
  let h = +m[1];
  if (m[3]?.toLowerCase() === "pm" && h < 12) h += 12;
  if (h < 8) h += 12;
  return h * 60 + (+m[2] || 0);
};
const hhmm = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
const asDay = (d: unknown): Day | undefined => DAYS.find((x) => x.toLowerCase().startsWith(String(d ?? "").toLowerCase().slice(0, 3)));

function initWorld(): World {
  const e = (id: string, from: string, org: string, kind: Email["kind"], subject: string, body: string): Email => ({ id, from, org, kind, subject, body, archived: false, flagged: false });
  return {
    emails: [
      e("e1", "Imani Cole", "Brightline (client)", "client", "Launch deadline", "Hi! Quick check: are we still on track for the Wednesday deadline? Our team is planning around it. Thanks, Imani"),
      e("e2", "The Weekly Brief", "Newsletter", "newsletter", "This week in marketing: 5 trends", "Top stories this week, plus our favourite reads. Unsubscribe any time."),
      e("e3", "Rosa Delgado", "Acme (team)", "team", "Sync this week?", "Can we grab 30 minutes this week to plan the launch? Thursday works best for me."),
      e("e4", "Marco Ruiz", "Fernwood Foods (client)", "client", "Invoice question", "Hello, we got invoice #2041 but the total looks different from the quote. Could you take a look?"),
      e("e5", "Design Digest", "Newsletter", "newsletter", "Issue 88: colour palettes we love", "This month's palettes, tools and inspiration."),
      e("e6", "Sam Lee", "Acme (team)", "team", "Lunch order", "Ordering lunch for Thursday's team meeting. Any requests?"),
      e("e7", "Tool Weekly", "Newsletter", "newsletter", "New features roundup", "Everything new in the apps you use, in one email."),
      e("e8", "Ana Costa", "Brightline (client)", "client", "Logo files", "Could you resend the final logo files? The link expired."),
    ],
    events: [
      { id: "c1", title: "Team stand-up", day: "Monday", start: 570, mins: 30, who: ["me", "Rosa", "Sam"] },
      { id: "c2", title: "Client call: Brightline", day: "Tuesday", start: 660, mins: 60, who: ["me"] },
      { id: "c3", title: "Focus time", day: "Thursday", start: 540, mins: 90, who: ["me"] },
      { id: "c4", title: "Rosa: design review", day: "Thursday", start: 630, mins: 60, who: ["Rosa"] },
      { id: "c5", title: "Lunch", day: "Thursday", start: 720, mins: 60, who: ["me", "Rosa", "Sam"] },
      { id: "c6", title: "Rosa: workshop", day: "Thursday", start: 840, mins: 90, who: ["Rosa"] },
      { id: "c7", title: "Budget review", day: "Friday", start: 600, mins: 60, who: ["me", "Sam"] },
      { id: "c8", title: "Wednesday planning", day: "Wednesday", start: 900, mins: 60, who: ["me", "Rosa"] },
    ],
    docs: [
      {
        id: "d1",
        title: "Q3 planning notes",
        body: "Goal for Q3: launch the new website for Brightline by the end of August.\nBudget is fixed; extra spend needs sign-off from Sam.\nHire one contract designer to help with launch assets.\nWeekly client check-ins move from Tuesday to Thursday.\nRisk: the logo refresh might slip if feedback is late.\nNext step: Rosa drafts the launch timeline by Friday.",
      },
      { id: "d2", title: "Brand voice guide", body: "Friendly, clear and short. Avoid jargon. Say what happens next." },
    ],
    drafts: [],
    flash: [],
  };
}

function freeSlots(w: World, day: Day, mins: number, who: string[]) {
  const people = ["me", ...who.filter((p) => p.toLowerCase() !== "me")].map((p) => p.toLowerCase());
  const busy = w.events.filter((e) => e.day === day && e.who.some((p) => people.includes(p.toLowerCase())));
  const out: string[] = [];
  for (let t = 540; t + mins <= 1020; t += 30) if (!busy.some((e) => t < e.start + e.mins && e.start < t + mins)) out.push(hhmm(t));
  return out;
}

export function missionDone(id: MissionId, w: World): boolean {
  switch (id) {
    case "triage-inbox":
      return w.emails.every((e) => (e.kind === "newsletter" ? e.archived : !e.archived)) && w.emails.filter((e) => e.kind === "client").every((e) => e.flagged);
    case "schedule-meeting":
      return w.events.some((e) => e.fresh && e.day === "Thursday" && e.mins === 30 && e.who.some((p) => /rosa/i.test(p)) && freeSlotsExcept(w, e));
    case "summarize-doc":
      return w.docs.some((d) => d.fresh && d.body.split("\n").filter((l) => l.trim().length > 8).length >= 3);
    case "reply-client":
      return w.drafts.some((d) => /dana/i.test(d.to) && /friday/i.test(d.body));
    default:
      return false;
  }
}
function freeSlotsExcept(w: World, ev: Ev) {
  const people = ev.who.map((x) => x.toLowerCase());
  return !w.events.some((e) => e !== ev && e.day === ev.day && e.who.some((p) => people.includes(p.toLowerCase())) && ev.start < e.start + e.mins && e.start < ev.start + ev.mins);
}

export function OfficeSim({ mission, onDone, compact }: { mission?: MissionId; onDone?: () => void; compact?: boolean }) {
  const { world, mutate, reset } = useWorld(initWorld);
  const w = world.current;
  const [tab, setTab] = useState<"Inbox" | "Calendar" | "Docs" | "Drafts">(mission === "schedule-meeting" ? "Calendar" : mission === "summarize-doc" ? "Docs" : mission === "reply-client" ? "Drafts" : "Inbox");
  const [openDoc, setOpenDoc] = useState<string | null>(null);

  const flash = (ids: string[]) => mutate((x) => void (x.flash = ids));

  const tools = (): ToolSpec[] => [
    { name: "list_emails", description: "List emails in the inbox (not archived).", parameters: params({}), run: () => world.current.emails.filter((e) => !e.archived).map(({ id, from, org, subject, flagged }) => ({ id, from, org, subject, flagged })) },
    { name: "read_email", description: "Read one email by id.", parameters: params({ id: { type: "string" } }), run: ({ id }) => world.current.emails.find((e) => e.id === id) ?? { error: "No such email" } },
    {
      name: "archive_emails", description: "Archive emails by id.", parameters: params({ ids: { type: "array", items: { type: "string" } } }),
      run: ({ ids }) => { const l = (ids as string[]) ?? []; mutate((x) => x.emails.forEach((e) => l.includes(e.id) && (e.archived = true))); setTab("Inbox"); return { archived: l.length }; },
    },
    {
      name: "flag_emails", description: "Flag emails by id so a person handles them today.", parameters: params({ ids: { type: "array", items: { type: "string" } } }),
      run: ({ ids }) => { const l = (ids as string[]) ?? []; mutate((x) => x.emails.forEach((e) => l.includes(e.id) && (e.flagged = true))); flash(l); setTab("Inbox"); return { flagged: l.length }; },
    },
    { name: "list_events", description: "List calendar events, optionally for one weekday.", parameters: params({ day: { type: "string", enum: [...DAYS] } }, []), run: ({ day }) => world.current.events.filter((e) => !day || e.day === asDay(day)).map((e) => ({ title: e.title, day: e.day, start: hhmm(e.start), minutes: e.mins, people: e.who })) },
    {
      name: "find_free_slots", description: "Find start times on a weekday when me and the given people are all free.", parameters: params({ day: { type: "string", enum: [...DAYS] }, minutes: { type: "number" }, people: { type: "array", items: { type: "string" } } }),
      run: ({ day, minutes, people }) => { const d = asDay(day); if (!d) return { error: "Unknown day" }; setTab("Calendar"); return { day: d, free_starts: freeSlots(world.current, d, Number(minutes) || 30, (people as string[]) ?? []) }; },
    },
    {
      name: "create_event", description: "Book a calendar event. start is HH:MM in 24h time.", parameters: params({ title: { type: "string" }, day: { type: "string", enum: [...DAYS] }, start: { type: "string" }, minutes: { type: "number" }, people: { type: "array", items: { type: "string" } } }),
      run: ({ title, day, start, minutes, people }) => {
        const d = asDay(day), s = toMin(String(start));
        if (!d || Number.isNaN(s)) return { error: "Need a weekday and a start like 14:30" };
        const ev: Ev = { id: `n${Date.now()}`, title: String(title || "Meeting"), day: d, start: s, mins: Number(minutes) || 30, who: ["me", ...(((people as string[]) ?? []).filter((p) => !/^me$/i.test(p)))], fresh: true };
        mutate((x) => x.events.push(ev)); setTab("Calendar");
        return { booked: { ...ev, start: hhmm(s) } };
      },
    },
    { name: "list_docs", description: "List documents.", parameters: params({}), run: () => world.current.docs.map(({ id, title }) => ({ id, title })) },
    { name: "read_doc", description: "Read a document by id.", parameters: params({ id: { type: "string" } }), run: ({ id }) => world.current.docs.find((d) => d.id === id) ?? { error: "No such doc" } },
    {
      name: "create_doc", description: "Create a new document.", parameters: params({ title: { type: "string" }, body: { type: "string" } }),
      run: ({ title, body }) => { const d: Doc = { id: `d${Date.now()}`, title: String(title || "Untitled"), body: String(body || ""), fresh: true }; mutate((x) => x.docs.push(d)); setTab("Docs"); setOpenDoc(d.id); return { created: d.id }; },
    },
    {
      name: "draft_email", description: "Save an email draft (it is not sent).", parameters: params({ to: { type: "string" }, subject: { type: "string" }, body: { type: "string" } }),
      run: ({ to, subject, body }) => { mutate((x) => x.drafts.push({ to: String(to), subject: String(subject), body: String(body) })); setTab("Drafts"); return { saved: true, sent: false }; },
    },
  ];

  const demo: DemoPlanner = async (text, call) => {
    const t = text.toLowerCase();
    const said: string[] = [];
    if (/archiv|newsletter|triage|inbox|flag|clean/.test(t)) {
      const list = (await call("list_emails")) as { id: string; org: string }[];
      if (/archiv|newsletter|triage|clean/.test(t)) {
        const ids = list.filter((e) => /newsletter/i.test(e.org)).map((e) => e.id);
        await call("archive_emails", { ids });
        said.push(`archived ${ids.length} newsletters`);
      }
      if (/flag|client|triage|important/.test(t)) {
        const ids = list.filter((e) => /client/i.test(e.org)).map((e) => e.id);
        await call("flag_emails", { ids });
        said.push(`flagged ${ids.length} client emails`);
      }
    }
    if (/meet|schedul|book|slot|sync|free/.test(t)) {
      const day = asDay(DAYS.find((d) => t.includes(d.toLowerCase())) ?? "Thursday")!;
      const mins = Number(/(\d+)\s*(min|minute)/.exec(t)?.[1]) || (/hour/.test(t) ? 60 : 30);
      const people = ["Rosa", "Sam", "Imani"].filter((p) => t.includes(p.toLowerCase()));
      const r = (await call("find_free_slots", { day, minutes: mins, people })) as { free_starts: string[] };
      if (!r.free_starts?.length) said.push(`there's no free ${mins}-minute slot on ${day}`);
      else if (/book|schedul|set up|put/.test(t) || /find/.test(t)) {
        await call("create_event", { title: people.length ? `Sync with ${people.join(" and ")}` : "Meeting", day, start: r.free_starts[0], minutes: mins, people });
        said.push(`booked ${mins} minutes on ${day} at ${r.free_starts[0]}${people.length ? ` with ${people.join(" and ")}` : ""}`);
      }
    }
    if (/summar|bullet|tl;?dr/.test(t)) {
      const docs = (await call("list_docs")) as { id: string; title: string }[];
      const pick = docs.find((d) => /q3|plan/i.test(d.title) && /q3|plan/.test(t)) ?? docs[0];
      const doc = (await call("read_doc", { id: pick.id })) as Doc;
      const n = Number(/(\d)\s*bullet/.exec(t)?.[1]) || 3;
      const lines = doc.body.split("\n").slice(0, n).map((l) => `• ${l.replace(/\.$/, "")}`);
      await call("create_doc", { title: `${doc.title}: summary`, body: lines.join("\n") });
      said.push(`saved a ${n}-bullet summary of “${doc.title}” as a new doc`);
    }
    if (/repl|draft|respond|write (back|to)/.test(t) && /dana|client|marco|ana\b/.test(t)) {
      const name = ["Imani", "Marco", "Ana"].find((n) => t.includes(n.toLowerCase())) ?? "Imani";
      const day = DAYS.find((d) => t.includes(d.toLowerCase())) ?? "Friday";
      const em = w.emails.find((e) => e.from.startsWith(name))!;
      await call("read_email", { id: em.id });
      const ask = /deadline|move|push|delay/.test(t) ? `Would it be possible to move the deadline to ${day}? That extra time lets us finish the launch properly, and we'll keep you updated along the way.` : "Thanks for your message. I'm looking into this now and will get back to you shortly.";
      await call("draft_email", { to: em.from, subject: `Re: ${em.subject}`, body: `Hi ${name},\n\nThanks for checking in. ${ask}\n\nBest regards` });
      said.push(`drafted a reply to ${em.from} (saved in Drafts, not sent)`);
    }
    if (!said.length) return "I can sort the inbox, find meeting times, summarise docs and draft replies. Try being specific: what should I do, with which emails, docs or people?";
    return `Done: I ${said.join(", and ")}. (Demo assistant: add a publik key for a live model.)`;
  };

  const agent = useAgent({
    system: () => `You work for "me" at Acme Co. Today is Monday. Working hours are 9:00 to 17:00, Monday to Friday. Use tools to read the inbox, calendar and docs before acting. Drafts are never sent.`,
    tools,
    demo,
  });

  const done = mission ? missionDone(mission, w) : false;
  useEffect(() => {
    if (done) onDone?.();
  }, [done, onDone]);

  const inbox = w.emails.filter((e) => !e.archived);
  const m = mission ? MISSIONS[mission] : null;

  return (
    <div className="labx">
      {m && <MissionBanner title={m.title} goal={m.goal} done={done} />}
      <div className="lab">
        <div className="appwin" style={{ minHeight: compact ? 420 : 520 }}>
          <div className="bar2">
            <span className="section-title"><span className="mail-av" aria-hidden style={{ width: 22, height: 22, borderRadius: 6, fontSize: 11, background: "#18181b" }}>A</span>Acme Co.</span>
            <div className="tabs" role="tablist" style={{ border: 0 }}>
              {(["Inbox", "Calendar", "Docs", "Drafts"] as const).map((x) => (
                <button key={x} role="tab" aria-selected={tab === x} onClick={() => setTab(x)}>
                  {x}
                  {x === "Inbox" && <span className="count">{inbox.length}</span>}
                  {x === "Drafts" && w.drafts.length > 0 && <span className="count">{w.drafts.length}</span>}
                </button>
              ))}
            </div>
            <button className="btn small ghost" style={{ marginLeft: "auto" }} onClick={() => { reset(); agent.reset(); }}>Reset</button>
          </div>
          <div className="body">
            {tab === "Inbox" && (
              <ul className="list">
                {w.emails.map((e) => (
                  <li key={e.id} className={`${e.archived ? "gone" : ""} ${e.flagged ? "flag" : ""} ${w.flash.includes(e.id) ? "flash" : ""}`}>
                    <span className="mail-av" aria-hidden style={{ background: avatarColor(e.from) }}>{initials(e.from)}</span>
                    <span className="mail-main">
                      <span className="mail-top">
                        <b>{e.from}</b>
                        <span className="pill">{e.org}</span>
                      </span>
                      <span className="mail-subj">{e.subject}</span>
                      <span className="mail-prev">{e.body}</span>
                    </span>
                    {e.flagged && <Flag size={14} className="mail-flag" aria-label="Flagged" fill="currentColor" />}
                    {e.archived && <span className="pill"><Archive size={11} aria-hidden style={{ verticalAlign: -1 }} /> Archived</span>}
                  </li>
                ))}
              </ul>
            )}
            {tab === "Calendar" && (
              <div className="scroll-x">
                <div className="cal" style={{ minWidth: 520 }}>
                  <div className="h" />
                  {DAYS.map((d) => <div key={d} className="h">{d.slice(0, 3)}</div>)}
                  {Array.from({ length: 16 }, (_, r) => 540 + r * 30).map((t) => (
                    <Row key={t} t={t} events={w.events} />
                  ))}
                </div>
                <div className="cal-legend">
                  <span><i style={{ background: "#0e7f96" }} /> Your events</span>
                  <span><i style={{ background: "#e8890c" }} /> Rosa&apos;s</span>
                  <span><i style={{ background: "var(--lx-ok)" }} /> Booked by the assistant</span>
                </div>
              </div>
            )}
            {tab === "Docs" && (
              <ul className="list">
                {w.docs.map((d) => (
                  <li key={d.id} className={d.fresh ? "flash" : ""} style={{ display: "block", cursor: "pointer" }} onClick={() => setOpenDoc(openDoc === d.id ? null : d.id)}>
                    <span className="mail-top"><FileText size={15} aria-hidden style={{ color: "var(--lx-text-3)" }} /><b>{d.title}</b> {d.fresh && <span className="pill on">New</span>}</span>
                    {openDoc === d.id && <pre className="doc-body">{d.body}</pre>}
                  </li>
                ))}
              </ul>
            )}
            {tab === "Drafts" && (
              <ul className="list">
                {!w.drafts.length && (
                  <li className="empty" style={{ border: 0 }}>
                    <span className="ei" aria-hidden><Mail size={16} /></span>
                    No drafts yet. Ask the assistant to draft a reply.
                  </li>
                )}
                {w.drafts.map((d, i) => (
                  <li key={i} className="flash" style={{ display: "block" }}>
                    <span className="mail-top"><b>To {d.to}</b><span className="sub">{d.subject}</span><span className="pill">Draft, not sent</span></span>
                    <pre className="draft-body">{d.body}</pre>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <AgentPanel title="Acme assistant" agent={agent} suggestions={m ? [m.try] : ["Archive all newsletters and flag emails from clients", "Find 30 minutes on Thursday with Rosa and book it", "Summarise the Q3 planning notes into 3 bullets as a new doc"]} />
      </div>
    </div>
  );
}

function Row({ t, events }: { t: number; events: Ev[] }) {
  return (
    <>
      <div className="h" style={{ fontWeight: 400 }}>{t % 60 === 0 ? hhmm(t) : ""}</div>
      {DAYS.map((d) => (
        <div key={d}>
          {events
            .filter((e) => e.day === d && e.start === t)
            .map((e) => (
              <span key={e.id} className={`ev${e.fresh ? " new" : e.who.includes("me") ? "" : " p"}`} style={{ position: "absolute", inset: "1px 2px auto 2px", height: (e.mins / 30) * 30 - 3, zIndex: 1, whiteSpace: "normal" }} title={`${e.title} ${hhmm(e.start)}`}>
                {e.title}
              </span>
            ))}
        </div>
      ))}
    </>
  );
}

const PALETTE = ["#0e7f96", "#3b6e8f", "#2f8f6f", "#c98a1b", "#b8487a", "#7a6a55", "#c2502f", "#4f8a3a"];
function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}
function avatarColor(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

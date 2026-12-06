import Link from "next/link";
import { BANDS, COURSES, SUBJECTS, courseBySlug } from "@/content/catalog";
import { LESSONS, PLAYABLE_COUNT } from "@/content/lessons/index";
import { Sparky } from "@/components/Sparky";
import { ContinuePath, Islands } from "@/components/HomeClient";

const TRY = [
  { course: "talking-to-chatbots", lesson: "add-details", who: "Kids 8–10", what: "Get a better story by adding details" },
  { course: "draw-with-words-2", lesson: "who-where-when", who: "Kids 8–10", what: "Turn words into a picture" },
  { course: "prompting-essentials", lesson: "say-the-task-clearly", who: "Grown-ups", what: "Give a weak prompt a makeover" },
];

const LABS = [
  { href: "/labs/office", name: "Office Sim", what: "A pretend company with an inbox, calendar and docs. Ask an AI assistant to sort email, book meetings and write replies." },
  { href: "/labs/mcp", name: "MCP Lab", what: "Plug tools into an assistant, watch every tool call, and decide what it's allowed to do." },
  { href: "/labs/code", name: "Code Lab", what: "A real web page and a coding agent. Ask for changes, read the diff, accept or reject." },
  { href: "/labs/agent", name: "Agent Builder", what: "Give an agent a goal, pick its tools and rules, and replay how it thinks step by step." },
];

export default function Home() {
  return (
    <main>
      <section className="band hero">
        <div className="wrap feature">
          <div>
            <span className="eyebrow">Free · in your browser · ages 5 to grown-up</span>
            <h1 style={{ marginTop: 10 }}>Learn to use AI, for real.</h1>
            <p className="lead" style={{ marginTop: 14 }}>
              Hands-on lessons on chatbots, image makers, agents, MCP and AI at work. Every lesson has something live to try, and you can start anywhere.
            </p>
            <div className="row" style={{ marginTop: 22 }}>
              <Link href="/start" className="btn go">Find my path</Link>
              <Link href="/learn" className="btn">Browse all courses</Link>
              <Link href="/learn?s=kids" className="btn">For kids</Link>
            </div>
            <div className="row" style={{ marginTop: 26, gap: 30 }}>
              <span className="stat"><b>{COURSES.length}</b><span className="sub">courses</span></span>
              <span className="stat"><b>{PLAYABLE_COUNT}</b><span className="sub">playable lessons</span></span>
              <span className="stat"><b>{SUBJECTS.length}</b><span className="sub">subjects</span></span>
              <span className="stat"><b>4</b><span className="sub">live labs</span></span>
            </div>
          </div>
          <div className="shot">
            <div className="chrome"><i /><i /><i /></div>
            <div style={{ padding: 18, display: "grid", gap: 10 }}>
              <div className="row" style={{ alignItems: "flex-end", flexWrap: "nowrap" }}>
                <Sparky mood="wave" size={72} />
                <div className="bubble">Pick a lesson and try it right now. No sign-up needed.</div>
              </div>
              {TRY.map((t) => {
                const c = courseBySlug(t.course)!;
                const l = LESSONS[t.course]?.find((x) => x.slug === t.lesson);
                if (!l) return null;
                return (
                  <Link key={t.lesson} href={`/play/${t.course}/${t.lesson}`} className="unit" style={{ textDecoration: "none", padding: "12px 14px" }}>
                    <span className="row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
                      <span>
                        <span className="sub">{t.who} · {c.title}</span>
                        <b style={{ display: "block" }}>{t.what}</b>
                      </span>
                      <span className="btn small go">{l.minutes} min</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContinuePath />

      <section className="band">
        <div className="wrap">
          <span className="eyebrow">Subjects</span>
          <h2 style={{ marginTop: 6 }}>Something for everyone</h2>
          <p className="lead" style={{ marginTop: 6 }}>Mostly non-technical, with a full track for people who want to build with AI.</p>
          <div className="grid" style={{ marginTop: 18 }}>
            {SUBJECTS.map((s) => {
              const list = COURSES.filter((c) => c.subject === s.id);
              const ready = list.reduce((n, c) => n + (LESSONS[c.slug]?.length ?? 0), 0);
              return (
                <Link key={s.id} href={`/learn?s=${s.id}`} className="ccard" style={{ ["--c" as string]: s.color }}>
                  <h3>{s.name}</h3>
                  <span className="sub">{s.who}</span>
                  <span className="sub" style={{ marginTop: "auto", color: "var(--blue)", fontWeight: 700 }}>
                    {list.length} courses · {ready} lessons →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band muted-bg">
        <div className="wrap">
          <span className="eyebrow">Labs</span>
          <h2 style={{ marginTop: 6 }}>Practise on safe pretend tools</h2>
          <p className="lead" style={{ marginTop: 6 }}>Agents, MCP and coding assistants, with nothing to install and nothing real to break.</p>
          <div className="grid" style={{ marginTop: 18 }}>
            {LABS.map((l) => (
              <Link key={l.href} href={l.href} className="ccard" style={{ ["--c" as string]: "#1865f2" }}>
                <h3>{l.name}</h3>
                <span className="sub">{l.what}</span>
                <span className="sub" style={{ marginTop: "auto", color: "var(--blue)", fontWeight: 700 }}>Open lab →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band kids">
        <div className="wrap">
          <span className="eyebrow">Kids</span>
          <h2 style={{ marginTop: 6 }}>The kids world map</h2>
          <p className="lead" style={{ marginTop: 6 }}>Every course is an island. Finish a lesson and it lights up. Grown-ups can set limits on the <Link href="/parents">parents page</Link>.</p>
          {BANDS.filter((b) => b.id !== "teens").map((b) => (
            <div key={b.id} style={{ marginTop: 24 }}>
              <h3>
                {b.name} <span className="sub">· {b.ages}</span>
              </h3>
              <p className="sub" style={{ margin: "4px 0 12px" }}>{b.how}</p>
              <Islands band={b.id} />
            </div>
          ))}
        </div>
      </section>

      <section className="band phead">
        <div className="wrap row" style={{ justifyContent: "space-between" }}>
          <div>
            <h2>Teaching a class?</h2>
            <p className="lead" style={{ marginTop: 6 }}>Assign courses, share a join code and see who finished what.</p>
          </div>
          <Link className="btn white" href="/teach">Open the teacher dashboard</Link>
        </div>
      </section>
    </main>
  );
}

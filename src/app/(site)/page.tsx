import Link from "next/link";
import { BANDS, COURSES, courseBySlug } from "@/content/catalog";
import { LESSONS, PLAYABLE_COUNT } from "@/content/lessons/index";
import { Sparky } from "@/components/Sparky";
import { TopoMap } from "@/components/TopoMap";
import { ContinuePath, Islands, RouteList, RouteStops, type Stop } from "@/components/HomeClient";
import { KidsModeButton } from "@/components/KidsModeButton";
import { JsonLd } from "@/components/JsonLd";
import { OG_IMAGE, SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", images: [OG_IMAGE] } };

const count = (slug: string) => LESSONS[slug]?.length ?? 0;

/** The route on the map: the order most people actually pick these skills up. */
const ROUTE: Omit<Stop, "lessons">[] = [
  { slug: "prompting-essentials", label: "Ask well", x: 8, y: 66 },
  { slug: "research-and-fact-checking", label: "Check the answer", x: 24, y: 34 },
  { slug: "thinking-with-ai-not-instead-of-it", label: "Think with it", x: 41, y: 62 },
  { slug: "core-work-skills", label: "Use it at work", x: 58, y: 30 },
  { slug: "vibe-coding-101", label: "Build things", x: 75, y: 64 },
  { slug: "loop-engineering", label: "Engineer agents", x: 91, y: 32 },
];
const STOPS: Stop[] = ROUTE.map((s) => ({ ...s, lessons: count(s.slug) }));

const STARTS = [
  { who: "High school", why: "Homework help that still makes you smarter, and spotting what's fake.", courses: ["ai-for-school-honestly", "deepfakes-scams-and-you", "ai-and-your-future"] },
  { who: "College", why: "Research, writing and studying with AI without outsourcing your brain.", courses: ["learn-anything", "research-and-fact-checking", "writing-with-ai"] },
  { who: "First job", why: "The everyday AI skills teams expect: email, docs, meetings, automations.", courses: ["job-hunting", "monday-at-acme", "automations-without-code"] },
  { who: "Building", why: "From your first app with a coding agent to agents in production.", courses: ["vibe-coding-101", "build-with-the-api", "context-engineering"] },
];

const LABS = [
  { href: "/studio", name: "Game Studio", what: "Make a real game with a coding agent: editor, live preview, console and sliders." },
  { href: "/labs/office", name: "Office Sim", what: "A pretend company inbox, calendar and docs. Get an assistant to do real work." },
  { href: "/labs/mcp", name: "MCP Lab", what: "Plug tools into an assistant and watch every call it makes." },
  { href: "/labs/code", name: "Code Lab", what: "A live web page and a coding agent. Read the diff, then accept or reject." },
  { href: "/labs/agent", name: "Agent Builder", what: "Give an agent a goal, tools and rules, then replay its run step by step." },
];

export default function Home() {
  const first = LESSONS[ROUTE[0].slug]?.[0]?.slug;
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/icon-512.png`, sameAs: [SITE.repo] },
            { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: SITE.name, url: SITE.url, description: SITE.description, publisher: { "@id": `${SITE.url}/#org` } },
          ],
        }}
      />
      {/* ===== Standard home ===== */}
      <div className="std-only">
        <section className="band home-hero">
          <div className="wrap hero-top">
            <div>
              <Link href="/studio" className="announce"><span>New</span>Game Studio with a coding agent<i aria-hidden="true">→</i></Link>
              <h1>Learn to use AI the way people actually use it.</h1>
              <p className="lead">
                Short, hands-on lessons for school, college and your first job: prompting, research, writing, coding and agents. Every lesson has worked examples and something live to try.
              </p>
            </div>
            <div style={{ display: "grid", gap: 18, justifyItems: "start" }}>
              <div className="figures">
                <span><b>{COURSES.length}</b><span>courses</span></span>
                <span><b>{PLAYABLE_COUNT}</b><span>lessons</span></span>
                <span><b>{LABS.length}</b><span>labs</span></span>
              </div>
              <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
                <Link href={first ? `/play/${ROUTE[0].slug}/${first}` : "/learn"} className="btn route">Start at stop 1</Link>
                <Link href="/start" className="btn">Find my path</Link>
              </div>
            </div>
          </div>
        </section>
        <div className="map">
          <TopoMap stops={ROUTE} />
          <RouteStops stops={STOPS} />
          <span className="map-legend"><span><i />Suggested route</span><span>Click a stop to open the course</span></span>
        </div>
        <RouteList stops={STOPS} />

        <ContinuePath />

        <section className="band">
          <div className="wrap">
            <h2>Where are you starting from?</h2>
            <p className="lead" style={{ marginTop: 6, marginBottom: 20 }}>Pick the column that sounds like you. Every course is free to open.</p>
            <div className="starts">
              {STARTS.map((s) => (
                <div key={s.who}>
                  <h3>{s.who}</h3>
                  <p>{s.why}</p>
                  <ul>
                    {s.courses.map((slug) => {
                      const c = courseBySlug(slug);
                      return c ? (
                        <li key={slug}>
                          <Link href={`/learn/${slug}`}>{c.title}<span>{count(slug)} lessons</span></Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 18 }}><Link href="/learn" style={{ fontWeight: 800 }}>All {COURSES.length} courses</Link></p>
          </div>
        </section>

        <section className="band studio-band">
          <div className="wrap studio-band-in">
            <div>
              <span className="eyebrow">Game Studio</span>
              <h2>Make a real game with a coding agent</h2>
              <p className="lead">A code editor, a live preview, a console and a coding agent in your browser. Describe a change, read the diff, play it. The code is real JavaScript you can download and keep.</p>
              <div className="row" style={{ gap: 10, marginTop: 14 }}>
                <Link className="btn go" href="/studio">Open Game Studio</Link>
                <Link className="btn" href="/learn/your-first-real-game">Start the course</Link>
              </div>
            </div>
            <ul className="studio-band-list">
              <li><b>Your First Real Game</b><span>Game loop, controls, collisions, juice, playtesting</span></li>
              <li><b>Build a Platformer with an Agent</b><span>Gravity, levels as data, enemies, cameras</span></li>
              <li><b>Making AI-Powered Games</b><span>Characters that talk, AI level design, AI game masters</span></li>
            </ul>
          </div>
        </section>

        <section className="band" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>AI in your field</h2>
            <p className="lead" style={{ marginTop: 6, marginBottom: 20 }}>How each discipline actually uses AI, from Excel models to lab notebooks to contract review.</p>
            <ul className="fields">
              {COURSES.filter((c) => c.subject === "field").map((c) => (
                <li key={c.slug}>
                  <Link href={`/learn/${c.slug}`}>{c.title.replace(/^AI (in|for) /, "")}<span>{count(c.slug)} lessons</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" style={{ background: "var(--card)" }}>
          <div className="wrap">
            <h2>Practise on tools that can&apos;t break anything</h2>
            <p className="lead" style={{ marginTop: 6, marginBottom: 20 }}>Labs are pretend versions of real setups: an office, an MCP server, a codebase, an agent.</p>
            <div className="labs-row">
              {LABS.map((l) => (
                <Link key={l.href} href={l.href}>
                  <b>{l.name}</b>
                  <span>{l.what}</span>
                  <em>Open lab</em>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap split">
            <div>
              <h2>Teaching a class?</h2>
              <p className="lead" style={{ marginTop: 6 }}>Make a class, share a 6-character code, and see which lessons each student has finished.</p>
              <Link className="btn go" href="/teach" style={{ marginTop: 8 }}>Open the teacher dashboard</Link>
            </div>
            <div>
              <h2>Younger kids at home?</h2>
              <p className="lead" style={{ marginTop: 6 }}>Kids mode turns Sparkpath into a picture-book world for ages 5 to 13, with read-aloud, big buttons and grown-up controls.</p>
              <KidsModeButton />
            </div>
          </div>
        </section>
      </div>

      {/* ===== Kids mode home ===== */}
      <div className="kids-only">
        <section className="band kids-hero">
          <div className="wrap">
            <Sparky mood="wave" size={130} />
            <div>
              <h1>Hi! Let&apos;s learn about AI together.</h1>
              <p className="lead" style={{ marginTop: 10, color: "var(--ink)" }}>Every course is an island. Play a lesson and the island lights up.</p>
              <div className="row" style={{ marginTop: 16 }}>
                <Link className="btn go" href="/play/hello-ai/ai-is-a-helper-tool">Play the first lesson</Link>
                <Link className="btn" href="/parents">For grown-ups</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="band kids">
          <div className="wrap">
            {BANDS.filter((b) => b.id !== "teens").map((b) => (
              <div key={b.id} style={{ marginBottom: 26 }}>
                <h2>{b.name} <span className="sub">{b.ages}</span></h2>
                <p className="sub" style={{ margin: "4px 0 12px" }}>{b.how}</p>
                <Islands band={b.id} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

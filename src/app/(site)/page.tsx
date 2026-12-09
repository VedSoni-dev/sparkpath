import Link from "next/link";
import { BANDS, COURSES, courseBySlug } from "@/content/catalog";
import { LESSONS, PLAYABLE_COUNT } from "@/content/lessons/index";
import { Sparky } from "@/components/Sparky";
import { TopoMap } from "@/components/TopoMap";
import { HeroLesson } from "@/components/HeroLesson";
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
  { who: "Everyday life", why: "Your phone, your home, your messages and posts. For parents, grandparents and first-timers.", courses: ["ai-on-your-phone", "make-content-that-sounds-like-you", "start-a-side-business-with-ai"] },
  { who: "High school", why: "Homework help that still makes you smarter, and spotting what's fake.", courses: ["ai-for-school-honestly", "deepfakes-scams-and-you", "ai-and-your-future"] },
  { who: "College", why: "Research, writing and studying with AI without outsourcing your brain.", courses: ["learn-anything", "research-and-fact-checking", "writing-with-ai"] },
  { who: "First job", why: "The everyday AI skills teams expect: email, docs, meetings, automations.", courses: ["job-hunting", "monday-at-acme", "automations-without-code"] },
  { who: "Building", why: "From your first app with a coding agent to agents in production.", courses: ["vibe-coding-101", "build-with-the-api", "context-engineering"] },
];

const LABS = [
  { href: "/studio", kind: "Make games", name: "Game Studio", what: "Make a real game with a coding agent: editor, live preview, console and sliders." },
  { href: "/labs/office", kind: "At work", name: "Office Sim", what: "A pretend company inbox, calendar and docs. Get an assistant to do real work." },
  { href: "/labs/mcp", kind: "Connectors", name: "MCP Lab", what: "Plug tools into an assistant and watch every call it makes." },
  { href: "/labs/code", kind: "Coding agents", name: "Code Lab", what: "A live web page and a coding agent. Read the diff, then accept or reject." },
  { href: "/labs/agent", kind: "Agents", name: "Agent Builder", what: "Give an agent a goal, tools and rules, then replay its run step by step." },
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
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Link href="/studio" className="announce"><span>New</span>Game Studio with a coding agent<i aria-hidden="true">→</i></Link>
              <h1>Learn to use AI the way people actually use it.</h1>
              <p className="lead">
                Short, hands-on lessons for school, college and your first job. Prompting, research, writing, coding and agents, with a buddy who checks your answers as you go.
              </p>
              <div className="hero-actions">
                <Link href={first ? `/play/${ROUTE[0].slug}/${first}` : "/learn"} className="btn route">Start the first lesson <span className="arr" aria-hidden>→</span></Link>
              </div>
              <div className="hero-roles">
                <span className="sub">Or set up for</span>
                <ul>
                  <li><Link href="/start?role=learner"><b>Me</b><span>Learning at any age</span></Link></li>
                  <li><Link href="/start?role=parent"><b>My kid</b><span>I&apos;m a parent</span></Link></li>
                  <li><Link href="/start?role=teacher"><b>My class</b><span>I&apos;m a teacher</span></Link></li>
                </ul>
              </div>
              <dl className="hero-facts">
                <div><dt>Courses</dt><dd className="num">{COURSES.length}</dd></div>
                <div><dt>Lessons</dt><dd className="num">{PLAYABLE_COUNT}</dd></div>
                <div><dt>Labs</dt><dd className="num">{LABS.length}</dd></div>
                <div><dt>Price</dt><dd>Free to open</dd></div>
              </dl>
            </div>
            <div className="hero-art">
              <HeroLesson />
            </div>
          </div>
        </section>

        <ContinuePath />

        <section className="band route-band">
          <div className="wrap sec-head">
            <h2>One route from your first prompt to building agents</h2>
            <p className="lead">Six stops, in the order most people pick these skills up. Start anywhere; every stop is a full course.</p>
          </div>
          <div className="map">
            <TopoMap stops={ROUTE} />
            <RouteStops stops={STOPS} />
            <span className="map-legend"><span><i />Suggested route</span><span>Click a stop to open the course</span></span>
          </div>
          <RouteList stops={STOPS} />
        </section>

        <section className="band">
          <div className="wrap">
            <div className="sec-head">
              <h2>Where are you starting from?</h2>
              <p className="lead">Pick the column that sounds like you.</p>
            </div>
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
                          <Link href={`/learn/${slug}`}>{c.title}<span className="num">{count(slug)}</span></Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p className="more"><Link className="link" href="/learn">See all {COURSES.length} courses</Link></p>
          </div>
        </section>

        <section className="band labs-band">
          <div className="wrap">
            <div className="sec-head">
              <h2>Practise on tools that can&apos;t break anything</h2>
              <p className="lead">Labs are pretend versions of real setups. Every risky action waits for you to say yes.</p>
            </div>
            <div className="bento">
              <Link href="/studio" className="bento-studio">
                <div>
                  <span className="bento-k">Game Studio</span>
                  <h3>Make a real game with a coding agent</h3>
                  <p>Editor, live preview, console and an agent that reads and edits your files. Describe a change, read the diff, play it.</p>
                  <span className="bento-go">Open Game Studio <span className="arr" aria-hidden>→</span></span>
                </div>
                <pre className="bento-code" aria-hidden="true">
                  <code>
                    <span className="c">{"// agent: added double jump"}</span>{"\n"}
                    <span className="k">if</span>{" (keys.jump && player.jumps < "}<span className="n">2</span>{") {\n"}
                    {"  player.vy = "}<span className="n">-11.5</span>{";\n"}
                    {"  player.jumps++;\n"}
                    {"  sfx."}<span className="f">play</span>{"("}<span className="s">&quot;hop&quot;</span>{");\n}"}
                  </code>
                </pre>
              </Link>
              {LABS.slice(1).map((l) => (
                <Link key={l.href} href={l.href} className="bento-lab">
                  <span className="bento-k">{l.kind}</span>
                  <b>{l.name}</b>
                  <span>{l.what}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="sec-head">
              <h2>AI in your field</h2>
              <p className="lead">How each discipline actually uses AI, from Excel models to lab notebooks to contract review.</p>
            </div>
            <ul className="fields">
              {COURSES.filter((c) => c.subject === "field").map((c) => (
                <li key={c.slug}>
                  <Link href={`/learn/${c.slug}`}>{c.title.replace(/^AI (in|for) /, "")}<span className="num">{count(c.slug)}</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band adults-band">
          <div className="wrap adults">
            <div>
              <h2>Teaching a class?</h2>
              <p className="lead">Make a class, share a 6-character code, and see which lessons each student has finished.</p>
              <Link className="btn go" href="/teach">Open the teacher dashboard</Link>
            </div>
            <div>
              <h2>Younger kids at home?</h2>
              <p className="lead">Kids mode turns Sparkpath into a picture-book world for ages 5 to 13, with read-aloud, big buttons and grown-up controls.</p>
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

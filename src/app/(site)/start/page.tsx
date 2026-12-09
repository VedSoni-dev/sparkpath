"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, GraduationCap, HeartHandshake, Sparkles } from "lucide-react";
import { COURSES, courseBySlug } from "@/content/catalog";
import { PLAYABLE_COUNT, lessonId, lessonsFor } from "@/content/lessons/index";
import { setProfile, useProgress } from "@/lib/progress";
import { setKidsMode } from "@/lib/mode";
import { CourseCard } from "@/components/CourseCard";
import { Sparky } from "@/components/Sparky";
import type { Mood } from "@/lib/types";

type Who = "learner" | "parent" | "teacher";
type Path = { id: string; label: string; note: string; path: string[]; kids?: boolean };

const AGES: Path[] = [
  { id: "Sprout (5–7)", label: "5 to 7", note: "Play with a grown-up nearby", path: ["kind-and-safe", "real-or-pretend", "draw-with-words", "hello-ai"], kids: true },
  { id: "Explorer (8–10)", label: "8 to 10", note: "Chatbots, pictures, stories", path: ["talking-to-chatbots", "draw-with-words-2", "stay-safe-with-ai", "spot-the-fake"], kids: true },
  { id: "Maker (11–13)", label: "11 to 13", note: "Bots, games, comics", path: ["talking-to-chatbots", "draw-with-words-2", "build-a-bot", "make-a-game-with-ai"], kids: true },
  { id: "Teen", label: "14 to 17", note: "School, creating, careers", path: ["ai-101", "prompting-essentials", "research-and-fact-checking", "ai-for-school-honestly"] },
];

const GOALS: Path[] = [
  { id: "Everyday life", label: "Everyday life", note: "Your phone, home, messages and photos", path: ["ai-on-your-phone", "messages-that-land", "run-the-house-with-ai", "photos-cards-and-family-memories"] },
  { id: "Posting and selling", label: "Post and sell", note: "Social posts and a little business", path: ["ai-on-your-phone", "make-content-that-sounds-like-you", "start-a-side-business-with-ai", "privacy-and-safety"] },
  { id: "Fixing and family plans", label: "Fix, plan and play", note: "Repairs, weekends, coaching, hobbies", path: ["ai-on-your-phone", "fix-it-build-it-keep-it-running", "coach-plan-and-play", "make-time-for-your-hobbies"] },
  { id: "Grandparent", label: "For grandparents", note: "Grandkids, your story, doing it yourself", path: ["ai-for-seniors", "independent-living-with-ai", "stay-close-to-the-grandkids", "write-your-life-story"] },
  { id: "New to AI", label: "Start from zero", note: "What AI is and how to use it well", path: ["ai-101", "prompting-essentials", "research-and-fact-checking", "privacy-and-safety"] },
  { id: "College student", label: "Study and research", note: "Papers, writing, learning faster", path: ["prompting-essentials", "learn-anything", "research-and-fact-checking", "writing-with-ai"] },
  { id: "AI at work", label: "Get more done at work", note: "Email, docs, meetings, connectors", path: ["ai-101", "prompting-essentials", "core-work-skills", "connectors-and-mcp-for-non-coders"] },
  { id: "Finance and business", label: "Finance and business", note: "Models, Excel, analysis", path: ["prompting-essentials", "coding-agents-for-excel", "ai-in-finance", "ai-for-data-analysis"] },
  { id: "Science and health", label: "Science and health", note: "Papers, data, lab work", path: ["research-and-fact-checking", "ai-in-scientific-research", "ai-for-data-analysis", "ai-in-healthcare"] },
  { id: "Creator", label: "Make things", note: "Images, writing, video", path: ["prompting-essentials", "draw-with-words-2", "image-generation", "writing-with-ai"] },
  { id: "Builder", label: "Build with AI", note: "Coding agents, IDEs, MCP", path: ["how-chatbots-think", "prompting-essentials", "vibe-coding-101", "working-with-coding-agents"] },
];
const GROWNUP: Path = { id: "Teacher or parent", label: "", note: "", path: ["ai-101", "talking-to-chatbots", "teaching-with-ai", "parents-guide-to-ai"] };

const WHO: { id: Who; label: string; note: string; icon: React.ReactNode }[] = [
  { id: "learner", label: "I'm learning", note: "For myself, at any age", icon: <Sparkles size={22} /> },
  { id: "parent", label: "I'm a parent", note: "Helping my kid use AI well", icon: <HeartHandshake size={22} /> },
  { id: "teacher", label: "I'm a teacher", note: "Teaching a class about AI", icon: <GraduationCap size={22} /> },
];

type Screen = "who" | "age" | "goal" | "done";


/** The "did you know" line beside each screen. All true of Sparkpath as built. */
const FACT: Record<Screen, { mood: Mood; text: string }> = {
  who: { mood: "wave", text: `Sparkpath has ${COURSES.length} courses and ${PLAYABLE_COUNT} lessons you can play right now, free to open.` },
  age: { mood: "think", text: "Under 13? We switch on kids mode: bigger buttons, a read-aloud buddy, and settings a grown-up controls." },
  goal: { mood: "happy", text: "Many lessons have you make a small piece with AI. It goes in your project folder, ready for the course's final project." },
  done: { mood: "cheer", text: "You can change your path any time from this page, and still open any course you like." },
};

function Choice({ label, note, icon, onClick }: { label: string; note: string; icon?: React.ReactNode; onClick: () => void }) {
  return (
    <button className="choice" onClick={onClick}>
      {icon && <span className="choice-ico" aria-hidden>{icon}</span>}
      <span className="choice-txt">
        <b>{label}</b>
        <span>{note}</span>
      </span>
      <ChevronRight size={18} className="choice-go" aria-hidden />
    </button>
  );
}

/** `role` comes from a role card on the home page and skips the first question. */
function Onboarding({ role }: { role: Who | null }) {
  const p = useProgress();
  const still = useReducedMotion();
  const [who, setWho] = useState<Who | null>(role);
  const [screen, setScreen] = useState<Screen>(role === "learner" ? "age" : role ? "done" : "who");
  const [chosen, setChosen] = useState<Path | null>(role && role !== "learner" ? GROWNUP : null);

  function choose(w: Who) {
    setWho(w);
    if (w === "learner") setScreen("age");
    else finish(GROWNUP);
  }
  function finish(path: Path) {
    setChosen(path);
    setProfile({ role: path.id, path: path.path });
    // Only a learner's own age answer changes the mode; a grown-up setting up on a kid's device leaves it alone.
    if (AGES.includes(path) || GOALS.includes(path)) setKidsMode(!!path.kids);
    setScreen("done");
  }
  useEffect(() => {
    if (role && role !== "learner") setProfile({ role: GROWNUP.id, path: GROWNUP.path });
  }, [role]);

  function back() {
    if (screen === "goal") setScreen("age");
    else if (screen === "done" && who === "learner") setScreen(chosen && GOALS.includes(chosen) ? "goal" : "age");
    else setScreen("who");
  }

  const steps: Screen[] = who === "learner" ? (chosen && GOALS.includes(chosen) || screen === "goal" ? ["who", "age", "goal", "done"] : ["who", "age", "done"]) : ["who", "done"];
  const at = Math.max(0, steps.indexOf(screen));
  const fact = FACT[screen];
  const first = chosen?.path
    .map((s) => courseBySlug(s))
    .flatMap((c) => (c ? lessonsFor(c.slug).map((l) => ({ c, l })) : []))
    .find(({ c, l }) => !p.done[lessonId(c.slug, l.slug)]);

  const head: Record<Screen, { t: string; s: string }> = {
    who: { t: "Who's learning today?", s: "Pick one so we can start you in the right place. You can change it later." },
    age: { t: "How old are you?", s: "This picks your lessons and whether kids mode is on." },
    goal: { t: "What do you want AI for?", s: "Pick the closest one. Every course stays open to you." },
    done: {
      t: who !== "learner" ? "Here's where to start" : chosen?.kids ? "Your path is ready!" : "Your path is ready",
      s:
        who === "parent"
          ? "Four short courses to learn it yourself first, plus settings for your kid's account."
          : who === "teacher"
            ? "Four courses to try before you teach, plus a class you can set up in a minute."
            : "Four courses picked for you, in order. Start the first lesson whenever you're ready.",
    },
  };

  return (
    <main className="onb">
      <aside className="onb-side" aria-hidden>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            className="onb-fact"
            initial={still ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sparky mood={fact.mood} size={150} />
            <b>Did you know?</b>
            <p>{fact.text}</p>
          </motion.div>
        </AnimatePresence>
      </aside>

      <section className="onb-main">
        <div className="onb-top">
          {screen !== "who" ? (
            <button className="link onb-back" onClick={back}>
              <ChevronLeft size={16} aria-hidden /> {screen === "done" ? "Change my answers" : "Back"}
            </button>
          ) : <span />}
          <ol className="onb-dots" aria-label={`Step ${at + 1} of ${steps.length}`}>
            {steps.map((s, i) => <li key={s} className={i < at ? "past" : i === at ? "now" : ""} />)}
          </ol>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            initial={still ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={still ? { opacity: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
          >
            <h1>{head[screen].t}</h1>
            <p className="lead">{head[screen].s}</p>

            {screen === "who" && (
              <div className="choices">
                {WHO.map((w) => <Choice key={w.id} label={w.label} note={w.note} icon={w.icon} onClick={() => choose(w.id)} />)}
              </div>
            )}

            {screen === "age" && (
              <div className="choices">
                {AGES.map((a) => <Choice key={a.id} label={a.label} note={a.note} onClick={() => finish(a)} />)}
                <Choice label="18 or older" note="College, work, or just curious" onClick={() => setScreen("goal")} />
              </div>
            )}

            {screen === "goal" && (
              <div className="choices two">
                {GOALS.map((g) => <Choice key={g.id} label={g.label} note={g.note} onClick={() => finish(g)} />)}
              </div>
            )}

            {screen === "done" && chosen && (
              <div className="onb-done">
                {first && (
                  <div className="up-next">
                    <span className="eyebrow">Up next for you</span>
                    <h2>{first.l.title}</h2>
                    <p className="sub">{first.c.title} · about {first.l.minutes} minutes</p>
                    <Link className="btn route" href={`/play/${first.c.slug}/${first.l.slug}`}>
                      Start the first lesson <span className="arr" aria-hidden>→</span>
                    </Link>
                  </div>
                )}
                {chosen.kids && <p className="info">Kids mode is on for this device. A grown-up can change it, and set limits, on the <Link className="link" href="/parents">Parents page</Link>.</p>}
                {who === "parent" && (
                  <p className="info">
                    Setting up for your kid? The <Link className="link" href="/parents">Parents page</Link> lets you turn off live chat and pictures, and set a daily time limit.
                  </p>
                )}
                {who === "teacher" && (
                  <p className="info">
                    Ready to teach? <Link className="link" href="/teach">Make a class</Link> to assign lessons and see your students&apos; progress.
                  </p>
                )}
                <h3 className="onb-path-h">Your path</h3>
                <div className="grid">
                  {chosen.path.map((s) => {
                    const c = courseBySlug(s);
                    return c ? <CourseCard key={s} course={c} /> : null;
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}

function FromQuery() {
  const q = useSearchParams().get("role");
  const role = WHO.find((w) => w.id === q)?.id ?? null;
  return <Onboarding key={role ?? "none"} role={role} />;
}

export default function StartPage() {
  return (
    <Suspense fallback={<main className="onb" />}>
      <FromQuery />
    </Suspense>
  );
}

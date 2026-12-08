"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Flame, X } from "lucide-react";
import type { Lesson, Mood } from "@/lib/types";
import { BuddyDock, BuddyMood, buddyLine, reaction } from "./Buddy";
import { completeLesson } from "@/lib/progress";
import { parentStore, usageStore } from "@/lib/store";
import { Confetti } from "./Confetti";
import { Sparky } from "./Sparky";
import { MazeStep, MissionStep } from "./steps2";
import { GraphStep, TraceStep } from "./steps3";
import { BriefStep, ExampleStep, GoalsStep, RecapStep } from "./steps4";
import { MakeStep } from "./MakeStep";
import { Toolbox } from "./Toolbox";
import { BuildStep } from "./BuildStep";
import { ProjectStep } from "./ProjectStep";
import { CardStep, ChatStep, CompareStep, MakeoverStep, PictureStep, QuizStep, SortStep, TokensStep, type Report } from "./steps";

type Status = { state: "good" | "bad" | "pending"; feedback?: string };

/** Steps that just teach: no green "correct" footer. */
const QUIET = new Set<string>(["card", "tokens", "goals", "example", "recap", "brief"]);

export function LessonPlayer({
  lesson,
  id,
  courseTitle,
  courseHref,
  nextHref,
  kids,
}: {
  lesson: Lesson;
  id: string;
  courseTitle: string;
  courseHref: string;
  nextHref: string | null;
  kids: boolean;
}) {
  const [i, setI] = useState(0);
  const [rawStatus, setStatus] = useState<Status>({ state: "pending" });
  const [firstTime, setFirstTime] = useState(true);
  const [tools, setTools] = useState(false);
  const made = lesson.steps.some((s) => s.type === "make");
  const saved = useRef(false);
  const step = lesson.steps[i];
  const last = i === lesson.steps.length - 1;

  // Combo streak: answers right on the first try in a row. A miss resets it.
  const [streak, setStreak] = useState(0);
  const missed = useRef(false);
  const [coachMood, setCoachMood] = useState<Mood>("happy");
  const [react, setReact] = useState<{ at: number; good: boolean; text: string } | null>(null);
  const lastState = useRef<Status["state"]>("pending");
  const streakRef = useRef(0);
  const gradedAt = (n: number) => !QUIET.has(lesson.steps[n].type) && lesson.steps[n].type !== "celebrate";
  const stepRef = useRef({ i: 0, graded: gradedAt(0) });
  const report: Report = useCallback((state, feedback) => {
    setStatus({ state, feedback });
    const was = lastState.current;
    lastState.current = state;
    const { i: at, graded } = stepRef.current;
    if (!graded || was === state) return;
    if (state === "bad") {
      missed.current = true;
      streakRef.current = 0;
      setStreak(0);
      setReact({ at, good: false, text: reaction(false, 0, Date.now()) });
    } else if (state === "good") {
      const n = missed.current ? 0 : streakRef.current + 1;
      streakRef.current = n;
      setStreak(n);
      setReact({ at, good: true, text: reaction(true, n, Date.now()) });
    }
  }, []);
  const ps = parentStore.use();
  const usage = usageStore.use();
  const [breakOk, setBreakOk] = useState(false);
  const blocked = kids && ((step.type === "chat" && !ps.liveChat) || (step.type === "picture" && !ps.pictures));
  useEffect(() => {
    if (!kids) return;
    const t = setInterval(() => {
      const d = new Date().toISOString().slice(0, 10);
      usageStore.set((u) => (u.day === d ? { day: d, minutes: u.minutes + 1 } : { day: d, minutes: 1 }));
    }, 60_000);
    return () => clearInterval(t);
  }, [kids]);
  const status: Status = blocked ? { state: "good", feedback: "A grown-up turned this activity off. You can keep going!" } : rawStatus;
  const overTime = kids && ps.minutes > 0 && usage.day === new Date().toISOString().slice(0, 10) && usage.minutes >= ps.minutes && !breakOk;

  const live = react && react.at === i ? react : null;
  const buddyMood: Mood = step.type === "celebrate" ? "cheer" : live ? (live.good ? "cheer" : "oops") : coachMood;
  const line = live ? live.text : buddyLine(step, kids);

  useEffect(() => {
    if (step.type === "celebrate" && !saved.current) {
      saved.current = true;
      setFirstTime(completeLesson(id, step.xp, step.badge));
    }
  }, [step, id]);

  const next = () => {
    setStatus({ state: "pending" });
    lastState.current = "pending";
    missed.current = false;
    setCoachMood("happy");
    const n = Math.min(i + 1, lesson.steps.length - 1);
    stepRef.current = { i: n, graded: gradedAt(n) };
    setI(n);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "Enter" && status.state === "good" && !last && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "BUTTON") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const pct = Math.round((i / (lesson.steps.length - 1)) * 100);
  const props = { kids, report };

  return (
    <>
      <div className="lesson-top">
        <Link href={courseHref} className="btn small ghost" aria-label={`Close lesson, back to ${courseTitle}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
        </Link>
        <span className="title">{lesson.title}</span>
        <div className="bar lesson-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Lesson progress">
          <motion.i initial={false} animate={{ width: `${Math.max(pct, 4)}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
        </div>
        <AnimatePresence>
          {streak >= 2 && (
            <motion.span
              key="streak"
              className="streak-chip"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              title={`${streak} right in a row`}
            >
              <Flame size={16} fill="currentColor" /> {streak}
            </motion.span>
          )}
        </AnimatePresence>
        <span className="sub step-count">
          {i + 1} / {lesson.steps.length}
        </span>
        {lesson.toolbox && (
          <button className="btn small ghost toolbox-btn" onClick={() => setTools(true)} aria-haspopup="dialog">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M2 3.5h4.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 0-1.5-1.5H2zM14 3.5H9.5A1.5 1.5 0 0 0 8 5v8a1.5 1.5 0 0 1 1.5-1.5H14z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <span>{kids ? "Help book" : "Toolbox"}</span>
          </button>
        )}
      </div>
      {lesson.toolbox && <Toolbox box={lesson.toolbox} kids={kids} open={tools} onClose={() => setTools(false)} />}

      <BuddyMood.Provider value={setCoachMood}>
      <div className={`lesson-grid${step.type === "mission" || step.type === "graph" || step.type === "build" || step.type === "project" ? " wide" : ""}`}>
      <BuddyDock mood={buddyMood} line={line} kids={kids} />
      <main id="main" className="stage">
        <p className="sub crumbs-lesson">
          {courseTitle} · {lesson.title}
        </p>
        {overTime && (
          <div className="note" style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <Sparky mood="happy" size={56} />
            <span style={{ flex: 1 }}><b>Time for a break!</b> You&apos;ve learned for {usage.minutes} minutes today. Stretch, get a drink, and come back later.</span>
            <button className="btn small" onClick={() => setBreakOk(true)}>A grown-up says keep going</button>
          </div>
        )}
        {blocked ? (
          <div className="info">This activity is turned off in the parent settings.</div>
        ) : (
        <div key={i} className="step-in">
          {step.type === "card" && <CardStep step={step} {...props} />}
          {step.type === "quiz" && <QuizStep step={step} {...props} />}
          {step.type === "chat" && <ChatStep step={step} {...props} />}
          {step.type === "compare" && <CompareStep step={step} {...props} />}
          {step.type === "makeover" && <MakeoverStep step={step} {...props} />}
          {step.type === "picture" && <PictureStep step={step} {...props} />}
          {step.type === "sort" && <SortStep step={step} {...props} />}
          {step.type === "tokens" && <TokensStep step={step} {...props} />}
          {step.type === "mission" && <MissionStep step={step} {...props} />}
          {step.type === "maze" && <MazeStep step={step} {...props} />}
          {step.type === "trace" && <TraceStep step={step} {...props} />}
          {step.type === "graph" && <GraphStep step={step} {...props} />}
          {step.type === "build" && <BuildStep step={step} {...props} />}
          {step.type === "project" && <ProjectStep step={step} {...props} />}
          {step.type === "brief" && <BriefStep step={step} {...props} />}
          {step.type === "make" && <MakeStep step={step} {...props} />}
          {step.type === "goals" && <GoalsStep step={step} {...props} />}
          {step.type === "example" && <ExampleStep step={step} {...props} />}
          {step.type === "recap" && <RecapStep step={step} {...props} />}
          {step.type === "celebrate" && (
            <div className="celebrate">
              <Confetti />
              <h1>Lesson complete!</h1>
              <div className="badge">{step.badge}</div>
              <div className="xpgain">+{firstTime ? step.xp : Math.round(step.xp / 4)} XP</div>
              <p className="lead">{step.line}</p>
              {made && <p className="sub">{kids ? "Your piece is saved in your project folder." : "Your piece is in this course's project folder, ready for the final project."}</p>}
            </div>
          )}
        </div>
        )}
      </main>
      </div>
      </BuddyMood.Provider>

      <div className={`footer-bar ${status.state === "good" && !QUIET.has(step.type) ? "good" : status.state === "bad" ? "bad" : ""}`}>
        <div className="feedback" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {(step.type === "tokens" || !QUIET.has(step.type)) && step.type !== "celebrate" && status.feedback && (
              <motion.div
                key={`${i}-${status.state}-${status.feedback}`}
                className="fb-in"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
              >
                {status.state !== "pending" && !QUIET.has(step.type) && (
                  <span className="fb-ico" aria-hidden>
                    {status.state === "good" ? <Check size={22} strokeWidth={3.2} /> : <X size={22} strokeWidth={3.2} />}
                  </span>
                )}
                <span>
                  {status.state !== "pending" && !QUIET.has(step.type) && !/^(not quite|nice|correct|yes)\b/i.test(status.feedback) && (
                    <b className="fb-title">{status.state === "good" ? (live?.text ?? "Nice!") : "Not quite"}</b>
                  )}
                  <span className="fb-text">{status.feedback}</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {last ? (
          <div className="row">
            <Link href={courseHref} className="btn btn3d">
              Back to course
            </Link>
            {nextHref && (
              <Link href={nextHref} className="btn btn3d go">
                Next lesson
              </Link>
            )}
          </div>
        ) : (
          <button className={`btn btn3d ${status.state === "good" ? "ok" : "go"}`} disabled={status.state !== "good"} onClick={next}>
            Continue
          </button>
        )}
      </div>
    </>
  );
}

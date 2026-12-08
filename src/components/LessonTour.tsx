"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, Flame, Target, X } from "lucide-react";
import { makeStore } from "@/lib/store";
import { Sparky } from "./Sparky";

/** Shown once per device, the first time someone opens a lesson. */
const tourStore = makeStore<{ seen: boolean }>("sparkpath:tour", { seen: false });

type Slide = { art: React.ReactNode; title: string; body: string };

function slides(kids: boolean, toolbox: boolean): Slide[] {
  return [
    {
      art: <Sparky mood="wave" size={92} />,
      title: kids ? "Hi! I'm Sparky." : "Sparky checks as you go",
      body: kids
        ? "I'll cheer you on and help when something is tricky. Try things. Mistakes are how we learn!"
        : "Every activity is checked the moment you answer. Get one wrong and you can try again right away.",
    },
    {
      art: <span className="tour-ico"><Target size={40} strokeWidth={1.8} /></span>,
      title: kids ? "First tries count" : "Level up with first tries",
      body: kids
        ? "Get answers right on your first try to earn a higher level for the lesson."
        : "Each lesson earns a level: Familiar, Proficient or Mastered, based on how many you get right on the first try.",
    },
    ...(toolbox
      ? [{
          art: <span className="tour-ico"><BookOpen size={40} strokeWidth={1.8} /></span>,
          title: kids ? "Stuck? Open the Help book" : "Stuck? Open the Toolbox",
          body: kids
            ? "The Help book at the top has the ideas you need. Peek any time."
            : "The Toolbox at the top holds the reading, worked examples and key words. Open it whenever you need it.",
        }]
      : []),
    {
      art: <span className="tour-ico"><Flame size={40} strokeWidth={1.8} /></span>,
      title: kids ? "Come back tomorrow" : "Keep your streak",
      body: kids
        ? "Play a lesson each day to grow your streak. Your progress waits for you on the home page."
        : "Finish a lesson on back-to-back days to build a streak. Home always shows your next lesson.",
    },
  ];
}

export function LessonTour({ kids, toolbox }: { kids: boolean; toolbox: boolean }) {
  const { seen } = tourStore.use();
  const [ready, setReady] = useState(false);
  const [n, setN] = useState(0);
  const still = useReducedMotion();
  const next = useRef<HTMLButtonElement>(null);
  const list = slides(kids, toolbox);
  const open = ready && !seen;

  const close = () => tourStore.set(() => ({ seen: true }));
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (open) next.current?.focus();
  }, [open, n]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const s = list[n];
  const lastSlide = n === list.length - 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="tour-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="tour"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            initial={still ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="tour-x" onClick={close} aria-label="Close the tour">
              <X size={18} />
            </button>
            <div className="tour-art">{s.art}</div>
            <div className="tour-body">
              <h2 id="tour-title">{s.title}</h2>
              <p>{s.body}</p>
            </div>
            <div className="tour-foot">
              <span className="sub">
                Step {n + 1} of {list.length}
              </span>
              <span className="row" style={{ gap: 8 }}>
                {n > 0 && (
                  <button className="btn small ghost" onClick={() => setN(n - 1)}>
                    Back
                  </button>
                )}
                <button ref={next} className="btn small go" onClick={() => (lastSlide ? close() : setN(n + 1))}>
                  {lastSlide ? (kids ? "Let's go!" : "Start the lesson") : "Next"}
                </button>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

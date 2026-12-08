"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Sparky } from "./Sparky";

/**
 * The home page's one moment: a real-looking lesson playing in an app window.
 * It loops through a question: Sparky asks, an answer is picked, the result shows.
 */
const QUESTIONS = [
  {
    q: "An AI tells you a study found 73% of teens use it for homework. What do you do first?",
    options: ["Quote it in my essay", "Ask for the source and check it", "Ask the AI if it's sure"],
    right: 1,
    cheer: "Yes. Find the study before you trust the number.",
  },
  {
    q: "Which prompt gets a better cover letter?",
    options: ["Write a cover letter", "Write a cover letter for a barista job, friendly, 150 words, mention my 2 years at a bakery", "Make it good"],
    right: 1,
    cheer: "Right. Role, tone, length and real details.",
  },
  {
    q: "A coding agent wants to delete a folder. What should happen?",
    options: ["It just does it", "It asks you first and shows what it will delete", "It deletes, then tells you"],
    right: 1,
    cheer: "Exactly. Risky actions wait for you.",
  },
];

type Phase = "ask" | "pick" | "result";

export function HeroLesson() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ask");
  const item = QUESTIONS[i];

  useEffect(() => {
    if (reduce) return;
    const next: Record<Phase, [Phase, number]> = { ask: ["pick", 2600], pick: ["result", 900], result: ["ask", 2800] };
    const [to, ms] = next[phase];
    const t = window.setTimeout(() => {
      if (to === "ask") setI((n) => (n + 1) % QUESTIONS.length);
      setPhase(to);
    }, ms);
    return () => window.clearTimeout(t);
  }, [phase, reduce]);

  const shown: Phase = reduce ? "result" : phase;
  const progress = ((i * 3 + (shown === "ask" ? 1 : shown === "pick" ? 2 : 3)) / (QUESTIONS.length * 3)) * 100;

  return (
    <div className="hl" aria-hidden="true">
      <div className="hl-chrome">
        <i /><i /><i />
        <span>sparkpath.app/play/check-the-answer</span>
      </div>
      <div className="hl-top">
        <span className="hl-x">×</span>
        <div className="hl-bar"><motion.i animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 100, damping: 20 }} /></div>
        <span className="hl-streak">{i + 1}/3</span>
      </div>
      <div className="hl-body">
        <div className="hl-buddy">
          <Sparky size={64} mood={shown === "result" ? "cheer" : shown === "pick" ? "think" : "happy"} talking={shown === "ask"} />
          <AnimatePresence mode="wait">
            <motion.p
              key={`${i}-${shown === "result" ? "r" : "q"}`}
              className="hl-say"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {shown === "result" ? item.cheer : item.q}
            </motion.p>
          </AnimatePresence>
        </div>
        <ul className="hl-opts">
          {item.options.map((o, k) => {
            const picked = shown !== "ask" && k === item.right;
            const state = picked ? (shown === "result" ? " right" : " sel") : "";
            return (
              <li key={`${i}-${k}`} className={`hl-opt${state}`}>
                <span className="hl-k num">{k + 1}</span>
                {o}
              </li>
            );
          })}
        </ul>
      </div>
      <div className={`hl-foot${shown === "result" ? " good" : ""}`}>
        <span>{shown === "result" ? "Nice work" : "Pick the best answer"}</span>
        <span className="hl-btn">{shown === "result" ? "Continue" : "Check"}</span>
      </div>
    </div>
  );
}

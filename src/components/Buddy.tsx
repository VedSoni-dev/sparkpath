"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Mood, Step } from "@/lib/types";
import { buddyStore } from "@/lib/store";
import { cn } from "@/lib/cn";
import { Sparky } from "./Sparky";

/**
 * The talking buddy: Sparky stands next to every lesson step (like the characters in Duolingo),
 * says a short line for the step, reacts to right and wrong answers, and can read lines aloud.
 * Steps set Sparky's face through <Coach mood>, which reports here via context.
 */
export const BuddyMood = createContext<((m: Mood) => void) | null>(null);
export const useBuddyMood = () => useContext(BuddyMood);

/** What Sparky says when a step opens. Short, so it never repeats the step's own heading. */
export function buddyLine(step: Step, kids: boolean): string {
  switch (step.type) {
    case "goals":
    case "brief":
      return kids ? "Hi! I'm Sparky. Let's make something cool today!" : "Hey, I'm Sparky. Here's what we're making today.";
    case "card":
      return kids ? "Here's a big idea. Read it with me!" : "Quick idea first. Read it, then keep going.";
    case "quiz":
      return kids ? "Pick the best answer. No rush!" : "Pick the best answer. Take your time.";
    case "chat":
      return kids ? "Your turn to chat! Type a message below." : "Your turn. Chat with the bot and hit the goal.";
    case "compare":
      return "Two prompts, two answers. Which one wins?";
    case "makeover":
      return "This prompt needs a makeover. Let's fix it!";
    case "picture":
      return kids ? "Tell me a picture and I'll draw it!" : "Describe a picture. Details make it better.";
    case "sort":
      return "Sort these into the right groups.";
    case "tokens":
      return "Ever wonder how AI reads? Watch this.";
    case "mission":
      return "Mission time. You've got this!";
    case "maze":
      return "Help me reach the goal! Stack the blocks.";
    case "trace":
      return "Let's watch an agent work, one step at a time.";
    case "graph":
      return "Follow the path through the graph.";
    case "build":
      return "Time to build a real game in Game Studio!";
    case "project":
      return "Final project! Make something you're proud of.";
    case "make":
      return kids ? "Now you make one! It goes in your project folder." : "Your turn to make a piece. It saves to your project folder.";
    case "example":
      return "Watch how someone did it.";
    case "recap":
      return kids ? "Look how much you learned!" : "Nice. Here's what to keep.";
    case "celebrate":
      return step.line;
  }
}

const CHEERS = ["Nailed it!", "Yes! That's it.", "Great thinking!", "Perfect!", "Look at you go!"];
const OOPS = ["Not quite. Try again!", "Close! Give it another go.", "Hmm, almost. Read the hint below.", "Oops! You can fix it."];
const POKES = ["Hey, that tickles!", "Stuck? The Help book at the top has hints.", "I believe in you!", "Beep boop. Keep going!"];

export const pick = (list: string[], seed: number) => list[Math.abs(seed) % list.length];
export const reaction = (good: boolean, streak: number, seed: number) =>
  good ? (streak >= 3 ? `${streak} in a row! You're on fire!` : streak === 2 ? "Two in a row. Nice!" : pick(CHEERS, seed)) : pick(OOPS, seed);

function speak(text: string, onStart: () => void, onEnd: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  const v =
    voices.find((x) => /Samantha|Google US English|Aria|Jenny/i.test(x.name)) ?? voices.find((x) => x.lang.startsWith("en"));
  if (v) u.voice = v;
  u.rate = 1.02;
  u.pitch = 1.3;
  u.onstart = onStart;
  u.onend = onEnd;
  u.onerror = onEnd;
  speechSynthesis.speak(u);
  return true;
}

/** Types `text` out a few characters at a time; returns what to show and whether it is still typing. */
function useTypewriter(text: string, run: number) {
  const still = useReducedMotion();
  const [st, setSt] = useState({ key: "", n: 0 });
  const key = `${text}#${run}`;
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 2;
      setSt({ key, n: still ? text.length : i });
      if (still || i >= text.length) clearInterval(t);
    }, 28);
    return () => clearInterval(t);
  }, [key, text.length, still]);
  const n = st.key === key ? st.n : 0;
  return { shown: text.slice(0, n), typing: n < text.length };
}

export function BuddyDock({ mood, line, kids, className }: { mood: Mood; line: string; kids: boolean; className?: string }) {
  const pref = buddyStore.use().voice;
  const voice = pref ?? kids;
  const [run, setRun] = useState(0);
  const [pokeAt, setPoke] = useState<{ line: string; text: string } | null>(null);
  const poke = pokeAt?.line === line ? pokeAt.text : null;
  const [speaking, setSpeaking] = useState(false);
  const said = poke ?? line;
  const { shown, typing } = useTypewriter(said, run);
  const still = useReducedMotion();
  const lastSpoken = useRef("");

  useEffect(() => {
    const key = `${said}#${run}`;
    if (!voice || lastSpoken.current === key) return;
    lastSpoken.current = key;
    speak(said, () => setSpeaking(true), () => setSpeaking(false));
  }, [said, run, voice]);
  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
  }, []);

  const toggleVoice = () => {
    const on = !voice;
    buddyStore.set(() => ({ voice: on }));
    if (!on && "speechSynthesis" in window) {
      speechSynthesis.cancel();
      setSpeaking(false);
    } else setRun((r) => r + 1);
  };

  return (
    <aside className={cn("buddy", kids && "kids", className)} aria-label="Sparky, your lesson buddy">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={said}
          className="buddy-bubble"
          initial={still ? false : { opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
          <p aria-live="polite">
            <span className="sr-only">{said}</span>
            <span aria-hidden>{shown}</span>
            {typing && <span className="buddy-caret" aria-hidden />}
          </p>
          <div className="buddy-tools">
            <button type="button" onClick={toggleVoice} aria-pressed={voice} title={voice ? "Sparky reads aloud. Click to mute." : "Let Sparky read aloud"}>
              {voice ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span className="sr-only">{voice ? "Mute Sparky" : "Let Sparky read aloud"}</span>
            </button>
            <button type="button" onClick={() => setRun((r) => r + 1)} title="Say it again">
              <RotateCcw size={14} />
              <span className="sr-only">Say it again</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
      <motion.button
        type="button"
        className="buddy-bot"
        aria-label="Poke Sparky"
        onClick={() => setPoke({ line, text: pick(POKES, (poke?.length ?? 0) + run + said.length) })}
        whileTap={{ scale: 0.92, rotate: -6 }}
        key={mood}
        initial={still ? false : { y: 0 }}
        animate={still ? undefined : mood === "cheer" ? { y: [0, -18, 0, -10, 0] } : mood === "oops" ? { x: [0, -7, 7, -4, 0] } : { y: [0, -6, 0] }}
        transition={{ duration: mood === "cheer" ? 0.8 : 0.4 }}
      >
        <Sparky mood={poke ? "wave" : mood} talking={typing || speaking} size={kids ? 132 : 112} />
      </motion.button>
    </aside>
  );
}

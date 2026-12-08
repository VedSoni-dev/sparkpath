import type { Lesson, Step } from "./types";
import { ratio, type Progress } from "./progress";

/** Steps that only teach: nothing to get right or wrong. */
export const QUIET = new Set<Step["type"]>(["card", "tokens", "goals", "example", "recap", "brief"]);
export const isChecked = (s: Step) => !QUIET.has(s.type) && s.type !== "celebrate";
export const checkedCount = (l: Lesson) => l.steps.filter(isChecked).length;

/** First-try share needed to reach each level. */
export const PROFICIENT = 0.75;

export type Level = "new" | "started" | "familiar" | "proficient" | "mastered";

export const LEVELS: { id: Level; label: string; points: number }[] = [
  { id: "new", label: "Not started", points: 0 },
  { id: "started", label: "Started", points: 0 },
  { id: "familiar", label: "Familiar", points: 50 },
  { id: "proficient", label: "Proficient", points: 80 },
  { id: "mastered", label: "Mastered", points: 100 },
];
export const levelInfo = (l: Level) => LEVELS.find((x) => x.id === l)!;

export function levelOf(p: Progress, id: string): Level {
  if (!p.done[id]) return p.started?.[id] ? "started" : "new";
  const s = p.scores?.[id];
  if (!s) return "proficient"; // finished before scores were kept
  const r = ratio(s);
  return r >= 1 ? "mastered" : r >= PROFICIENT ? "proficient" : "familiar";
}

/** What it takes to reach the next level, in plain words. `checks` is known once the lesson has been played. */
export function nextBar(level: Level, checks?: number): string {
  if (level === "proficient") return checks ? `Get all ${checks} right on the first try to reach Mastered.` : "Get every check right on the first try to reach Mastered.";
  if (checks) return `Get ${Math.ceil(checks * PROFICIENT)} of ${checks} right on the first try to reach Proficient.`;
  return "Get 3 in 4 checks right on the first try to reach Proficient.";
}

/** Course mastery: the average level points across a course's lessons. */
export function courseMastery(p: Progress, ids: string[]) {
  if (!ids.length) return 0;
  return Math.round(ids.reduce((a, id) => a + levelInfo(levelOf(p, id)).points, 0) / ids.length);
}

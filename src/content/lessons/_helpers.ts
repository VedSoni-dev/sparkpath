/* Shared builders for lesson files. Import these instead of copying them. */
import type { Lesson, MissionId, Mood, NodeKind, Step, TraceKind } from "@/lib/types";

export const card = (title: string, body: string[], mood?: Mood, example?: { label: string; text: string }[]): Step => ({
  type: "card",
  title,
  body,
  ...(mood ? { mood } : {}),
  ...(example ? { example } : {}),
});
let quizCount = 0;
/** Write the right answer at index `answer`; options are rotated so correct answers land in different positions. */
export const quiz = (question: string, options: [string, string, string], answer: number, explain: string): Step => {
  const target = quizCount++ % 3;
  const correct = options[answer];
  const others = options.filter((_, i) => i !== answer);
  const out = [...others.slice(0, target), correct, ...others.slice(target)];
  return { type: "quiz", question, options: out, answer: target, explain };
};
/** Live chat with the AI; `check` is what the grader looks for in the learner's message. */
export const chat = (goal: string, check: string, placeholder: string, hint: string): Step => ({ type: "chat", goal, check, placeholder, hint });
export const makeover = (task: string, weak: string, weakReply: string, check: string, hint: string): Step => ({ type: "makeover", task, weak, weakReply, check, hint });
export const sort = (title: string, bins: string[], items: [string, number][], explain?: string): Step => ({
  type: "sort",
  title,
  bins,
  items: items.map(([text, bin]) => ({ text, bin })),
  ...(explain ? { explain } : {}),
});
export const compare = (title: string, a: [string, string, string], b: [string, string, string], takeaway: string): Step => ({
  type: "compare",
  title,
  a: { label: a[0], prompt: a[1], reply: a[2] },
  b: { label: b[0], prompt: b[1], reply: b[2] },
  takeaway,
});
export const picture = (goal: string, hint: string, mustIncludeAny?: string[], chips = false): Step => ({ type: "picture", goal, chips, hint, ...(mustIncludeAny ? { mustIncludeAny } : {}) });
export const tokens = (title: string, sample: string, body: string): Step => ({ type: "tokens", title, sample, body });
export const mission = (m: MissionId): Step => ({ type: "mission", mission: m });
export const maze = (level: 1 | 2 | 3 | 4 | 5): Step => ({ type: "maze", level });
/** Game Studio build: open `template`, do `goal`. `prompts` are example things to ask the agent; `checklist` the learner ticks off. */
export const build = (title: string, template: Extract<Step, { type: "build" }>["template"], goal: string, prompts: string[], checklist: string[]): Step => ({ type: "build", title, template, goal, prompts, checklist });
export const cel = (badge: string, xp: number, line: string): Step => ({ type: "celebrate", badge, xp, line });

/**
 * Step-through agent run. Events: [kind, text, note?]. kind: user | think | call | result | guard | error | human | final.
 * `ask` pauses BEFORE events[at] with a "what happens next?" question (answer = index of the right option).
 */
export const trace = (
  title: string,
  events: [TraceKind, string, string?][],
  ask?: { at: number; question: string; options: string[]; answer: number; explain: string },
  intro?: string,
): Step => ({
  type: "trace",
  title,
  ...(intro ? { intro } : {}),
  events: events.map(([kind, text, note]) => ({ kind, text, ...(note ? { note } : {}) })),
  ...(ask ? { ask } : {}),
});

/**
 * Agent workflow graph. nodes: [id, label (<=18 chars), kind, col, row] on a grid (col 0-5, row 0-3, one node per cell).
 * edges: [from, to, label?]. runs: walk consecutive edges; `state` has one line per entry in `path`.
 * A path entry "a+b+c" is a parallel step (fan-out): every node in it needs an edge from the previous entry.
 * kind: start | end | llm | tool | router | human | guard | state.
 */
export const graph = (
  title: string,
  nodes: [string, string, NodeKind, number, number][],
  edges: [string, string, string?][],
  runs: { label: string; path: string[]; state?: string[]; result: string }[],
  intro?: string,
): Step => ({
  type: "graph",
  title,
  ...(intro ? { intro } : {}),
  nodes: nodes.map(([id, label, kind, col, row]) => ({ id, label, kind, col, row })),
  edges: edges.map(([from, to, label]) => ({ from, to, ...(label ? { label } : {}) })),
  runs,
});

export const lesson = (slug: string, title: string, unit: number, minutes: number, steps: Step[]): Lesson => ({ slug, title, unit, minutes, steps });

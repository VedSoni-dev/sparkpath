import type { DeepCard, Lesson, LessonExtra, Step } from "@/lib/types";
import { PHASE1 } from "./phase1";
import { KIDS_A } from "./kids-a";
import { EXPLORERS } from "./explorers";
import { MAKERS_TEENS } from "./makers-teens";
import { FLUENCY } from "./fluency";
import { LIFE_MORE } from "./life-more";
import { WORK_BUILD } from "./work-build";
import { FILL_KIDS_SOCIETY } from "./fill-kids-society";
import { FILL_CREATIVE_WORK } from "./fill-creative-work";
import { FILL_LIFE_EDU } from "./fill-life-edu";
import { FILL_BUILD } from "./fill-build";
import { ENG_CONTEXT_MEMORY } from "./eng-context-memory";
import { ENG_LOOPS_GRAPHS } from "./eng-loops-graphs";
import { ENG_TOOLS_SANDBOX_GUARD } from "./eng-tools-sandbox-guard";
import { ENG_MULTI_EVALS_CUA } from "./eng-multi-evals-cua";
import { ENG_PROTOCOLS_PROD } from "./eng-protocols-prod";
import { FIELD_1 } from "./field-1";
import { FIELD_2 } from "./field-2";
import { FIELD_3 } from "./field-3";
import { FIELD_4 } from "./field-4";
import { FIELD_5 } from "./field-5";
import { FIELD_6 } from "./field-6";
import { FIELD_7 } from "./field-7";
import { FIELD_8 } from "./field-8";
import { FIELD_9 } from "./field-9";
import { FIELD_10 } from "./field-10";
import { GAMES_1 } from "./games-1";
import { GAMES_2 } from "./games-2";
import { GAMES_3 } from "./games-3";
import { GAMES_4 } from "./games-4";
import { EVERYDAY_1 } from "./everyday-1";
import { EVERYDAY_2 } from "./everyday-2";
import { EVERYDAY_3 } from "./everyday-3";
import { EVERYDAY_4 } from "./everyday-4";
import { EVERYDAY_5 } from "./everyday-5";
import { EVERYDAY_6 } from "./everyday-6";
import { EVERYDAY_7 } from "./everyday-7";
import { EVERYDAY_8 } from "./everyday-8";
import { EVERYDAY_9 } from "./everyday-9";
import { EVERYDAY_10 } from "./everyday-10";
import { EVERYDAY_11 } from "./everyday-11";
import { EVERYDAY_12 } from "./everyday-12";
import { COURSES } from "@/content/catalog";
import { CAPSTONES, capstoneLesson } from "@/content/capstones";

/** All playable lessons, keyed by course slug, merged from every content file and sorted by unit. */
export const LESSONS: Record<string, Lesson[]> = {};
for (const src of [PHASE1, KIDS_A, EXPLORERS, MAKERS_TEENS, FLUENCY, LIFE_MORE, WORK_BUILD, FILL_KIDS_SOCIETY, FILL_CREATIVE_WORK, FILL_LIFE_EDU, FILL_BUILD, ENG_CONTEXT_MEMORY, ENG_LOOPS_GRAPHS, ENG_TOOLS_SANDBOX_GUARD, ENG_MULTI_EVALS_CUA, ENG_PROTOCOLS_PROD, FIELD_1, FIELD_2, FIELD_3, FIELD_4, FIELD_5, FIELD_6, FIELD_7, FIELD_8, FIELD_9, FIELD_10, GAMES_1, GAMES_2, GAMES_3, GAMES_4, EVERYDAY_1, EVERYDAY_2, EVERYDAY_3, EVERYDAY_4, EVERYDAY_5, EVERYDAY_6, EVERYDAY_7, EVERYDAY_8, EVERYDAY_9, EVERYDAY_10, EVERYDAY_11, EVERYDAY_12]) {
  for (const [course, list] of Object.entries(src)) {
    const merged = [...(LESSONS[course] ?? []), ...list];
    const seen = new Set<string>();
    LESSONS[course] = merged.filter((l) => !seen.has(l.slug) && seen.add(l.slug)).sort((a, b) => a.unit - b.unit);
  }
}

// The capstone is each course's last unit (catalog.ts appends its title).
for (const course of COURSES) {
  const cap = CAPSTONES[course.slug];
  if (cap && LESSONS[course.slug]) LESSONS[course.slug] = [...LESSONS[course.slug].filter((l) => l.slug !== "capstone"), capstoneLesson(cap, course.units.length - 1)];
}

/**
 * Builds a full lesson the way a school lesson runs: goals, teach, two worked examples, the lesson's activities,
 * one more worked example in a new setting, a check for understanding, then a summary.
 */
/** Puts each quiz's right answer at a position picked from its question text, so answers spread evenly and never follow a pattern. */
export function placeAnswer(s: Step): Step {
  if (s.type !== "quiz") return s;
  let h = 0;
  for (const ch of s.question) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const target = h % s.options.length;
  const right = s.options[s.answer];
  const others = s.options.filter((_, i) => i !== s.answer);
  return { ...s, options: [...others.slice(0, target), right, ...others.slice(target)], answer: target };
}

export function withExtra(lesson: Lesson, x: LessonExtra | undefined, deep: DeepCard[] = []): Lesson {
  const out = merge(lesson, x, deep);
  return { ...out, steps: out.steps.map(placeAnswer) };
}

function merge(lesson: Lesson, x: LessonExtra | undefined, deep: DeepCard[]): Lesson {
  const body = lesson.steps.filter((s) => s.type !== "celebrate");
  const end = lesson.steps.filter((s) => s.type === "celebrate");
  const firstCard = body.findIndex((s) => s.type === "card");
  const cut = firstCard >= 0 ? firstCard + 1 : 0;
  if (!x) return { ...lesson, steps: [...body.slice(0, cut), ...deep, ...body.slice(cut), ...lesson.steps.filter((s) => s.type === "celebrate")] };
  const [e1, e2, ...more] = x.examples;
  const steps: Step[] = [
    { type: "goals", hook: x.hook, goals: x.goals },
    ...body.slice(0, cut),
    ...deep,
    ...[e1, e2].filter((e) => !!e),
    ...body.slice(cut),
    ...more,
    ...x.practice,
    { type: "recap", points: x.recap, vocab: x.vocab, tryIt: x.tryIt },
    ...end,
  ];
  return { ...lesson, steps };
}
/** Rough length of the school-style teaching every lesson gets (see withExtra), for course pages that list minutes. */
const EXTRA_MINUTES = 8;
for (const [course, list] of Object.entries(LESSONS)) LESSONS[course] = list.map((l) => ({ ...l, minutes: l.minutes + EXTRA_MINUTES }));

export const lessonsFor = (course: string) => LESSONS[course] ?? [];
export const lessonFor = (course: string, lesson: string) => lessonsFor(course).find((l) => l.slug === lesson);
export const lessonId = (course: string, lesson: string) => `${course}/${lesson}`;
export const PLAYABLE_COUNT = Object.values(LESSONS).reduce((a, l) => a + l.length, 0);

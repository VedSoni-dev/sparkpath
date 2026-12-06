import type { Lesson } from "@/lib/types";
import { PHASE1 } from "./phase1";
import { KIDS_A } from "./kids-a";
import { EXPLORERS } from "./explorers";
import { MAKERS_TEENS } from "./makers-teens";
import { FLUENCY } from "./fluency";
import { LIFE_MORE } from "./life-more";
import { WORK_BUILD } from "./work-build";

/** All playable lessons, keyed by course slug, merged from every content file and sorted by unit. */
export const LESSONS: Record<string, Lesson[]> = {};
for (const src of [PHASE1, KIDS_A, EXPLORERS, MAKERS_TEENS, FLUENCY, LIFE_MORE, WORK_BUILD]) {
  for (const [course, list] of Object.entries(src)) {
    const merged = [...(LESSONS[course] ?? []), ...list];
    const seen = new Set<string>();
    LESSONS[course] = merged.filter((l) => !seen.has(l.slug) && seen.add(l.slug)).sort((a, b) => a.unit - b.unit);
  }
}

export const lessonsFor = (course: string) => LESSONS[course] ?? [];
export const lessonFor = (course: string, lesson: string) => lessonsFor(course).find((l) => l.slug === lesson);
export const lessonId = (course: string, lesson: string) => `${course}/${lesson}`;
export const PLAYABLE_COUNT = Object.values(LESSONS).reduce((a, l) => a + l.length, 0);

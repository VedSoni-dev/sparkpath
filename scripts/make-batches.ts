import { COURSES } from "../src/content/catalog";
import { LESSONS } from "../src/content/lessons/index";

/** Splits courses into nine batches of about equal lesson count, in catalog order, for writing lesson pieces. */
const order = COURSES.filter((c) => (LESSONS[c.slug] ?? []).some((l) => l.slug !== "capstone"));
const total = order.reduce((a, c) => a + LESSONS[c.slug].length - 1, 0);
const map: Record<string, string> = {};
let acc = 0;
for (const c of order) {
  map[c.slug] = `b${Math.min(9, Math.floor((acc / total) * 9) + 1)}`;
  acc += LESSONS[c.slug].length - 1;
}
export const BATCH_OF = (course: string) => map[course] ?? "b9";

/* Writes one JSON brief per batch for the writers of lesson pieces. Run: npx tsx scripts/export-make-inputs.ts <outDir> */
import { mkdirSync, writeFileSync } from "node:fs";
import { LESSONS } from "../src/content/lessons/index";
import { COURSES } from "../src/content/catalog";
import { CAPSTONES } from "../src/content/capstones/index";
import { BATCH_OF } from "./make-batches";

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const batches: Record<string, unknown[]> = {};
for (const c of COURSES) {
  const ls = (LESSONS[c.slug] ?? []).filter((l) => l.slug !== "capstone");
  if (!ls.length) continue;
  const cap = CAPSTONES[c.slug];
  const b = BATCH_OF(c.slug);
  (batches[b] ??= []).push({
    course: c.slug,
    title: c.title,
    subject: c.subject,
    kids: c.subject === "kids",
    band: c.band,
    capstone: cap && { name: cap.name, kind: cap.kind, stages: cap.stages.map((s, i) => `${i}: ${s.title} (${s.goal})`) },
    lessons: ls.map((l) => {
      const card = l.steps.find((s) => s.type === "card");
      return {
        key: `${c.slug}/${l.slug}`,
        title: l.title,
        unit: c.units[l.unit],
        idea: card && card.type === "card" ? `${card.title}: ${card.body.join(" ")}`.slice(0, 600) : undefined,
        activities: l.steps.filter((s) => s.type !== "card" && s.type !== "celebrate").map((s) =>
          s.type === "chat" ? `chat: ${s.goal}` : s.type === "makeover" ? `makeover: ${s.task}` : s.type === "build" ? `build: ${s.goal}` : s.type === "quiz" ? `quiz: ${s.question}` : s.type),
      };
    }),
  });
}
for (const [b, list] of Object.entries(batches)) writeFileSync(`${out}/${b}.json`, JSON.stringify(list, null, 1));
console.log(Object.fromEntries(Object.entries(batches).map(([b, l]) => [b, (l as { lessons: unknown[] }[]).reduce((a, c) => a + c.lessons.length, 0)])));

/* Checks lesson extras. Run: npx tsx scripts/check-extras.ts [src/content/extras/partN.ts ...] (no args: all, plus coverage) */
import { resolve } from "node:path";
import { LESSONS } from "../src/content/lessons/index";
import type { LessonExtra, Step } from "../src/lib/types";

// Capstones are built from src/content/capstones and carry their own goals and recap.
const ids = new Set(Object.entries(LESSONS).flatMap(([c, ls]) => ls.filter((l) => l.slug !== "capstone").map((l) => `${c}/${l.slug}`)));
const words = (s: string) => s.trim().split(/\s+/).length;

function checkStep(w: string, s: Step, errors: string[]) {
  if (s.type === "quiz") {
    if (s.options.length < 3 || s.options.length > 4) errors.push(`${w}: quiz needs 3-4 options`);
    if (s.answer < 0 || s.answer >= s.options.length) errors.push(`${w}: quiz answer out of range`);
    if (!s.question || !s.explain) errors.push(`${w}: quiz needs question and explain`);
    if (new Set(s.options).size !== s.options.length) errors.push(`${w}: duplicate quiz options`);
  } else if (s.type === "sort") {
    if (s.bins.length < 2 || s.bins.length > 3) errors.push(`${w}: sort needs 2-3 bins`);
    if (s.items.length < 4 || s.items.length > 8) errors.push(`${w}: sort needs 4-8 items`);
    if (s.items.some((it) => it.bin < 0 || it.bin >= s.bins.length)) errors.push(`${w}: sort bin out of range`);
  } else if (s.type === "chat") {
    if (!s.goal || !s.check || !s.placeholder || !s.hint) errors.push(`${w}: chat needs goal, check, placeholder and hint`);
  } else if (s.type === "makeover") {
    if (!s.task || !s.weak || !s.weakReply || !s.check || !s.hint) errors.push(`${w}: makeover needs task, weak, weakReply, check and hint`);
  } else if (s.type === "picture") {
    if (!s.goal || !s.hint) errors.push(`${w}: picture needs goal and hint`);
  } else errors.push(`${w}: practice must be quiz, sort, chat, makeover or picture, got ${s.type}`);
}

export function checkExtras(rec: Record<string, LessonExtra>) {
  const errors: string[] = [];
  for (const [id, x] of Object.entries(rec)) {
    const w = id;
    if (!ids.has(id)) errors.push(`${w}: no such lesson`);
    if (!x.hook || words(x.hook) > 30) errors.push(`${w}: hook missing or over 30 words`);
    if (x.goals.length < 2 || x.goals.length > 4) errors.push(`${w}: goals must be 2-4`);
    if (x.examples.length !== 3) errors.push(`${w}: need exactly 3 examples`);
    const ctx = new Set(x.examples.map((e) => e.context.toLowerCase()));
    if (ctx.size !== x.examples.length) errors.push(`${w}: example contexts must differ`);
    x.examples.forEach((e, i) => {
      if (e.type !== "example") errors.push(`${w} ex${i}: type must be "example"`);
      if (!e.title || !e.context || !e.setup || !e.takeaway) errors.push(`${w} ex${i}: missing field`);
      if (e.steps.length < 3 || e.steps.length > 5) errors.push(`${w} ex${i}: needs 3-5 steps`);
      if (e.steps.some((s) => !s.trim())) errors.push(`${w} ex${i}: empty step`);
    });
    if (x.practice.length < 1 || x.practice.length > 3) errors.push(`${w}: practice must be 1-3 steps`);
    x.practice.forEach((s, i) => checkStep(`${w} practice${i}`, s, errors));
    if (x.recap.length < 3 || x.recap.length > 5) errors.push(`${w}: recap must be 3-5 points`);
    if (x.vocab.length < 2 || x.vocab.length > 4) errors.push(`${w}: vocab must be 2-4 terms`);
  }
  return errors;
}

async function main() {
  const files = process.argv.slice(2);
  let errors: string[] = [];
  let all: Record<string, LessonExtra> = {};
  if (files.length) {
    for (const f of files) {
      const mod = (await import(resolve(f))) as Record<string, Record<string, LessonExtra>>;
      for (const rec of Object.values(mod)) all = { ...all, ...rec };
    }
  } else {
    all = (await import("../src/content/extras/index")).EXTRAS;
    const missing = [...ids].filter((id) => !all[id]);
    if (missing.length) errors.push(`${missing.length} lessons have no extras: ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? " …" : ""}`);
  }
  errors = [...errors, ...checkExtras(all)];
  console.log(`${Object.keys(all).length} lessons with extras`);
  if (errors.length) console.log(errors.join("\n"));
  console.log(errors.length ? `${errors.length} problems` : "extras ok");
  process.exit(errors.length ? 1 : 0);
}
void main();

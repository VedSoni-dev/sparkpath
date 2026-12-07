/* Quizzes must not give the answer away by its length. Run: npx tsx scripts/check-quizzes.ts [--files] */
import { readFileSync, readdirSync } from "node:fs";
import { LESSONS, withExtra } from "../src/content/lessons/index";
import { EXTRAS } from "../src/content/extras/index";
import { DEEP } from "../src/content/deep/index";

const RATIO = 1.2; // the right option may be at most 20% longer than the longest wrong one
const SHARE = 0.45; // and the right option may be the longest (or the shortest) in at most 45% of all quizzes

type Q = { id: string; question: string; options: string[]; answer: number };
const quizzes: Q[] = [];
for (const [c, ls] of Object.entries(LESSONS)) for (const l of ls) {
  const id = `${c}/${l.slug}`;
  for (const s of withExtra(l, EXTRAS[id], DEEP[id]).steps) if (s.type === "quiz") quizzes.push({ id, ...s });
}
const len = (s: string) => s.length;
const bad = quizzes.filter((q) => {
  const right = len(q.options[q.answer]);
  const wrong = Math.max(...q.options.filter((_, i) => i !== q.answer).map(len));
  return right > wrong * RATIO;
});
const longest = quizzes.filter((q) => {
  const right = len(q.options[q.answer]);
  return q.options.every((o, i) => i === q.answer || len(o) < right);
}).length;

const shortest = quizzes.filter((q) => {
  const right = len(q.options[q.answer]);
  return q.options.every((o, i) => i === q.answer || len(o) > right);
}).length;
console.log(`right option shortest in ${Math.round((100 * shortest) / quizzes.length)}%`);
console.log(`${quizzes.length} quizzes, ${bad.length} give the answer away by length, right option longest in ${Math.round((100 * longest) / quizzes.length)}%`);

if (process.argv.includes("--files")) {
  const dirs = ["src/content/lessons", "src/content/extras"];
  const files = dirs.flatMap((d) => readdirSync(d).filter((f) => f.endsWith(".ts")).map((f) => `${d}/${f}`));
  const text = Object.fromEntries(files.map((f) => [f, readFileSync(f, "utf8")]));
  const count: Record<string, number> = {};
  for (const q of bad) {
    const key = q.question.slice(0, 50);
    const f = files.find((f) => text[f].includes(key) || text[f].includes(JSON.stringify(key).slice(1, -1))) ?? "?";
    count[f] = (count[f] ?? 0) + 1;
  }
  for (const [f, n] of Object.entries(count).sort((a, b) => b[1] - a[1])) console.log(n, f);
}

if (bad.length || longest / quizzes.length > SHARE || shortest / quizzes.length > SHARE) {
  for (const q of bad.slice(0, 5)) console.log(`  ${q.id}: ${q.question}`);
  process.exit(1);
}
console.log("quizzes ok");

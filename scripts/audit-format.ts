/* How much of each lesson is reading vs doing. Run: npx tsx scripts/audit-format.ts [--studio] */
import { LESSONS, withExtra } from "../src/content/lessons/index";
import { EXTRAS } from "../src/content/extras/index";
import { DEEP } from "../src/content/deep/index";
import { MAKES } from "../src/content/makes/index";
import { studioLesson } from "../src/content/lessons/studio";

const studio = process.argv.includes("--studio");

const READ = new Set(["card", "goals", "example", "recap", "tokens", "brief"]);
let lessons = 0, steps = 0, read = 0;
const types: Record<string, number> = {};
const firstDo: number[] = [];
for (const [c, ls] of Object.entries(LESSONS)) for (const l of ls) {
  if (l.slug === "capstone") continue;
  const id = `${c}/${l.slug}`;
  const full = (studio ? studioLesson(id, l, EXTRAS[id], DEEP[id], MAKES[id]) : withExtra(l, EXTRAS[id], DEEP[id])).steps.filter((s) => s.type !== "celebrate");
  lessons++; steps += full.length;
  full.forEach((s) => { types[s.type] = (types[s.type] ?? 0) + 1; if (READ.has(s.type)) read++; });
  firstDo.push(full.findIndex((s) => !READ.has(s.type)));
}
firstDo.sort((a, b) => a - b);
console.log({ lessons, avgSteps: +(steps / lessons).toFixed(1), readShare: `${Math.round((read / steps) * 100)}%`, medianStepsBeforeFirstActivity: firstDo[Math.floor(firstDo.length / 2)] });
console.log(Object.entries(types).sort((a, b) => b[1] - a[1]));

/* Every lesson has a piece to make, in shape. Run: npx tsx scripts/check-makes.ts [--batch b3] [--partial] */
import { LESSONS } from "../src/content/lessons/index";
import { COURSES } from "../src/content/catalog";
import { CAPSTONES } from "../src/content/capstones/index";
import { MAKES } from "../src/content/makes/index";
import { BATCH_OF } from "./make-batches";

const arg = (k: string) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : undefined);
const batch = arg("--batch");
const partial = process.argv.includes("--partial");
const errs: string[] = [];
const keys = new Set<string>();
let checked = 0;
for (const c of COURSES) {
  if (batch && BATCH_OF(c.slug) !== batch) continue;
  const kids = c.subject === "kids";
  const cap = CAPSTONES[c.slug];
  for (const l of LESSONS[c.slug] ?? []) {
    if (l.slug === "capstone") continue;
    const id = `${c.slug}/${l.slug}`;
    keys.add(id);
    const p = MAKES[id];
    if (!p) { if (!partial) errs.push(`${id}: missing`); continue; }
    checked++;
    const e = (m: string) => errs.push(`${id}: ${m}`);
    if (!p.title || p.title.length > 40) e(`title must be 1-40 chars (${p.title?.length})`);
    if (!p.goal || p.goal.length > 160) e("goal must be 1-160 chars");
    if (!p.why || p.why.length > 260) e("why must be 1-260 chars");
    if (!Array.isArray(p.prompts) || p.prompts.length < 1 || p.prompts.length > 3) e("prompts: 1-3");
    if (p.prompts?.some((x) => x.length > 220)) e("prompt over 220 chars");
    if (!Array.isArray(p.checklist) || p.checklist.length !== 3) e("checklist: exactly 3");
    if (p.checklist?.some((x) => x.length > 140)) e("checklist item over 140 chars");
    if (p.placeholder && p.placeholder.length > 160) e("placeholder over 160 chars");
    if (p.feeds !== undefined && (!cap || cap.kind !== "project" || !Number.isInteger(p.feeds) || p.feeds < 0 || p.feeds >= cap.stages.length)) e(`feeds ${p.feeds} out of range`);
    const text = JSON.stringify(p);
    if (/—/.test(text)) e("em dash");
    if (kids && (p.goal + " " + p.why).split(/\s+/).some((w) => w.replace(/\W/g, "").length > 12)) e("kids: a very long word in goal/why");
  }
}
const stray = Object.keys(MAKES).filter((k) => !keys.has(k) && (!batch || BATCH_OF(k.split("/")[0]) === batch));
if (stray.length) errs.push(`keys that match no lesson: ${stray.slice(0, 10).join(", ")}`);
console.log(`${checked} pieces checked${batch ? ` in ${batch}` : ""}`);
if (errs.length) { console.log(errs.slice(0, 60).join("\n")); console.log(`${errs.length} problems`); process.exit(1); }
console.log("makes ok");

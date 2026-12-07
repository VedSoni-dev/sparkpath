/* Every course ends in a capstone that ships a finished thing. Run: npx tsx scripts/check-capstones.ts [--partial] */
import { COURSES } from "../src/content/catalog";
import { CAPSTONES } from "../src/content/capstones";
import { CAPSTONE_NAMES } from "../src/content/capstones/names";

const partial = process.argv.includes("--partial");
const GAME_COURSES = new Set(["your-first-real-game", "build-a-platformer-with-an-agent", "making-ai-powered-games", "make-a-game-with-ai", "game-studio-jr"]);
const errors: string[] = [];
const slugs = new Set(COURSES.map((c) => c.slug));
const len = (s: string, max: number, w: string) => s.length > max && errors.push(`${w}: longer than ${max} chars (${s.length})`);

for (const slug of Object.keys(CAPSTONES)) if (!slugs.has(slug)) errors.push(`${slug}: not a course slug`);
for (const c of COURSES) {
  const cap = CAPSTONES[c.slug];
  if (!cap) {
    if (!partial) errors.push(`${c.slug}: no capstone`);
    continue;
  }
  const w = c.slug;
  if (!process.argv.includes("--no-names") && CAPSTONE_NAMES[c.slug] !== cap.name) errors.push(`${w}: names.ts out of date (run npx tsx scripts/gen-capstone-names.ts)`);
  if (!/^[a-z]/.test(cap.name)) errors.push(`${w}: name should start lowercase ("a one-page pitch", "your own ...")`);
  len(cap.name, 40, `${w} name`);
  len(cap.badge, 24, `${w} badge`);
  if (/capstone/i.test(cap.name)) errors.push(`${w}: name must not say capstone`);
  if (cap.kind === "game" && !GAME_COURSES.has(c.slug)) errors.push(`${w}: only game courses use kind "game"`);
  if (cap.kind !== "game" && GAME_COURSES.has(c.slug)) errors.push(`${w}: game courses must use kind "game"`);
  if (cap.goals.length !== 3) errors.push(`${w}: needs 3 goals`);
  if (cap.brief.length < 2 || cap.brief.length > 4) errors.push(`${w}: brief needs 2-4 paragraphs`);
  if (cap.recap.length !== 3) errors.push(`${w}: needs 3 recap points`);
  if (cap.rubric.length < 3 || cap.rubric.length > 4) errors.push(`${w}: rubric needs 3-4 items`);
  if (!cap.tryIt.trim() || !cap.hook.trim()) errors.push(`${w}: needs hook and tryIt`);
  const [lo, hi] = cap.kind === "game" ? [5, 8] : [3, 6];
  if (cap.stages.length < lo || cap.stages.length > hi) errors.push(`${w}: ${cap.kind} needs ${lo}-${hi} stages`);
  const titles = new Set<string>();
  cap.stages.forEach((s, i) => {
    const sw = `${w} stage ${i + 1}`;
    len(s.title, 32, `${sw} title`);
    if (titles.has(s.title)) errors.push(`${sw}: duplicate title`);
    titles.add(s.title);
    if (!s.goal.trim() || !s.why.trim()) errors.push(`${sw}: needs goal and why`);
    if (s.prompts.length < 1 || s.prompts.length > 3) errors.push(`${sw}: needs 1-3 prompts`);
    if (s.checklist.length < 2 || s.checklist.length > 4) errors.push(`${sw}: needs 2-4 checklist items`);
    for (const p of s.prompts) if (cap.kind === "game" && /\b(variable|function|const|array|class)\b/i.test(p)) errors.push(`${sw}: game prompts should be plain language, not code words: "${p.slice(0, 50)}"`);
  });
}
const n = Object.keys(CAPSTONES).length;
console.log(`capstones: ${n} of ${COURSES.length} courses${partial ? " (partial)" : ""}`);
if (errors.length) {
  console.log(errors.map((e) => `  ✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log("  ✓ all good");

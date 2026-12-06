/* Checks every lesson against the catalog. Run: npx tsx scripts/validate-content.ts */
import { COURSES } from "../src/content/catalog";
import { LESSONS } from "../src/content/lessons/index";

const MISSIONS = ["triage-inbox", "schedule-meeting", "summarize-doc", "reply-client", "connect-calendar", "cross-tool", "permissions", "change-colors", "add-button", "fix-bug"];
const errors: string[] = [];
let n = 0;

for (const [slug, lessons] of Object.entries(LESSONS)) {
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) {
    errors.push(`unknown course "${slug}"`);
    continue;
  }
  const units = new Set<number>();
  for (const l of lessons) {
    n++;
    const at = `${slug}/${l.slug}`;
    if (!/^[a-z0-9-]+$/.test(l.slug)) errors.push(`${at}: bad slug`);
    if (l.unit < 0 || l.unit >= course.units.length) errors.push(`${at}: unit ${l.unit} out of range (0-${course.units.length - 1})`);
    if (units.has(l.unit)) errors.push(`${at}: two lessons for unit ${l.unit}`);
    units.add(l.unit);
    if (l.steps.length < 3 || l.steps.length > 9) errors.push(`${at}: ${l.steps.length} steps (want 3-9)`);
    if (l.steps[l.steps.length - 1]?.type !== "celebrate") errors.push(`${at}: last step must be celebrate`);
    l.steps.forEach((s, i) => {
      const w = `${at} step ${i}`;
      if (s.type === "quiz" && (s.answer < 0 || s.answer >= s.options.length)) errors.push(`${w}: quiz answer out of range`);
      if (s.type === "sort" && s.items.some((it) => it.bin < 0 || it.bin >= s.bins.length)) errors.push(`${w}: sort bin out of range`);
      if (s.type === "mission" && !MISSIONS.includes(s.mission)) errors.push(`${w}: unknown mission ${s.mission}`);
      if (s.type === "maze" && ![1, 2, 3, 4, 5].includes(s.level)) errors.push(`${w}: bad maze level`);
      if (s.type === "celebrate" && i !== l.steps.length - 1) errors.push(`${w}: celebrate must be last`);
    });
  }
}
console.log(`${n} lessons in ${Object.keys(LESSONS).length} courses`);
if (errors.length) {
  console.log(errors.join("\n"));
  process.exit(1);
}
console.log("content ok");

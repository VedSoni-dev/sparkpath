/* Ranks lessons by how much teaching they hold. Run: npx tsx scripts/audit-depth.ts [N] */
import { LESSONS, withExtra } from "../src/content/lessons/index";
import { EXTRAS } from "../src/content/extras/index";
import { DEEP } from "../src/content/deep/index";
import { COURSES } from "../src/content/catalog";

const words = (v: unknown): number =>
  typeof v === "string" ? v.trim().split(/\s+/).filter(Boolean).length
  : Array.isArray(v) ? v.reduce((a, x) => a + words(x), 0)
  : v && typeof v === "object" ? Object.entries(v).reduce((a, [k, x]) => a + (k === "type" ? 0 : words(x)), 0) : 0;

const kids = new Set(COURSES.filter((c) => c.subject === "kids").map((c) => c.slug));
const rows: { id: string; total: number; base: number; teach: number; steps: number; kid: boolean; flags: string[] }[] = [];
for (const [c, ls] of Object.entries(LESSONS)) for (const l of ls) {
  const x = EXTRAS[`${c}/${l.slug}`];
  const full = withExtra(l, x, DEEP[`${c}/${l.slug}`]);
  const base = words(l.steps);
  const teach = words(full.steps.filter((s) => s.type === "card"));
  const flags: string[] = [];
  if (!x && l.slug !== "capstone") flags.push("no-extras");
  if (teach < (kids.has(c) ? 40 : 120)) flags.push(`thin-cards(${teach})`);
  if (l.steps.filter((s) => s.type !== "celebrate").length < 4) flags.push("few-base-steps");
  if (x && x.examples.some((e) => words(e.steps) < 30)) flags.push("short-example");
  rows.push({ id: `${c}/${l.slug}`, total: words(full.steps), base, teach, steps: full.steps.length, kid: kids.has(c), flags });
}
rows.sort((a, b) => a.total - b.total);
const n = Number(process.argv[2] ?? 30);
const med = (a: number[]) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
console.log(`lessons ${rows.length}  median words ${med(rows.map((r) => r.total))}  median card words ${med(rows.map((r) => r.teach))}`);
console.log(`flagged ${rows.filter((r) => r.flags.length).length}`);
const tally: Record<string, number> = {};
rows.forEach((r) => r.flags.forEach((f) => (tally[f.replace(/\(.*/, "")] = (tally[f.replace(/\(.*/, "")] ?? 0) + 1)));
console.log(tally);
for (const r of rows.slice(0, n)) console.log(`${r.total}\t${r.teach}\t${r.steps}\t${r.kid ? "K" : " "} ${r.id} ${r.flags.join(" ")}`);

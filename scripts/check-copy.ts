/* Lesson copy against the "copy tells" of model-written text (after Leonxlnx/taste-skill, MIT). Acme Co. is allowed: it is the Office Sim company.
   Run: npx tsx scripts/check-copy.ts [--files] [--show <tell>] */
import { readFileSync, readdirSync } from "node:fs";

const SLOP = /\b(delve|tapestry|testament to|realm|embark|beacon|multifaceted|paradigm|myriad|plethora|meticulous(ly)?|intricate|interplay|garner|elevate|unlock|unleash|empower|supercharge|seamless(ly)?|effortless(ly)?|cutting-edge|revolutionary|transformative|holistic|next-level|world-class|best-in-class|game-?changer|game-changing|state-of-the-art|bespoke|synergy|leverage|reimagine|nestled|unparalleled)\b/gi;
const STOCK = /(in today's (fast-paced )?world|unlock the power|the future of [a-z ]+ is here|say goodbye to|imagine a world|look no further|at your fingertips|in just a few clicks|it's not just an? [a-z ]+, it's|here's the thing|let that sink in|the world of|where [a-z]+ meets [a-z]+|in the heart of)/gi;
const EMDASH = /—/g;
const CAST = /\b(Priya|Maya|Dana|Marcus|Aisha|Amara|Okafor|Lena|Tomas|Nora|Mara|Theo|Isla|Ines|Jess|Elara|Northwind|Kestrel|Halcyon|Brightloop|Fieldnote|Lumen|Nimbus|Zenith|Vertex)\b/g;
const VIRTUE = /\b(genuinely|truly|simply)\b/gi;

const TELLS: Record<string, { re: RegExp; max: number }> = {
  // Marketing and writing lessons quote hype words and stock lines as examples of what not to write.
  "slop-word": { re: SLOP, max: 25 },
  "stock-phrase": { re: STOCK, max: 2 },
  "em-dash": { re: EMDASH, max: 0 },
  "stock-cast": { re: CAST, max: 0 },
  // Fine in "truly independent"; a tell only when the lesson praises itself. Watch the trend.
  "virtue-word": { re: VIRTUE, max: 80 },
};

const dirs = ["src/content/lessons", "src/content/extras", "src/content/deep", "src/content/capstones", "src/content/makes"];
const files = dirs.flatMap((d) => readdirSync(d).filter((f) => f.endsWith(".ts") && f !== "index.ts" && !f.startsWith("_")).map((f) => `${d}/${f}`));
// Only text inside string literals counts, not code.
const strings = (src: string) => (src.match(/"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`/g) ?? []).join("\n");

const totals: Record<string, number> = {};
const perFile: Record<string, Record<string, number>> = {};
const show = process.argv.includes("--show") ? process.argv[process.argv.indexOf("--show") + 1] : "";
for (const f of files) {
  const text = strings(readFileSync(f, "utf8"));
  for (const [id, { re }] of Object.entries(TELLS)) {
    const hits = text.match(re) ?? [];
    if (!hits.length) continue;
    totals[id] = (totals[id] ?? 0) + hits.length;
    (perFile[f] ??= {})[id] = hits.length;
    if (show === id) console.log(f, [...new Set(hits.map((h) => h.toLowerCase()))].join(", "));
  }
}
console.log(totals);
if (process.argv.includes("--files")) for (const [f, t] of Object.entries(perFile)) console.log(f, JSON.stringify(t));
const over = Object.entries(TELLS).filter(([id, { max }]) => (totals[id] ?? 0) > max);
if (over.length) { console.log("copy tells over the limit:", over.map(([id]) => id).join(", ")); process.exit(1); }
console.log("copy ok");

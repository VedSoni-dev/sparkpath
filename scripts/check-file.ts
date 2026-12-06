/* Checks one lesson file before it is wired in. Run: npx tsx scripts/check-file.ts src/content/lessons/<file>.ts */
import { resolve } from "node:path";
import { COURSES } from "../src/content/catalog";
import type { Lesson } from "../src/lib/types";
import { checkContent } from "./content-checks";

const file = process.argv[2];
async function main() {
const mod = (await import(resolve(file))) as Record<string, Record<string, Lesson[]>>;
let bad = 0;
for (const [name, rec] of Object.entries(mod)) {
  const { n, errors } = checkContent(rec);
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const [slug, ls] of Object.entries(rec)) {
    const c = COURSES.find((x) => x.slug === slug);
    for (const l of ls) if (c && norm(c.units[l.unit] ?? "") !== norm(l.title)) errors.push(`${slug}/${l.slug}: title "${l.title}" != unit ${l.unit} "${c.units[l.unit]}"`);
  }
  console.log(`${name}: ${n} lessons`);
  if (errors.length) console.log(errors.join("\n"));
  bad += errors.length;
}
console.log(bad ? `${bad} problems` : "file ok");
process.exit(bad ? 1 : 0);
}
void main();

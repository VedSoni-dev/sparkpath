/* Checks deep-dive cards. Run: npx tsx scripts/check-deep.ts [src/content/deep/partN.ts ...] (no args: all) */
import { resolve } from "node:path";
import { LESSONS } from "../src/content/lessons/index";
import { COURSES, isKids } from "../src/content/catalog";
import type { DeepCard } from "../src/lib/types";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const kids = new Set(COURSES.filter(isKids).map((c) => c.slug));
const ids = new Set(Object.entries(LESSONS).flatMap(([c, ls]) => ls.map((l) => `${c}/${l.slug}`)));

export function checkDeep(rec: Record<string, DeepCard[]>) {
  const errors: string[] = [];
  for (const [id, cards] of Object.entries(rec)) {
    if (!ids.has(id)) { errors.push(`${id}: no such lesson`); continue; }
    const kid = kids.has(id.split("/")[0]);
    const [lo, hi] = kid ? [1, 2] : [2, 3];
    if (cards.length < lo || cards.length > hi) errors.push(`${id}: needs ${lo}-${hi} cards, has ${cards.length}`);
    let total = 0;
    cards.forEach((c, i) => {
      const w = `${id} card${i}`;
      if (c.type !== "card") errors.push(`${w}: type must be "card"`);
      if (!c.title?.trim()) errors.push(`${w}: missing title`);
      if (c.body.length < 2 || c.body.length > 4) errors.push(`${w}: body needs 2-4 paragraphs`);
      c.body.forEach((p, j) => {
        const n = words(p);
        if (n > (kid ? 40 : 110)) errors.push(`${w} p${j}: paragraph too long (${n} words)`);
        if (n < (kid ? 6 : 25)) errors.push(`${w} p${j}: paragraph too short (${n} words)`);
      });
      if (c.example && (c.example.length < 1 || c.example.length > 4)) errors.push(`${w}: example needs 1-4 items`);
      c.example?.forEach((e, j) => { if (!e.label?.trim() || !e.text?.trim()) errors.push(`${w} example${j}: empty`); });
      total += c.body.reduce((a, p) => a + words(p), 0) + (c.example ?? []).reduce((a, e) => a + words(e.text), 0);
    });
    const [min, max] = kid ? [45, 160] : [220, 480];
    if (total < min || total > max) errors.push(`${id}: ${total} words, want ${min}-${max}`);
  }
  return errors;
}

async function main() {
  const files = process.argv.slice(2);
  let all: Record<string, DeepCard[]> = {};
  if (files.length) for (const f of files) {
    const mod = (await import(resolve(f))) as Record<string, Record<string, DeepCard[]>>;
    for (const rec of Object.values(mod)) all = { ...all, ...rec };
  } else all = (await import("../src/content/deep/index")).DEEP;
  const errors = checkDeep(all);
  console.log(`${Object.keys(all).length} lessons with deep dives`);
  if (errors.length) { console.log(errors.join("\n")); process.exit(1); }
  console.log("deep ok");
}
main();

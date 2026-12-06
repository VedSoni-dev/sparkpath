/* Checks every lesson against the catalog. Run: npx tsx scripts/validate-content.ts */
import { LESSONS } from "../src/content/lessons/index";
import { checkContent } from "./content-checks";

const { n, errors } = checkContent(LESSONS);
console.log(`${n} lessons in ${Object.keys(LESSONS).length} courses`);
if (errors.length) {
  console.log(errors.join("\n"));
  process.exit(1);
}
console.log("content ok");

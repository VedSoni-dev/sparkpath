/* Content checks shared by validate-content.ts and check-file.ts. */
import { COURSES } from "../src/content/catalog";
import type { Lesson } from "../src/lib/types";

const MISSIONS = ["triage-inbox", "schedule-meeting", "summarize-doc", "reply-client", "connect-calendar", "cross-tool", "permissions", "change-colors", "add-button", "fix-bug"];

export function checkContent(src: Record<string, Lesson[]>): { n: number; errors: string[] } {
  const errors: string[] = [];
  let n = 0;

  for (const [slug, lessons] of Object.entries(src)) {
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
      if (l.steps.length < 3 || l.steps.length > 9) errors.push(`${at}: ${l.steps.length} base steps (want 3-9)`);
      if (l.steps[l.steps.length - 1]?.type !== "celebrate") errors.push(`${at}: last step must be celebrate`);
      l.steps.forEach((s, i) => {
        const w = `${at} step ${i}`;
        if (s.type === "quiz" && (s.answer < 0 || s.answer >= s.options.length)) errors.push(`${w}: quiz answer out of range`);
        if (s.type === "sort" && s.items.some((it) => it.bin < 0 || it.bin >= s.bins.length)) errors.push(`${w}: sort bin out of range`);
        if (s.type === "mission" && !MISSIONS.includes(s.mission)) errors.push(`${w}: unknown mission ${s.mission}`);
        if (s.type === "maze" && ![1, 2, 3, 4, 5].includes(s.level)) errors.push(`${w}: bad maze level`);
        if (s.type === "trace") {
          if (s.events.length < 3) errors.push(`${w}: trace needs 3+ events`);
          if (s.ask && (s.ask.at < 1 || s.ask.at >= s.events.length)) errors.push(`${w}: trace ask.at out of range`);
          if (s.ask && (s.ask.answer < 0 || s.ask.answer >= s.ask.options.length)) errors.push(`${w}: trace ask answer out of range`);
        }
        if (s.type === "graph") {
          const ids = new Set(s.nodes.map((n) => n.id));
          if (ids.size !== s.nodes.length) errors.push(`${w}: duplicate node ids`);
          const cells = new Set(s.nodes.map((n) => `${n.col},${n.row}`));
          if (cells.size !== s.nodes.length) errors.push(`${w}: two nodes share a grid cell`);
          if (Math.max(...s.nodes.map((n) => n.col)) > 5) errors.push(`${w}: graph wider than 6 columns`);
          const edges = new Set(s.edges.map((e) => `${e.from}>${e.to}`));
          for (const e of s.edges) if (!ids.has(e.from) || !ids.has(e.to)) errors.push(`${w}: edge ${e.from}>${e.to} has unknown node`);
          if (s.runs.length < 2) errors.push(`${w}: graph needs 2+ runs`);
          s.runs.forEach((r, ri) => {
            r.path.forEach((step, k) => {
              for (const id of step.split("+")) {
                if (!ids.has(id)) errors.push(`${w} run ${ri}: unknown node ${id}`);
                if (k > 0 && !r.path[k - 1].split("+").some((p) => edges.has(`${p}>${id}`))) errors.push(`${w} run ${ri}: no edge into ${id} from ${r.path[k - 1]}`);
              }
            });
            if (r.state && r.state.length !== r.path.length) errors.push(`${w} run ${ri}: state length != path length`);
          });
        }
        if (s.type === "build" && s.stages?.length) {
          if (s.stages.length < 5 || s.stages.length > 8) errors.push(`${w}: staged build needs 5-8 stages`);
          if (!s.goal.trim() || !s.title.trim()) errors.push(`${w}: build needs title and goal`);
        } else if (s.type === "build") {
          if (s.checklist.length < 2 || s.checklist.length > 6) errors.push(`${w}: build checklist needs 2-6 items`);
          if (s.prompts.length < 1 || s.prompts.length > 4) errors.push(`${w}: build needs 1-4 prompts`);
          if (!s.goal.trim() || !s.title.trim()) errors.push(`${w}: build needs title and goal`);
        }
        if (s.type === "project") {
          if (s.stages.length < 3 || s.stages.length > 6) errors.push(`${w}: project needs 3-6 stages`);
          if (s.rubric.length < 3) errors.push(`${w}: project needs 3+ rubric items`);
          for (const st of s.stages) if (!st.prompts.length || st.checklist.length < 2) errors.push(`${w}: project stage "${st.title}" needs prompts and 2+ checklist items`);
        }
        if (s.type === "celebrate" && i !== l.steps.length - 1) errors.push(`${w}: celebrate must be last`);
      });
    }
  }
  return { n, errors };
}

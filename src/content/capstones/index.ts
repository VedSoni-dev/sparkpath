import type { Capstone, Lesson, Step } from "@/lib/types";
import { capstoneTitle } from "./names";
import { CAP_GAMES } from "./games";
import { CAP_FLUENCY_HOW } from "./fluency-how";
import { CAP_KIDS_A } from "./kids-a";
import { CAP_KIDS_B } from "./kids-b";
import { CAP_WORK_CREATIVE } from "./work-creative";
import { CAP_LIFE_EDU_SOCIETY } from "./life-edu-society";
import { CAP_BUILD } from "./build";
import { CAP_ENG } from "./eng";
import { CAP_FIELD_A } from "./field-a";
import { CAP_FIELD_B } from "./field-b";

import { CAP_EVERYDAY_1 } from "./everyday-1";
import { CAP_EVERYDAY_2 } from "./everyday-2";
import { CAP_EVERYDAY_3 } from "./everyday-3";
import { CAP_EVERYDAY_4 } from "./everyday-4";
import { CAP_EVERYDAY_5 } from "./everyday-5";
import { CAP_EVERYDAY_6 } from "./everyday-6";
import { CAP_EVERYDAY_7 } from "./everyday-7";
import { CAP_EVERYDAY_8 } from "./everyday-8";
import { CAP_EVERYDAY_9 } from "./everyday-9";
import { CAP_EVERYDAY_10 } from "./everyday-10";
import { CAP_EVERYDAY_11 } from "./everyday-11";
import { CAP_EVERYDAY_12 } from "./everyday-12";

/** Every course's final project, keyed by course slug. */
export const CAPSTONES: Record<string, Capstone> = { ...CAP_GAMES, ...CAP_FLUENCY_HOW, ...CAP_KIDS_A, ...CAP_KIDS_B, ...CAP_WORK_CREATIVE, ...CAP_LIFE_EDU_SOCIETY, ...CAP_BUILD, ...CAP_ENG, ...CAP_FIELD_A, ...CAP_FIELD_B, ...CAP_EVERYDAY_1, ...CAP_EVERYDAY_2, ...CAP_EVERYDAY_3, ...CAP_EVERYDAY_4, ...CAP_EVERYDAY_5, ...CAP_EVERYDAY_6, ...CAP_EVERYDAY_7, ...CAP_EVERYDAY_8, ...CAP_EVERYDAY_9, ...CAP_EVERYDAY_10, ...CAP_EVERYDAY_11, ...CAP_EVERYDAY_12 };


/** The capstone as the course's last lesson: brief, the staged build, recap. */
export function capstoneLesson(cap: Capstone, unit: number): Lesson {
  const title = capstoneTitle(cap.name);
  const make: Step =
    cap.kind === "game"
      ? { type: "build", title: `Build ${cap.name}`, template: "blank", goal: cap.hook, prompts: [], checklist: [], stages: cap.stages }
      : { type: "project", title: `Make ${cap.name}`, product: cap.name, stages: cap.stages, rubric: cap.rubric };
  const rubricCard: Step[] =
    cap.kind === "game" ? [{ type: "card", title: "Before you call it finished", body: ["Hand your game to someone who has never seen it. Say nothing. Watch.", ...cap.rubric.map((r) => `• ${r}`)], mood: "think" }] : [];
  return {
    slug: "capstone",
    title,
    unit,
    minutes: 25 + cap.stages.length * 5,
    steps: [
      { type: "goals", hook: cap.hook, goals: cap.goals },
      { type: "card", title: `What you'll make: ${cap.name}`, body: cap.brief, mood: "cheer", ...(cap.bar ? { example: cap.bar } : {}) },
      make,
      ...rubricCard,
      { type: "recap", points: cap.recap, tryIt: cap.tryIt },
      { type: "celebrate", badge: cap.badge, xp: 150, line: `You finished ${cap.name}. That's a real thing you made, not just a lesson you read.` },
    ],
  };
}

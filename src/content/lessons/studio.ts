import type { DeepCard, Lesson, LessonExtra, Piece, Step, Toolbox } from "@/lib/types";
import { placeAnswer } from "./index";

/** Screens that only teach by reading. A studio lesson moves them into the toolbox. */
const READ = new Set<Step["type"]>(["card", "goals", "example", "recap"]);
/** Enough quizzes to check understanding, not so many that a lesson turns into a test. */
const MAX_QUIZZES = 2;

type Card = Extract<Step, { type: "card" }>;
type Example = Extract<Step, { type: "example" }>;

/**
 * A lesson run like a studio class rather than a lecture: one brief (the challenge, what you'll make, the one idea
 * you need), then hands-on work, then the lesson's piece, made with AI and saved to the course's project folder.
 * Every card, deep dive, worked example and summary stays in the toolbox, open on demand at any point.
 */
export function studioLesson(id: string, lesson: Lesson, x: LessonExtra | undefined, deep: DeepCard[] = [], piece?: Piece): Lesson {
  const body = lesson.steps.filter((s) => s.type !== "celebrate");
  const end = lesson.steps.filter((s) => s.type === "celebrate");
  const cards = body.filter((s): s is Card => s.type === "card");
  const goals = body.find((s) => s.type === "goals");
  const recap = body.find((s) => s.type === "recap");
  const idea = cards[0];

  let quizzes = 0;
  const work = [...body, ...(x?.practice ?? [])].filter((s) => !READ.has(s.type) && (s.type !== "quiz" || ++quizzes <= MAX_QUIZZES));

  const toolbox: Toolbox = {
    cards: [...cards.slice(0, 1), ...deep, ...cards.slice(1)],
    examples: [...(x?.examples ?? []), ...body.filter((s): s is Example => s.type === "example")],
    points: x?.recap ?? (recap?.type === "recap" ? recap.points : undefined),
    vocab: x?.vocab ?? (recap?.type === "recap" ? recap.vocab : undefined),
    tryIt: x?.tryIt ?? (recap?.type === "recap" ? recap.tryIt : undefined),
  };
  const brief: Step = {
    type: "brief",
    hook: x?.hook ?? (goals?.type === "goals" ? goals.hook : lesson.title),
    ...(piece ? { make: piece.title } : {}),
    ...(idea ? { idea: { title: idea.title, body: idea.body, ...(idea.mood ? { mood: idea.mood } : {}) } } : {}),
  };
  const steps: Step[] = [brief, ...work, ...(piece ? [{ type: "make" as const, id, piece }] : []), ...end];
  return { ...lesson, steps: steps.map(placeAnswer), toolbox };
}

export type Mood = "happy" | "wave" | "think" | "cheer" | "oops";

export type Band = "sprouts" | "explorers" | "makers" | "teens";

/** Missions run inside a lab, embedded in a lesson. Ids live in src/content/missions.ts. */
export type MissionId =
  | "triage-inbox"
  | "schedule-meeting"
  | "summarize-doc"
  | "reply-client"
  | "connect-calendar"
  | "cross-tool"
  | "permissions"
  | "change-colors"
  | "add-button"
  | "fix-bug";

export type Step =
  | { type: "card"; title: string; body: string[]; mood?: Mood; example?: { label: string; text: string }[] }
  | { type: "quiz"; question: string; options: string[]; answer: number; explain: string }
  | {
      type: "chat";
      goal: string;
      check: string;
      placeholder: string;
      hint: string;
    }
  | {
      type: "compare";
      title: string;
      a: { label: string; prompt: string; reply: string };
      b: { label: string; prompt: string; reply: string };
      takeaway: string;
    }
  | {
      type: "makeover";
      task: string;
      weak: string;
      weakReply: string;
      check: string;
      hint: string;
    }
  | {
      type: "picture";
      goal: string;
      chips: boolean;
      mustIncludeAny?: string[];
      hint: string;
    }
  | { type: "sort"; title: string; bins: string[]; items: { text: string; bin: number }[]; explain?: string }
  | { type: "tokens"; title: string; sample: string; body: string }
  | { type: "mission"; mission: MissionId }
  | { type: "maze"; level: 1 | 2 | 3 | 4 | 5 }
  | {
      type: "trace";
      title: string;
      intro?: string;
      events: { kind: TraceKind; text: string; note?: string }[];
      /** Pause before events[at] and ask what happens next. */
      ask?: { at: number; question: string; options: string[]; answer: number; explain: string };
    }
  | {
      type: "graph";
      title: string;
      intro?: string;
      nodes: { id: string; label: string; kind?: NodeKind; col: number; row: number }[];
      edges: { from: string; to: string; label?: string }[];
      /** Each run is one input walked through the graph: node ids in order, with a state line per node. */
      runs: { label: string; path: string[]; state?: string[]; result: string }[];
    }
  /** Build in Game Studio: opens the studio on a starter game with a goal, prompts to try, and a checklist. */
  | { type: "build"; title: string; template: "blank" | "dodge" | "platformer" | "shooter" | "ai-npc" | "ai-trivia"; goal: string; prompts: string[]; checklist: string[]; stages?: Stage[] }
  /** Capstone project: build a finished thing part by part with AI help, then copy or download it. */
  | { type: "project"; title: string; product: string; stages: Stage[]; rubric: string[] }
  /** Opening of a studio lesson: the challenge, what you'll make, and the one idea you need to start. */
  | { type: "brief"; hook: string; make?: string; idea?: { title: string; body: string[]; mood?: Mood } }
  /** The lesson's product: one small finished piece made with AI help, saved to the course's project folder. `id` is course/lesson. */
  | { type: "make"; id: string; piece: Piece }
  /** Opening of a lesson: a hook question and what the learner will be able to do by the end. */
  | { type: "goals"; hook: string; goals: string[] }
  /** A worked example: one real situation, solved step by step (revealed one step at a time), with the lesson it teaches. */
  | { type: "example"; title: string; context: string; setup: string; steps: string[]; takeaway: string }
  /** Close of a lesson: the main points, key words, and one thing to try. */
  | { type: "recap"; points: string[]; vocab?: { term: string; def: string }[]; tryIt?: string }
  | { type: "celebrate"; badge: string; xp: number; line: string };

/** One part of a capstone. `prompts` are things to ask the AI; `checklist` is the taste check before moving on. */
export type Stage = { title: string; goal: string; why: string; prompts: string[]; checklist: string[]; placeholder?: string };

/** A lesson's piece. `feeds` is the index of the capstone stage it gives a head start on. */
export type Piece = Stage & { feeds?: number };

/** Everything a lesson teaches by reading, kept out of the main path and opened on demand. */
export type Toolbox = {
  cards: Extract<Step, { type: "card" }>[];
  examples: Extract<Step, { type: "example" }>[];
  points?: string[];
  vocab?: { term: string; def: string }[];
  tryIt?: string;
};

/** A course's final project, turned into its last lesson (src/content/capstones). */
export type Capstone = {
  /** What the learner ships, as a short noun phrase: "your own dodge game", "a one-page pitch". */
  name: string;
  hook: string;
  goals: string[];
  /** Card: what you will make, who it is for, what good looks like. */
  brief: string[];
  /** Optional weak vs strong examples shown on the brief card. */
  bar?: { label: string; text: string }[];
  /** game: a staged Game Studio build from the blank template. project: a staged write-up assembled into one document. */
  kind: "game" | "project";
  stages: Stage[];
  /** Final taste check before calling it done. */
  rubric: string[];
  recap: string[];
  tryIt: string;
  badge: string;
};

/** Extra teaching for one lesson, merged into its steps (src/content/extras). */
/** Longer teaching cards ("deep dives") added after a lesson's first card, keyed course/lesson. */
export type DeepCard = Extract<Step, { type: "card" }>;

export type LessonExtra = {
  hook: string;
  goals: string[];
  examples: Extract<Step, { type: "example" }>[];
  practice: Step[];
  recap: string[];
  vocab: { term: string; def: string }[];
  tryIt?: string;
};

export type TraceKind = "user" | "think" | "call" | "result" | "guard" | "error" | "human" | "final";
export type NodeKind = "start" | "end" | "llm" | "tool" | "router" | "human" | "guard" | "state";

export type Lesson = {
  slug: string;
  title: string;
  unit: number;
  minutes: number;
  steps: Step[];
  /** Studio lessons keep their reading here (see studioLesson). */
  toolbox?: Toolbox;
};

export type Course = {
  slug: string;
  title: string;
  subject: string;
  level: string;
  band?: Band;
  units: string[];
  widget: string;
  blurb?: string;
};

export type Subject = {
  id: string;
  name: string;
  color: string;
  who: string;
};

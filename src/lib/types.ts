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
  | { type: "celebrate"; badge: string; xp: number; line: string };

export type Lesson = {
  slug: string;
  title: string;
  unit: number;
  minutes: number;
  steps: Step[];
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

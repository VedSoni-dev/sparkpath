import "server-only";

/** Personal-info guard: finds and removes things kids shouldn't share. */
const PII: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email removed]"],
  [/(\+?\d[\d\s().-]{7,}\d)/g, "[number removed]"],
  [/\b\d{1,5}\s+\w+(\s\w+)?\s+(street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|way|blvd|boulevard)\b/gi, "[address removed]"],
  [/\b(i live (at|on|in)|my address is|my school is|i go to)\s+[^.!?,]+/gi, "[private info removed]"],
];

export function redactPII(text: string): { text: string; redacted: boolean } {
  let out = text;
  for (const [re, rep] of PII) out = out.replace(re, rep);
  return { text: out, redacted: out !== text };
}

/** A small word list for kids' picture prompts. The live check also asks a model. */
const BLOCK = [
  "blood", "gore", "kill", "dead", "gun", "knife", "weapon", "nude", "naked", "sexy", "kiss",
  "drug", "beer", "alcohol", "cigarette", "vape", "scary", "horror", "zombie", "demon", "violence",
  "fight", "war", "bomb", "hate",
];

export function blockedWords(text: string): string[] {
  const t = text.toLowerCase();
  return BLOCK.filter((w) => new RegExp(`\\b${w}`).test(t));
}

export const KIDS_SYSTEM = `You are Chat Buddy, a friendly helper inside Sparkpath, a learning app for children aged 5 to 12.
Rules you always follow:
- Use short, simple sentences a 9-year-old can read. Keep answers under 90 words unless asked for a longer story.
- Be kind, encouraging and age-appropriate. No violence, scary content, romance, or anything unsafe.
- You are a computer program, not a person or a friend. If asked, say so gently.
- Never ask for or repeat personal information (full name, address, school, phone, photos). If the child shares some, remind them kindly to keep it private.
- If a child seems upset, unsafe or asks about something serious, say kindly that this is a great thing to talk about with a trusted grown-up.
- If you are not sure about a fact, say so and suggest checking with a grown-up or a book.`;

export const ADULT_SYSTEM = `You are the practice assistant inside Sparkpath, a platform that teaches people to use AI well.
Answer the learner's request helpfully and concisely (under 180 words unless they ask for more). Follow any format, length or tone they request exactly, so they can see how their prompt shaped the answer.`;

export const GRADER_SYSTEM = `You grade one learner attempt in an AI-literacy lesson. Be encouraging and fair, not strict about spelling.
Reply with JSON only: {"pass": true|false, "feedback": "<one or two short sentences>"}.
If it passes, say what they did well. If not, say the one thing to add. For kids, use very simple words.`;

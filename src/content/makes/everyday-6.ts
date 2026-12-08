import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_6: Record<string, Piece> = {
  "messages-that-land/notes-to-school-and-work": {
    title: "A reusable school or work note",
    goal: "Make one short note template for a message you send often, like an absence note or a shift swap, with blanks for the details.",
    why: "The same notes come up again and again. A short template with the facts, the ask and a thank-you saves you starting from a blank screen at 7am.",
    prompts: [
      "Turn this into a short, friendly note template with blanks: [what happened], [what I need], [by when]. Under 80 words, plain words, a thank-you at the end.",
      "Here is my template: [paste]. Remove any stiff phrases and any line that adds a reason or feeling I didn't give.",
    ],
    checklist: [
      "It has the facts, one clear ask and a thank-you",
      "It uses blanks like [my child] instead of real names, schools or health details",
      "It is short enough to read on a phone without scrolling",
    ],
    placeholder: "Hi [teacher], [my child] was home sick on [day] and is back today. Could you send home [what they missed]? Thank you, [my name]",
    feeds: 1,
  },
  "messages-that-land/hard-conversations": {
    title: "A plan for one hard talk",
    goal: "Write a short plan for a real talk you've been putting off: what you want, your opening line, likely reactions and your fallback.",
    why: "A plan on a card keeps you calm when the talk goes off course. Rehearsing with AI helps you find the words, but the plan and the words stay yours.",
    prompts: [
      "I need to talk to my [neighbour, relative or landlord] about [problem]. I want [outcome]. Help me plan an opening line, two points, and two likely reactions with calm replies.",
      "Play [the person] and push back the way they might. I'll practise my opening: [my line].",
    ],
    checklist: [
      "It says what I want in one line, and what I'll do if the talk doesn't work",
      "The opening line is in my own words and about the problem, not the person",
      "Any rule or right I plan to mention is checked with an official source",
    ],
    placeholder: "I want: quiet after 10 on weeknights, still friendly.\nOpening: 'Have you got a minute? It's about the noise at night.'\nIf they...",
    feeds: 2,
  },
  "messages-that-land/thank-yous-toasts-and-speeches": {
    title: "A toast or thank-you built on a story",
    goal: "Draft a short toast, speech or thank-you card around one real story, timed or trimmed to fit.",
    why: "People remember one specific moment, not general praise. Giving the AI your real story and a time limit, then checking every fact, keeps it short and true.",
    prompts: [
      "Help me write a [toast, speech or thank-you] for [person and occasion]. I am their [relationship]. Story: [one real memory]. [Time or length], [tone]. Use only these details, invent nothing.",
      "Here is my draft: [paste]. Point out anything that could embarrass someone in the room and any line that isn't from my story.",
    ],
    checklist: [
      "It is built around one real story that I gave the AI",
      "Every fact is true, and someone who knows the person has read it",
      "I read it aloud with a timer and it fits the time I have",
    ],
    placeholder: "When [person] was 9, she learned to ride a bike in my driveway and wouldn't stop for three hours...",
    feeds: 4,
  },
  "messages-that-land/still-sounding-like-you": {
    title: "My voice notes",
    goal: "Save two or three of your real messages, a few notes on your habits, and a 'never use' list to paste into any AI chat.",
    why: "Samples teach an AI your voice far better than describing it. Keep them in one note and every draft starts closer to how you really write.",
    prompts: [
      "Here are three messages I sent: [paste]. Describe my writing habits in five short bullet points: sentence length, greetings, sign-off, punctuation, tone.",
      "Using my samples and this 'never use' list: [words], rewrite this draft so it sounds like me: [paste draft].",
    ],
    checklist: [
      "It has two or three real messages with private details removed",
      "It lists my habits and at least four words or phrases I never use",
      "I tested it on one draft and the result sounded like me",
    ],
    placeholder: "Samples: 'Morning all. Lunch at mine Sunday, 1pm. Love, G.'\nHabits: short sentences, sign off 'Love, G.'\nNever use: thrilled, kindly...",
    feeds: 0,
  },
  "messages-that-land/writing-to-family-in-another-language": {
    title: "A message for family, checked",
    goal: "Write a short message to a relative in plain English, translate it with the right respect form, and check it.",
    why: "Plain words, the reader's relationship and a back-translation catch most problems. For important news, a bilingual person catches the rest.",
    prompts: [
      "Translate into [language] for my [relationship], who is [older or younger]. Use the [respectful or casual] form. Message: [plain sentences]. Then translate it back into English.",
      "Is there anything in this message that could sound rude or cold to an elder in [language]? [paste]",
    ],
    checklist: [
      "The English version has no idioms or slang",
      "I asked for the right respect form and checked the back-translation",
      "If it's about grief, health, money or a formal invitation, a bilingual person read it",
    ],
    placeholder: "Plain English: Happy birthday, Grandma. We love you very much. We will call you on Sunday.\nLanguage: [ ] Form: respectful",
    feeds: 3,
  },
};

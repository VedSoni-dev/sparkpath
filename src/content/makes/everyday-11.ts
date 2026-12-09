import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_11: Record<string, Piece> = {
  "write-your-life-story/get-the-memories-flowing": {
    title: "My memory list",
    goal: "A list of memories from one time or place in your life, one line each, drawn out by an AI interview and written in your own words.",
    why: "A list is easier to start than a chapter. Every line is a memory you can come back to, and nothing on it was invented by the AI.",
    prompts: [
      "Interview me about [a time or place in my life]. Ask one question at a time and wait for my answer. Don't add any detail I haven't given you.",
      "Now list every memory I mentioned, one line each, using my own words. Mark anything I was unsure of with [?].",
    ],
    checklist: [
      "Every line is something I said, not something the AI added",
      "Unsure dates and names are marked so I can check them",
      "I left out anything I'd rather keep private, and that's fine",
    ],
    placeholder: "- Started at the bakery at 4:30 in the morning\n- The baker's dog, Biscuit\n- Flour van stuck in the snow, around 1962 [?]",
    feeds: 0,
  },
  "write-your-life-story/tell-it-out-loud": {
    title: "One memory, in my voice",
    goal: "One memory you told out loud, turned into text with only punctuation and paragraphs fixed, and every name and date checked.",
    why: "Telling a story is easier than writing it, and it keeps the way you talk. A 'tidy only' request stops the AI turning your voice into a greeting card.",
    prompts: [
      "Here's a memory I spoke aloud. Fix only punctuation, capitals and paragraph breaks. Keep my exact words. Put [?] by anything unclear: [transcript]",
      "These are the names and places in it, spelled correctly: [names]. Check the text uses them, and change nothing else.",
    ],
    checklist: [
      "It still sounds like me when I read it aloud",
      "Every name, place and date matches what I meant",
      "I kept the voice recording as well as the text",
    ],
    placeholder: "Me and Albert walked to the mill every day in winter, and the snow come up past our knees...",
    feeds: 1,
  },
  "write-your-life-story/shape-it-into-chapters": {
    title: "My chapter outline",
    goal: "Your memories grouped into chapters with working titles in your words, plus a short list of gaps written as questions.",
    why: "An outline turns a pile of memories into a book you can write one chapter at a time. Listing gaps as questions keeps the AI from filling them in.",
    prompts: [
      "Here's my memory list: [list]. Suggest two different ways to group it into chapters, using only what's on the list.",
      "Using the [time / place / theme] grouping, give each chapter a working title and list the gaps as questions for me. Don't write any paragraphs.",
    ],
    checklist: [
      "Every chapter holds memories from my own list",
      "Titles are in my words and match what I lived through",
      "Gaps are questions, and unsure dates are marked to check",
    ],
    placeholder: "1. The farm at Hollins Lane: milking, the school bus\n2. Leaving for the city: the rented room\nQuestion: what happened in 1959?",
    feeds: 2,
  },
  "write-your-life-story/old-photos-and-the-stories-behind-them": {
    title: "Captions for three old photos",
    goal: "Three old photos, photographed clearly, each with a caption saying who, where, roughly when and one thing that happened.",
    why: "A caption saves a face from being forgotten. Using only your facts, with unknowns left as questions, means the caption can be trusted.",
    prompts: [
      "Here's an old photo. Describe what you see and suggest questions I could ask the family. Don't guess who anyone is or the exact year.",
      "Write a short caption using only these facts: [who, where, roughly when, what happened]. Put a question where something is unknown.",
    ],
    checklist: [
      "Every name and place in the captions came from me or the family",
      "Guessed dates say 'around' and say where the clue came from",
      "I asked before including photos of living people",
    ],
    placeholder: "Me (left) and my sister Peggy at Whitley Bay, around 1963. Peggy dropped her ice cream in the sand.",
    feeds: 3,
  },
  "write-your-life-story/share-it-with-the-family": {
    title: "My sharing plan",
    goal: "Who gets your story, in what form, what to check with others first, and a short note inviting corrections and memories.",
    why: "A plan makes sure your story reaches the right people in a way they'll read, and that nobody's private moments go out without their say.",
    prompts: [
      "My story is for [people and where they live]. They like [paper / email / phone / video calls]. Suggest how to share it with each, keeping it in the family.",
      "Read this passage and flag anything about other living people's private matters, or details often used as security answers: [passage]",
      "Draft a short, warm note to go with my first chapter, asking the family for corrections and their own memories.",
    ],
    checklist: [
      "Each person gets it in a form they'll read",
      "Anyone whose hard moments are in it has seen that part first",
      "Nothing public holds my birth date, mother's maiden name or similar",
    ],
    placeholder: "Printed copies: my two children. Email: grandkids abroad. Check first: my sister (page 3). Note: \"Tell me what I got wrong...\"",
    feeds: 4,
  },
};

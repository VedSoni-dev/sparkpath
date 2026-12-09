import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_11: Record<string, Capstone> = {
  "write-your-life-story": {
    name: "the first chapter of your story",
    kind: "project",
    hook: "Finish with something real to hand the family: a memory list, one chapter told in your own voice, an outline for the rest, captioned photos and a plan to share it.",
    goals: [
      "Use AI to ask, transcribe and organize, while every word and memory stays your own",
      "Shape your memories into chapters, with gaps turned into questions to check",
      "Share your story safely, with care for sensitive memories and other people's privacy",
    ],
    brief: [
      "You'll put together the start of your life story as one document. It holds your memory list, one finished chapter in your own voice, an outline for the chapters still to come, captions for a few old photos, and a plan for sharing it with the family.",
      "The AI is your interviewer, your typist and your filing clerk. It asks questions, tidies what you said aloud and helps put memories in order. It does not add details, change the way you talk or decide what's true. Anything you're unsure of is marked and checked with family or a record.",
      "You decide what goes in. Hard memories can be short, gentle or left out. Other living people's private moments go in only with their say, and details banks use as security answers stay out of anything public.",
    ],
    bar: [
      { label: "Weak", text: "\"Born in a sprawling farmhouse where golden wheat swayed, I spent carefree days...\" (the AI's words, not yours)" },
      { label: "Strong", text: "\"We was poor as church mice, but Mam always found a bit of sugar for Sunday.\" (your words, punctuation tidied)" },
    ],
    stages: [
      {
        title: "My memory list",
        goal: "A list of memories, one line each, from one or two AI interview sessions, in your words.",
        why: "Everything else is built from this list. Keeping it in your words, with unsure bits marked, keeps the whole story true.",
        prompts: [
          "Interview me about [a time or place]. One question at a time. Don't add any detail I haven't given you.",
          "List every memory I mentioned, one line each, in my own words. Mark unsure dates or names with [?].",
        ],
        checklist: [
          "Every line is something I said",
          "Unsure dates and names are marked to check",
          "I left out anything I'd rather keep private",
        ],
        placeholder: "- Milking before school\n- The rented room, traffic all night\n- Shoe factory, around 1959 [?]",
      },
      {
        title: "My first chapter",
        goal: "One chapter told out loud, turned into text with only punctuation and paragraphs fixed, names and dates checked.",
        why: "This is the heart of the project: a piece of your life in your own voice, ready for the family to read or hear.",
        prompts: [
          "Fix only punctuation, capitals and paragraph breaks. Keep my exact words. Put [?] by anything unclear: [transcript]",
          "These names and places are spelled correctly: [list]. Use them, and change nothing else.",
        ],
        checklist: [
          "It sounds like me when read aloud",
          "No words or feelings were added that I didn't say",
          "Every name, place and date is checked",
        ],
      },
      {
        title: "Outline for the rest",
        goal: "Your remaining memories grouped into chapters with working titles, and the gaps listed as questions.",
        why: "The outline is your map. With it, each future chapter is one sitting's work, not a mountain.",
        prompts: [
          "Here's my memory list: [list]. Suggest two ways to group it into chapters, using only what's on it.",
          "For the grouping I chose, give working titles and list the gaps as questions. No paragraphs.",
        ],
        checklist: [
          "Every chapter is built from my own memories",
          "Titles are in my words",
          "Gaps are questions, not invented paragraphs",
        ],
      },
      {
        title: "Photo captions",
        goal: "Three or more old photos with captions: who, where, roughly when, and one thing that happened.",
        why: "Captions keep faces from being forgotten, and photos make the story come alive for younger readers.",
        prompts: [
          "Describe this photo and suggest questions to ask the family. Don't guess names or the exact year.",
          "Write a short caption using only these facts: [who, where, when, what happened]. Mark unknowns as questions.",
        ],
        checklist: [
          "Names and places came from me or the family",
          "Guessed dates say 'around' and where the clue came from",
          "Living people in the photos are happy to be included",
        ],
      },
      {
        title: "Plan to share it",
        goal: "Who gets the story, in what form, what to check with others first, and a note inviting corrections.",
        why: "A plan gets the story to the people it's for, in a way they'll read, without upsetting anyone or exposing private details.",
        prompts: [
          "My story is for [people]. They like [paper / email / phone]. Suggest a way to share it with each, keeping it in the family.",
          "Flag anything in this chapter about other living people's private matters, or common security answers: [chapter]",
          "Draft a short note to go with it, asking for corrections and their own memories.",
        ],
        checklist: [
          "Each person gets it in a form they'll read",
          "Anyone whose hard moments appear has seen that part",
          "Nothing public holds security-question details",
        ],
      },
    ],
    rubric: [
      "Every memory, name and feeling in it is mine; nothing was added by the AI.",
      "A grandchild could read it and know who, where and roughly when.",
      "Unsure dates and faces are marked, with a note of who or what to check.",
      "Sensitive memories and other people's private moments are handled with their say.",
    ],
    recap: [
      "The AI asks, transcribes and organizes. The words and memories are yours.",
      "Mark what you're unsure of and check it with family or a record, never let the AI fill it in.",
      "Share within the family, ask before including others' hard moments, and keep security details out of public view.",
    ],
    tryIt: "Send your first chapter to one family member this week, and ask them for one memory of their own from the same years.",
    badge: "Family Storyteller",
  },
};

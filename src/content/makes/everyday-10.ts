import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_10: Record<string, Piece> = {
  "stay-close-to-the-grandkids/video-calls-that-work": {
    title: "My call checklist",
    goal: "A short checklist in large, plain steps for your own device, to tape by the phone before every video call.",
    why: "Most call trouble comes from light, sound, battery or Wi-Fi. A checklist written for your phone catches them before the call, so the time goes on the children.",
    prompts: [
      "I use a [phone or tablet, model if known] and the [video app]. On past calls [what went wrong]. Make me a five-line checklist, in big plain steps, for before a call.",
      "Add one line on what to do if the picture freezes during the call, and one on what to do if I can't hear them, for my [device].",
    ],
    checklist: [
      "It fits my own device and the app the family uses",
      "I can read it without my glasses on",
      "It covers light, sound, battery and Wi-Fi",
    ],
    placeholder: "1. Charge the tablet an hour before\n2. Sit in the front room, lamp in front of me\n3. Prop it up at eye level\n4. Volume up, headphones in...",
    feeds: 0,
  },
  "stay-close-to-the-grandkids/talk-about-what-they-love": {
    title: "Questions they'll love",
    goal: "A short note on what one grandchild loves, in plain words, with five open questions to try on calls.",
    why: "Knowing a little about their world, and asking questions that let them be the expert, turns a polite call into one they look forward to.",
    prompts: [
      "My grandchild is [age] and loves [interest]. I know [what you know]. Explain it in a few plain sentences, then give me five open questions they'd enjoy answering.",
      "Make two of the questions \"show me\" questions they could answer by holding something up to the camera.",
    ],
    checklist: [
      "No name, school or photo went into the chat",
      "Every question is open, not yes or no",
      "I'll let them correct anything the AI got wrong",
    ],
    placeholder: "Grandson, 6: dinosaurs, loves the long-necked ones\n1. If you had a pet dinosaur, which one?\n2. Can you show me your biggest dinosaur?...",
    feeds: 1,
  },
  "stay-close-to-the-grandkids/games-and-stories-from-far-away": {
    title: "A call game and a true story",
    goal: "One game that works on a video call for your grandchildren's ages, and one true story from your life told for a child.",
    why: "A game gives the call a shape, and a true story gives them something of you to keep. Writing your facts first stops the AI adding things that never happened.",
    prompts: [
      "Suggest a game for a [minutes]-minute video call with children aged [ages], using only [what's to hand]. Give simple rules and a version the youngest can win.",
      "Here are the true facts of a story from my life: [facts]. Shape it for a [age]-year-old, add nothing I didn't say, and end with a question for them.",
    ],
    checklist: [
      "The game works with each of us at our own end of the call",
      "Every detail in the story really happened",
      "The story ends with a question for the child",
    ],
    placeholder: "Game: Draw it in a minute (paper, pens)\nStory: the spring the river flooded the farm and we carried the hens upstairs...",
    feeds: 2,
  },
  "stay-close-to-the-grandkids/voice-notes-photos-and-little-surprises": {
    title: "A month of little surprises",
    goal: "Four small surprises, one a week, mixing voice notes, post and made-up pictures, checked against the parents' rules.",
    why: "Small things between calls keep you in their week. A plan in the diary means you keep going, and a check with the parents avoids the wrong gift or photo.",
    prompts: [
      "Plan one small surprise a week for a month for a [age]-year-old who loves [interests]. Mix voice notes, post and drawings. Keep the cost around [budget].",
      "Write a riddle for a [age]-year-old about [interest] that I can send as a voice note, with the answer for me.",
    ],
    checklist: [
      "No photos of the children are used without the parents' say-so",
      "Each surprise suits the child's age",
      "Anything with food, batteries or small parts is checked with the parents",
    ],
    placeholder: "Week 1: voice note riddle about horses\nWeek 2: postcard with a made-up picture of a horse in wellies\nWeek 3: ...",
    feeds: 3,
  },
  "stay-close-to-the-grandkids/keep-up-with-their-world": {
    title: "Their world in plain words",
    goal: "A short list of the words, games, shows or singers a grandchild mentions, each explained plainly, with one question to ask them.",
    why: "Knowing roughly what something is lets you ask a good question instead of nodding along. The list also reminds you what to check with the parents.",
    prompts: [
      "My grandchild, about [age], mentioned [word, game, show or singer] like this: [sentence]. Explain it plainly and suggest one question I could ask them about it.",
      "For [game or app], tell me what I should ask the parents about before I buy it or join it.",
    ],
    checklist: [
      "I'll ask my grandchild what it means to them, not just trust the AI",
      "Anything to buy or join is marked \"ask the parents\"",
      "There's nothing in it about their accounts or messages",
    ],
    placeholder: "\"Mid\" (grandson, 15): average, not very good. Ask: which film was NOT mid?\nBuilding game: ask parents about online chat...",
    feeds: 4,
  },
};

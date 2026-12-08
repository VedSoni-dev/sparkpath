import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_1: Record<string, Piece> = {
  "ai-on-your-phone/get-set-up-in-five-minutes": {
    title: "My setup notes and first asks",
    goal: "Note how you know your app is the real one, where its main buttons are, and three everyday questions you will ask it.",
    why: "Writing down how you checked the app makes it easy to help a friend do the same. Three real first asks, each with one detail, mean you'll open the app for something useful.",
    prompts: [
      "I'm new to my AI assistant app. I'd like help with [two or three parts of my week, like meals, my shop, school notes]. Suggest three short first questions I can copy, each with a blank for one detail.",
      "Here are my three first questions: [paste]. Make each one clearer and shorter, and keep my wording where you can.",
    ],
    checklist: [
      "I wrote how I checked the app was real (developer name or the company's own link)",
      "Each of my three asks is something I really do, with one real detail",
      "I tried one of them and kept or changed the answer",
    ],
    placeholder: "Real app: checked the developer name and used the link on the company's website.\n1. Dinner for four from what's in the fridge, nothing spicy...",
    feeds: 0,
  },
  "ai-on-your-phone/talk-instead-of-type": {
    title: "My out-loud asks and steering words",
    goal: "Write three requests you'd say out loud, need first and details after, plus the words you'll use to steer a long answer.",
    why: "Speaking is quicker when you already know how you'll phrase things. Having your own steering words ready, like 'shorter' or 'next step', keeps you in charge.",
    prompts: [
      "I want to use voice mode while I [cooking, cleaning, folding laundry]. Help me write three requests I could say out loud, each with what I need first and then the details.",
      "Give me a short list of phrases I can say to steer a spoken answer, like making it shorter or going one step at a time. Keep them under five words each.",
    ],
    checklist: [
      "Each request starts with what I need, then two or three details",
      "I have at least three steering phrases I'd say naturally",
      "I tried one request out loud and it worked without typing",
    ],
    placeholder: "1. Dinner for four in forty minutes: chicken, rice, spinach, nothing spicy.\nSteering: 'Shorter.' 'Next step.' 'Say that again.'",
    feeds: 1,
  },
  "ai-on-your-phone/point-your-camera-and-ask": {
    title: "My camera questions and checks",
    goal: "Write three photo-plus-question asks for things in your home, and the check you'll do before acting on each answer.",
    why: "The camera is most useful when you know what you're asking and how you'll check the answer. Writing the check down now means you won't skip it when a bill or label is in front of you.",
    prompts: [
      "I want to use my phone camera with my AI assistant for [things like bills, plants, labels, signs]. For each, write a short question to say with the photo and one way to check the answer.",
      "Here's my camera question: [paste]. Add a line asking it to read back the numbers or symbols it sees.",
    ],
    checklist: [
      "Each ask says what I want to know, not only 'what is this?'",
      "Each one has a check: read-back, compare with paper, or a person to ask",
      "I wrote what I cover before taking a photo of a bill or letter",
    ],
    placeholder: "Bill: cover account number first. 'Why is this higher than last month? List each charge you read.' Check: compare with paper.",
    feeds: 2,
  },
  "ai-on-your-phone/translate-on-the-spot": {
    title: "My translation phrases",
    goal: "Write a translation request for someone you really talk to, with the language, who it's for and the tone, plus your back-translation check.",
    why: "Translation goes better when the assistant knows who the words are for. Keeping a ready-made request and a check means you can write to family or customers with confidence.",
    prompts: [
      "I sometimes need to write to [relative, neighbour or customer] in [language]. Write a request I can reuse that says who they are, the tone I want, and asks for a back-translation.",
      "Translate this for [who it's for] in [language], [tone]: '[my message]'. Then translate it back into my language so I can check it.",
    ],
    checklist: [
      "My request names the language, the person and the tone",
      "I asked for a back-translation and read it",
      "I noted when I'd ask for an interpreter or official version instead",
    ],
    placeholder: "Translate into [language] for my husband's aunt, in her eighties. Warm and respectful. Then translate it back into English.",
    feeds: 3,
  },
  "ai-on-your-phone/what-to-keep-private": {
    title: "My privacy rules",
    goal: "Write your never-share list and the settings choices you made in your assistant app, in a few short lines you can follow.",
    why: "Rules you wrote yourself are easier to remember in a hurry. Knowing where your settings and delete button are means you can change your mind later.",
    prompts: [
      "Help me write five short privacy rules for using an AI assistant on my phone. I use it for [things I use it for]. Include what I'll never share and how I'll use placeholders.",
      "Explain in plain words what these settings in my assistant app probably mean: [copy the setting names]. Tell me what to check in the app's own help page.",
    ],
    checklist: [
      "My list names passwords, codes, card and ID numbers as never-share",
      "I wrote where to find history and delete in my own app",
      "There are no real account numbers, passwords or addresses in my notes",
    ],
    placeholder: "Never: passwords, codes, card or ID numbers.\nUse [child's name] and [address] instead.\nHistory and delete: Settings > ...",
    feeds: 4,
  },
};

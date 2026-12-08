import type { Piece } from "@/lib/types";

const C = "start-a-side-business-with-ai";

export const MAKES_EVERYDAY_5: Record<string, Piece> = {
  [`${C}/shape-the-idea`]: {
    title: "Your idea in one line, plus a test",
    goal: "Write one sentence that says what you sell, to whom and where, and one small test you will run with real people this week.",
    why: "A clear sentence keeps every later step focused. A small test tells you whether people will pay before you spend money on boxes, fabric or a logo.",
    prompts: [
      "I want to sell [what you make or do] from home to [who] in [area]. Interview me one question at a time before giving any opinion.",
      "From my answers, help me write one sentence that describes my business, and suggest one small test I could run this week with people I know.",
    ],
    checklist: [
      "My sentence names what I sell, who buys it and where",
      "My test is small, cheap and involves real people paying or booking",
      "I wrote down the questions only customers can answer",
    ],
    placeholder: "I make [what] for [who] in [area], ordered by [how].\nThis week's test: offer [small batch] to [people] by [day].",
    feeds: 0,
  },

  [`${C}/name-look-and-price-list`]: {
    title: "A checked name and a price list",
    goal: "Pick a name you have searched yourself and write a short price list built from your own costs and time.",
    why: "A name someone else already uses can force a rename later. Prices built on your real costs mean every order pays you for your time, not just the ingredients.",
    prompts: [
      "Give me 20 short, easy-to-say names for a home [type of business] in [area]. I'll check which ones are free myself.",
      "For [item], my costs are [materials], [packaging], [other], and it takes me [hours]. I want to earn [amount] an hour. Show the working and a rounded price.",
      "Lay these items and my prices out as a clear one-page menu with short descriptions: [paste items and prices].",
    ],
    checklist: [
      "I searched the name on maps, social apps and the local register",
      "Every price comes from costs and time I wrote down myself",
      "The list shows size or quantity next to each price",
    ],
    placeholder: "Name: [name] (checked on maps and socials)\n[Item], [size]: [price]\n[Item], [size]: [price]",
    feeds: 1,
  },

  [`${C}/a-simple-page-people-can-find`]: {
    title: "A short, true about blurb",
    goal: "Write a two- to four-line description for your page or listing that says what you sell, where, how to order and how much notice you need.",
    why: "New customers decide in seconds. A blurb with plain facts, and no claims you can't stand behind, answers their first questions and keeps your home address private.",
    prompts: [
      "Write a 3-line description for my [listing or page]. Facts: I sell [what] in [area], order by [how], [notice] notice, from [price]. Don't add claims I didn't give.",
      "Read this as a first-time customer and list anything you'd still need to ask: [paste blurb].",
    ],
    checklist: [
      "It says what, where, how to order and how much notice",
      "Every claim in it is true, and I deleted any the AI added",
      "It shows my area, not my home address",
    ],
    placeholder: "Home-[made/cooked/stitched] [what] for the [area] area. Order by [how], [notice] ahead. From [price].",
    feeds: 2,
  },

  [`${C}/talking-to-customers`]: {
    title: "Three customer reply templates",
    goal: "Write three ready replies: one for a common question, one for a booking or order confirmation, and one for a complaint.",
    why: "Most messages repeat. Ready replies in your own voice save time on busy days, and a calm complaint template stops you replying in a rush when you're tired or upset.",
    prompts: [
      "Draft a short, warm reply to the question customers ask me most: [question]. My facts: [prices, notice, delivery].",
      "Draft a complaint reply template: say sorry, offer [fix I can afford], say what happens next. No blame, under 60 words.",
    ],
    checklist: [
      "Each reply uses my real facts and leaves gaps like [date] to fill in",
      "The complaint reply says sorry and offers one fix I can afford",
      "I read them aloud and changed words I'd never say",
    ],
    placeholder: "Question reply: Hi [name], thanks for asking! ...\nConfirmation: ...\nComplaint: I'm sorry about ...",
    feeds: 3,
  },

  [`${C}/posts-that-bring-orders`]: {
    title: "Three posts for one real offer",
    goal: "Write an announcement, a reminder and a last-day post for one real offer, each saying what, by when and how to order.",
    why: "A short run of posts around one offer gives people a reason to order now. Clear details turn likes into messages, and your own photos keep it honest.",
    prompts: [
      "Offer: [item, size, price]. Order by [how] before [deadline], pickup or delivery on [date]. Write three short posts: announcement, reminder, last day. Plain, friendly, no hype.",
      "Suggest a plain poster background for this offer with space for my own photo. No food or product in it.",
    ],
    checklist: [
      "Each post says what, by when and how to order",
      "I plan to use my own photo of my own work",
      "I changed at least one line in each so it sounds like me",
    ],
    placeholder: "1. Announcement: [item] now open for orders...\n2. Reminder: ...\n3. Last day: ...",
    feeds: 4,
  },

  [`${C}/money-rules-and-honesty`]: {
    title: "Money sheet and rules checklist",
    goal: "Set up a plain money sheet and a short list of rules questions, with the official office you will check each answer with.",
    why: "Knowing what comes in and goes out shows if the business pays. Checking permits, food safety and tax with the official source protects you; an AI is not a lawyer or accountant.",
    prompts: [
      "Set up a sheet with columns for date, item, money in, money out and note, plus monthly totals. Explain the total formulas in plain words.",
      "I want to sell [what] from home in [town or region]. What kinds of rules might apply, and what should I ask the official office? Don't tell me the answers.",
    ],
    checklist: [
      "My sheet has no account numbers or bank statements in it",
      "Each rules question names the official office or site I'll check",
      "I only plan to post real reviews and true claims",
    ],
    placeholder: "Sheet columns: date | item | in | out | note\nQuestions for [office]: Do I need a permit for...?",
    feeds: 5,
  },
};

import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_4: Record<string, Piece> = {
  "run-the-house-with-ai/a-week-of-meals-in-minutes": {
    title: "This week's dinner plan",
    goal: "Five dinners built from what's in your fridge, with busy nights covered, allergy flags and a short shopping list.",
    why: "A plan made from your own fridge and your own week is one you will cook. The label flags keep allergies in view when the AI misses something.",
    prompts: [
      "Plan five dinners for [who's eating]. I have [what's in the fridge and cupboard]. [Busy nights] need to be under [minutes]. Avoid [allergies or dislikes].",
      "Mark CHECK LABEL next to any ingredient where shop-bought versions often contain [allergen]. Then give me a short shopping list for the gaps.",
      "Swap [dish] for something using [leftover], and show which meals use leftovers from earlier in the week.",
    ],
    checklist: [
      "Every dinner uses something I already have",
      "The quick meals land on my busy nights",
      "Allergy flags are marked, and I'll read each real packet before cooking",
    ],
    placeholder: "Mon: chicken and rice traybake (30 min)\nTue (busy): egg fried rice, uses Monday's rice\nWed: ...\nShopping: tinned tomatoes, ...",
    feeds: 0,
  },
  "run-the-house-with-ai/family-schedule-and-chores": {
    title: "Our week and chore chart",
    goal: "A one-page weekly schedule with the clashes sorted, plus a fair chore chart using roles and ages, not names.",
    why: "Seeing the week on one page shows the clashes before they happen. A chart with clear 'done' lines and rotated jobs gets followed instead of argued over.",
    prompts: [
      "Here's our week, using roles: [commitments with days and times]. Lay it out by day, mark clashes, and write ASK where a time is missing.",
      "Make a weekly chore chart for [roles and ages]. Chores: [list]. Rotate [least-liked jobs], keep [busy days] light, and add one line saying what 'done' means.",
    ],
    checklist: [
      "Every time matches the letter, email or rota it came from",
      "No full names, school names or addresses appear",
      "Unpleasant jobs rotate and busy days have lighter loads",
    ],
    placeholder: "Mon: me work 9-5, older child (12) football 5pm...\nChores: dishwasher, older child, Mon/Wed/Fri. Done = plates put away...",
    feeds: 1,
  },
  "run-the-house-with-ai/fix-it-from-a-photo": {
    title: "Our fix-it rules",
    goal: "A short list of stop rules for gas, electrics and water, plus your own way of asking the AI for safe troubleshooting steps.",
    why: "When something breaks, you want to know at once what's safe to try and when to call. Rules written calmly in advance beat guessing in a panic.",
    prompts: [
      "Help me write short stop rules for my home: what to do if I smell gas, see sparks or scorch marks, or find a leak I can't stop. Keep them to one line each.",
      "Write me a reusable prompt for describing a broken [appliance]: model number, symptom, error code, what I've tried, safe steps only, and when to stop.",
    ],
    checklist: [
      "Gas, electrics and water each have a clear stop rule",
      "I know where my main water valve and fuse box are",
      "My prompt asks for safe steps only and a point to call a professional",
    ],
    placeholder: "Gas smell: leave, no switches, call the gas emergency line from outside.\nSparks or burning: ...\nMy fix-it prompt: ...",
    feeds: 2,
  },
  "run-the-house-with-ai/compare-before-you-buy": {
    title: "My before-I-buy checklist",
    goal: "A reusable checklist for bigger purchases: needs, budget, deal-breaker, what to compare, and how to read the reviews.",
    why: "Writing your needs before you look keeps the advert from choosing for you. A review routine helps you spot what's worth reading and what isn't.",
    prompts: [
      "I'm buying a [item] for [use]. Budget: [amount]. Must-haves: [list]. Deal-breaker: [one thing]. Make a comparison table and questions to check on each listing.",
      "Here are reviews for [product]: [paste]. Group repeated complaints, list vague ones, and tell me what these can't tell me.",
    ],
    checklist: [
      "My needs and deal-breaker are written before I compare",
      "Specs and prices come from the maker's or shop's page, not the AI",
      "I read the detailed reviews, not just the star average",
    ],
    placeholder: "Item: kettle. Must fit under the cupboard. Must-haves: quiet...\nDeal-breaker: ...\nReview check: ...",
    feeds: 3,
  },
  "run-the-house-with-ai/forms-letters-and-fine-print": {
    title: "Bills and letters cheat sheet",
    goal: "A one-page guide to reading your regular bills and letters: what to cover up, the five questions to ask, and who to call.",
    why: "Bills and school letters keep coming. A cheat sheet means you always cover the numbers first, ask the same clear questions, and know the trusted contact for each.",
    prompts: [
      "I've removed my details. Explain this part of my [bill or letter] in plain words: [paste]. What do I need to do, by when, what does it cost, and what if I don't?",
      "Help me make a cheat sheet listing my regular bills and letters, what each one usually asks of me, and where to find the trusted contact for each.",
    ],
    checklist: [
      "It says what to cover before sharing anything with AI",
      "No account numbers, passwords or children's details are on it",
      "Each bill lists a trusted contact from a real bill or official site",
    ],
    placeholder: "Before sharing: cover names, numbers, addresses.\nAsk: what, what to do, by when, cost, what if not.\nElectricity: number on real bill...",
    feeds: 4,
  },
};

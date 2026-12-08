import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_4: Record<string, Capstone> = {
  "run-the-house-with-ai": {
    name: "a family home binder",
    kind: "project",
    hook: "Leave with one document for the kitchen drawer or the family phone: this week's meals, the schedule and chores, fix-it rules, a buying checklist and a bills cheat sheet.",
    goals: [
      "Plan meals and a fair family week with AI, checked against real life",
      "Know what to try at home and when to stop and call a professional",
      "Read bills, letters and reviews without sharing private numbers",
    ],
    brief: [
      "You'll put together one document the whole household can use. Each section comes from something you made in this course, tidied up and checked: a dinner plan, a week on one page with a chore chart, stop rules for gas, electrics and water, a buying checklist and a cheat sheet for bills and letters.",
      "AI helps you draft each part quickly. Your job is the checking: times against the school letter, allergies against the real packets, prices against the shop's page, and dates against the original bill.",
      "Keep it private and practical. Use roles instead of children's names, and leave out account numbers, passwords, addresses and dates of birth. A binder you can stick on the fridge or share with a partner is the goal.",
    ],
    bar: [
      { label: "Weak fix-it rule", text: "\"Be careful with gas.\"" },
      { label: "Strong fix-it rule", text: "\"Smell gas: don't touch switches, leave the house, call the gas emergency line from outside.\"" },
    ],
    stages: [
      {
        title: "This week's meals",
        goal: "Five dinners from what you have, quick meals on busy nights, allergy flags and a short shopping list.",
        why: "A plan built on your fridge and your week is one you'll cook. Label flags keep allergies visible.",
        prompts: [
          "Plan five dinners for [who's eating] using [what I have]. [Busy nights] under [minutes]. Avoid [allergies or dislikes] and mark CHECK LABEL where needed.",
          "Turn this plan into a shopping list grouped by aisle, only for things I don't already have: [paste plan].",
        ],
        checklist: [
          "The quick meals fall on the busy nights",
          "Allergy flags are marked and I'll read the real packets",
          "The shopping list is short and only covers gaps",
        ],
        placeholder: "Mon: traybake chicken (30 min)\nTue (busy): egg fried rice...\nShopping: ...",
      },
      {
        title: "Our week and chores",
        goal: "A one-page week with clashes sorted, and a chore chart that rotates the least-liked jobs.",
        why: "Most family stress happens at the handovers. Seeing them in advance, and sharing the jobs fairly, heads it off.",
        prompts: [
          "Lay out our week by day using roles: [commitments]. Mark clashes and write ASK where a time is missing.",
          "Make a chore chart for [roles and ages] with [chores]. Rotate [jobs] weekly and keep [busy days] light. Add what 'done' means for each.",
        ],
        checklist: [
          "Every time matches the original letter or email",
          "Roles and ages only, no names, schools or addresses",
          "The family has seen it and swapped what they wanted",
        ],
      },
      {
        title: "Fix-it rules",
        goal: "Stop rules for gas, electrics and water, where the main valve and fuse box are, and your prompt for safe troubleshooting.",
        why: "Rules written calmly beat guessing in a panic. The AI can't see your home, so the stop rules come first.",
        prompts: [
          "Help me write one-line stop rules for a gas smell, sparks or burning, and a leak I can't stop, saying who to call for each.",
          "Write a reusable prompt for describing a broken appliance: model number, symptom, error code, what I tried, safe steps only, and when to stop.",
        ],
        checklist: [
          "Gas, electrics and water each have a clear stop rule",
          "It says where the main water valve and fuse box are",
          "The prompt asks for safe steps and a point to call a professional",
        ],
      },
      {
        title: "Before we buy",
        goal: "A short checklist for bigger purchases: needs, budget, deal-breaker, what to compare and how to read reviews.",
        why: "Writing needs first keeps the advert from deciding for you, and a review routine stops a burst of empty five-star ratings from fooling you.",
        prompts: [
          "Turn my buying notes into a short checklist I can reuse: needs, budget, one deal-breaker, what to compare, and what to check on the shop's page. [paste notes]",
        ],
        checklist: [
          "Needs and a deal-breaker come before comparing",
          "It says to check specs and prices on the official page",
        ],
      },
      {
        title: "Bills and letters cheat sheet",
        goal: "What to cover before sharing, the five questions to ask, and the trusted contact for each regular bill or letter.",
        why: "Bills and forms keep coming. A cheat sheet keeps your numbers private and sends you to the right person to confirm.",
        prompts: [
          "Make a cheat sheet for my regular bills and letters: [types, like energy, water, phone, school]. For each, what it usually asks of me and where to find the trusted contact.",
          "Add a short scam check: the warning signs in a fake bill message and what to do instead of clicking.",
        ],
        checklist: [
          "No account numbers, passwords or children's details anywhere",
          "Contacts come from real bills or official sites I typed in myself",
          "It includes the scam check",
        ],
      },
    ],
    rubric: [
      "Someone else in the house could pick it up and use it without asking me.",
      "Every time, price and date has been checked against the original source.",
      "The stop rules for gas, electrics and water are clear enough to follow under pressure.",
      "It holds no account numbers, passwords, addresses or children's personal details.",
    ],
    recap: [
      "Give the AI your real ingredients, week and needs, and check what it gives back against the source.",
      "Gas, electrics and water have stop rules that win over any chat.",
      "Cover private numbers before sharing, and confirm money questions with the official contact.",
    ],
    tryIt: "Print the binder or pin it in the family chat, and set a date next month to update the meal plan and chores.",
    badge: "Home Runner",
  },
};

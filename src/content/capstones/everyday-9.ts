import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_9: Record<string, Capstone> = {
  "make-time-for-your-hobbies": {
    name: "a 30-day hobby plan",
    kind: "project",
    hook: "Leave with one page that gets your hobby out of the closet: a goal for the month, a starter project with a checked plan, a gear list on a budget, a weekly schedule and a post to share the result.",
    goals: [
      "Turn a hobby you never get to into a 30-day goal with a first step",
      "Plan a starter project and gear list, checking every number and price yourself",
      "Fit practice into your real week and share the result honestly",
    ],
    brief: [
      "You'll build one plan for the next 30 days of a hobby you care about: woodworking, guitar, fishing, smoking meat, running, gardening, or your own. Each section comes from something you made in this course, tidied up and checked.",
      "AI drafts quickly. Your job is the checking. Measurements and cut lists from AI must be double-checked by you before you cut anything, product details confirmed on the real listing, and health or safety numbers taken from a doctor, a manual or an official source.",
      "Keep it real and small enough to finish. A starter project you complete in the month beats a big one you never start, and a schedule with three short sessions you keep beats one with seven you skip. At the end, share what you made, in your own words.",
    ],
    bar: [
      { label: "Weak goal", text: "\"Get better at woodworking.\"" },
      { label: "Strong goal", text: "\"Build one cedar planter box by the end of the month, using only the circular saw and drill I already own.\"" },
    ],
    stages: [
      {
        title: "Goal and first steps",
        goal: "One goal you can reach in 30 days, your starting point, your weekly time, and the first three things to learn.",
        why: "A clear month-long goal gives every other part of the plan something to aim at.",
        prompts: [
          "I want to get better at [hobby]. I can already [what you can do] and have about [minutes] a week. Suggest one 30-day goal and the first three things to learn.",
          "Quiz me with three questions on [first skill], and tell me which parts I should learn by watching someone instead of reading.",
        ],
        checklist: [
          "The goal is specific and could be finished in a month",
          "It fits the time I really have",
          "I know where I'll learn the hands-on parts",
        ],
        placeholder: "Goal: play one campfire song start to finish by [date].\nNow: two chords. Time: 20 min, 4 nights.\nFirst steps: ...",
      },
      {
        title: "Starter project and materials",
        goal: "A small project that serves the goal, with its finished size, materials list, cut list or ingredient list, and steps, all checked by you.",
        why: "A real project gives practice a purpose. Checking every number on paper first saves materials and a second trip to the store.",
        prompts: [
          "Plan a [starter project] about [size] from [material and real thickness]. I have [tools]. Give materials, a cut list showing how you got each length, and steps in order.",
          "List every assumption you made, like board sizes, joints and saw cuts, so I can check them.",
        ],
        checklist: [
          "I've double-checked every measurement and cut list myself",
          "It uses tools I own or can borrow",
          "Anything carrying a person's weight follows a tested plan or a pro",
        ],
      },
      {
        title: "Gear shortlist and budget",
        goal: "What you already own, what you still need, a budget, the features that matter, and up to three options to confirm.",
        why: "A short list and a fixed budget stop gear research from eating the month.",
        prompts: [
          "For [hobby] and [starter project], I own [gear]. Budget: [amount]. What do I still need, which features matter, and what can I skip for now?",
          "Turn this into a shortlist of up to three options and mark anything I should confirm on the maker's or store's page.",
        ],
        checklist: [
          "It starts from what I already own",
          "The total fits my budget",
          "Models, prices and specs are confirmed on the real listing",
        ],
      },
      {
        title: "Weekly practice schedule",
        goal: "Four weeks of short sessions in your real free slots, one focus each, with a one-line log and a check-in after two weeks.",
        why: "Practice that fits your week is practice that happens. The log tells you and the AI what to change.",
        prompts: [
          "My week: [work, kids' activities, busy nights]. I'm free [days and minutes]. Build a 4-week plan toward [goal], one focus per session, building up slowly.",
          "Add a one-line log format and a day in week 2 to paste the log back in and adjust.",
        ],
        checklist: [
          "Every session fits a slot that's really free",
          "Each session has one focus",
          "Physical hobbies build up slowly, and health questions go to my doctor",
        ],
      },
      {
        title: "Share the result",
        goal: "A short post or family message about what you made, caught, cooked or played, written from your notes, with a checked photo.",
        why: "Finishing and sharing makes the month count, and gets you tips from others who do the same thing.",
        prompts: [
          "Here are my notes about the month: [what I made, how long, what went wrong, what I'd do next]. Write two short posts in my words, no hype.",
          "Give me a quick photo check: what to look for in the background and how to see if location is attached.",
        ],
        checklist: [
          "It sounds like me and says one real thing about the month",
          "The photo shows no address, plate, school or exact spot",
          "If AI helped with words or images, the post says so",
        ],
      },
    ],
    rubric: [
      "The goal is specific and finishable in 30 days, and every part of the plan points at it.",
      "Every measurement, cut list, price and spec has been checked by me against a real source.",
      "The schedule fits my real week, with short sessions I can keep.",
      "The post sounds like me and gives away no private details about my home or kids.",
    ],
    recap: [
      "Give the AI your starting point, real time and real sizes, and ask it to show its working.",
      "Double-check every measurement, cut list, price and safety number yourself.",
      "Small, finishable goals and short sessions in real slots are what get done.",
    ],
    tryIt: "Put the first practice session and the project's shopping trip in your calendar today, and set a reminder for day 30 to share what you made.",
    badge: "Hobby Back On",
  },
};

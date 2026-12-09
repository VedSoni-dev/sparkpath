import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_8: Record<string, Capstone> = {
  "coach-plan-and-play": {
    name: "a family playbook for the season",
    kind: "project",
    hook: "Leave with one playbook for the next few months: weekend plans, a practice plan for the team, a road trip plan, a homework routine and a few homemade stories and games.",
    goals: [
      "Plan weekends, practices and trips with AI around your family's real limits",
      "Set up homework help that teaches instead of answering",
      "Check every time, price, rule and story before it reaches the kids",
    ],
    brief: [
      "You'll put together one playbook you can keep on your phone or print for the fridge. Each section starts from something you made in this course: a weekend plan with a rainy backup, a practice plan, a day plan for a long drive, a homework routine with a tutor prompt, and a few stories and games your kids helped invent.",
      "AI drafts each part quickly. Your job is the checking: hours and prices on each place's own page, routes in a live map, league rules for safety calls, the school's rules on AI, and a skim of every story before bedtime.",
      "Keep it private. Use roles and rough ages instead of names, and leave out schools, addresses, medical details and anything about the kids on your team. The goal is a playbook a partner, a grandparent or a babysitter could pick up and use.",
    ],
    bar: [
      { label: "Weak weekend plan", text: "\"Go somewhere fun Saturday.\"" },
      { label: "Strong weekend plan", text: "\"9:30 farm (checked: open, card only), picnic at noon, bike trail at 2. Rain plan: fort and baking. About $55.\"" },
    ],
    stages: [
      {
        title: "Weekend plans",
        goal: "Two weekend plans built on one want from each person, with a budget, times, a rainy backup and checked places.",
        why: "Two ready plans mean Friday night isn't spent deciding. Each one has a backup, so weather doesn't wreck it.",
        prompts: [
          "Plan two Saturdays for [roles and rough ages]. Budget about [amount] each, under [minutes] drive, home by [time]. Wants: [one per person]. Kinds of outings, not venues.",
          "For each plan, add a rainy backup using [what we have at home], and a list of what I need to check before we go.",
        ],
        checklist: [
          "Each person's want appears in at least one plan",
          "Hours and prices are checked on each place's own page",
          "Each plan has a rainy backup",
        ],
        placeholder: "Plan A: farm morning, picnic, bike trail. Rain: fort + baking\nPlan B: ...",
      },
      {
        title: "Practice plan for the team",
        goal: "A timed practice plan for your team's ages and gear, plus a short start-of-season note to parents.",
        why: "A plan on the clipboard keeps every kid moving. A clear note to parents heads off a season of repeated questions.",
        prompts: [
          "Practice plan for [sport], [number] kids aged [ages], [minutes] long, with [gear]. Focus on [problem]. Small games, timed parts, easier and harder versions.",
          "Write a friendly start-of-season note to parents: practice times [times], what to bring [items], and to message me privately about medical needs. Under 150 words.",
        ],
        checklist: [
          "No players' names or medical details went into the chat",
          "Safety calls point to the league's rules and a medical professional",
          "Every kid is moving in every part of practice",
        ],
      },
      {
        title: "Road trip plan",
        goal: "A day plan for your next long drive with stops, snacks, car games and a check-before-we-go list.",
        why: "A rested driver and planned stops make the day safer and calmer. The check list catches what the AI can't know.",
        prompts: [
          "Day plan for a [hours]-hour drive leaving at [time] with [roles and ages]. Usual trouble: [problem]. Stops about every two hours, snacks, five no-screen car games.",
          "Make a short check list for the night before: route and closures, stop hours, car basics, car seats, and anything else I should confirm at the real source.",
        ],
        checklist: [
          "There's a real break at least every couple of hours",
          "Route and stops are checked in a live map or on official pages",
          "Brakes, car seats and medicine questions go to a mechanic, the manual or a pharmacist",
        ],
      },
      {
        title: "Homework routine",
        goal: "A saved tutor prompt and a short routine for homework nights: when, where, how the AI is used, and how answers get checked.",
        why: "A routine and a ready prompt keep the AI teaching instead of answering, and keep homework night calmer.",
        prompts: [
          "Write a tutor prompt for a [grade] student: explain with a simple example, use the class method I paste in, ask one question at a time, never give the final answer.",
          "Help me write a short homework routine for [roles and ages]: time, place, try alone first, when to use the AI, how we check.",
        ],
        checklist: [
          "The prompt asks questions instead of giving answers",
          "It fits the school's rules on AI",
          "Answers get checked against the book, a calculator or the teacher",
        ],
      },
      {
        title: "Stories and games",
        goal: "Three story seeds your kids picked, one finished bedtime story, and two homemade games for rainy days.",
        why: "Stories and games your kids helped invent are the part of the playbook they'll ask for again.",
        prompts: [
          "A [minutes]-minute bedtime story for a [age]-year-old: [hero], [place], [problem]. Calm, a little funny, happy ending, nothing scary.",
          "Make up two indoor games for kids aged [ages] using [what we have], each about [minutes] long, with house rules for [space].",
        ],
        checklist: [
          "I read every story and game first and changed what didn't fit",
          "Heroes are made up or nicknames, with no full names or schools",
          "Each game has house rules for safety",
        ],
        placeholder: "Seeds: shy badger / lighthouse / lost key; robot / ship / lost cat...\nGame 1: treasure hunt...",
      },
    ],
    rubric: [
      "A partner, grandparent or babysitter could pick it up and use it without asking me.",
      "Every time, price, route and rule has been checked against the real source.",
      "Safety calls (head knocks, car seats, brakes, medicine) point to the right person or official source.",
      "It holds no children's names, schools, addresses or medical details.",
    ],
    recap: [
      "Give the AI the real limits: who, ages, budget, time, gear and what usually goes wrong.",
      "Use the AI for ideas and shape, and check facts and safety at the real source.",
      "Keep kids' details out of the chat, and let them help shape the stories and plans.",
    ],
    tryIt: "Share the playbook with whoever else looks after the kids, and set a date to update the weekend plans and practice plan next month.",
    badge: "Family Playbook",
  },
};

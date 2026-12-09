import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_8: Record<string, Piece> = {
  "coach-plan-and-play/a-weekend-everyone-wants": {
    title: "This weekend's plan",
    goal: "A Saturday plan built on one want from each person, with a budget, times, a rainy backup and every place checked.",
    why: "A plan built around what each person wants gets fewer complaints. A backup made in advance saves the afternoon when the weather turns.",
    prompts: [
      "Plan a Saturday for [who's going, by role and rough age]. Budget about [amount], under [minutes] drive, home by [time]. Wants: [one per person]. Forecast: [weather].",
      "Give me kinds of outings, not specific venues. Then add a rainy backup using [what we have at home].",
    ],
    checklist: [
      "Each person's want is in the plan",
      "Hours and prices are checked on each place's own page",
      "There's a rainy backup and some slack in the day",
    ],
    placeholder: "9:30 petting farm (checked: open, card only)\n12:00 picnic at the park\n2:00 bike trail\nRain plan: cardboard fort + baking...",
    feeds: 0,
  },
  "coach-plan-and-play/coach-a-kids-team": {
    title: "Next practice plan",
    goal: "A timed practice plan for your team's ages, numbers and gear, aimed at the one thing they keep getting wrong.",
    why: "Walking onto the field with a plan means less standing around and more touches for every kid. Aiming it at one problem makes each practice count.",
    prompts: [
      "Practice plan for [sport], [number] kids aged [ages], [minutes] long. Gear: [equipment]. They keep [problem]. Timed parts, small games, no long lines.",
      "Add an easier and a harder version of each part, and say what to do with an odd number of kids.",
    ],
    checklist: [
      "Every part has a time and no one stands in a long line",
      "It works on the one problem I named",
      "No players' names or medical details went into the chat",
    ],
    placeholder: "0-10 warm-up: tag with a ball each\n10-25 zone game (spread out)\n25-50 3 v 3 small goals\n50-60 cool-down + one thing we did well...",
    feeds: 1,
  },
  "coach-plan-and-play/road-trips-and-family-travel": {
    title: "Our road trip day plan",
    goal: "A day plan for a long drive with leaving time, timed stops, snacks, car games and a short check-before-we-go list.",
    why: "Planned stops keep the driver rested and the kids calmer. A short check list catches closed roads and wrong hours before you're on the highway.",
    prompts: [
      "Day plan for a [hours]-hour drive, leaving at [time]. In the car: [roles and ages]. Usual trouble: [carsickness, boredom, etc.]. Stops about every two hours.",
      "Add snacks that won't make a mess, five no-screen car games for [ages], and a list of what I should check before we leave.",
    ],
    checklist: [
      "There's a real break at least every couple of hours",
      "Route, closures and stop hours are checked in a live map or on official pages",
      "Car seats, medicine and documents are checked with the real source",
    ],
    placeholder: "8:00 leave\n10:00 stop: playground + snack\n12:15 lunch stop (checked open)\nCar games: I spy, 20 questions...",
    feeds: 2,
  },
  "coach-plan-and-play/homework-help-without-doing-it": {
    title: "Our homework tutor prompt",
    goal: "A saved tutor prompt for homework nights, plus a short routine: when, where, how to use the AI, and how to check.",
    why: "A ready prompt stops homework night from turning into 'just ask the AI for the answer'. A routine makes it calmer for both of you.",
    prompts: [
      "Act as a patient tutor for a [grade] student on [topic]. Use this method: [worked example]. Explain with a simple example, ask one question at a time, never give the answer.",
      "Help me write a short homework routine for [roles and ages]: when, where, what to do first, when to use the AI, and how we check the answers.",
    ],
    checklist: [
      "The prompt says to ask questions and not give answers",
      "It matches the school's rules on AI",
      "No child's name or school name is in the prompt",
    ],
    placeholder: "Tutor prompt: Act as a patient tutor for a 5th grader...\nRoutine: 5:30 snack, 5:45 kitchen table, try alone first...",
    feeds: 3,
  },
  "coach-plan-and-play/bedtime-stories-and-made-up-games": {
    title: "Our story and game starters",
    goal: "A story prompt your kid fills in with a hero, a place and a problem, plus two homemade games for rainy days.",
    why: "With a prompt ready, story night takes a minute to start and still belongs to your kid. Two games in your pocket save a wet afternoon.",
    prompts: [
      "A [minutes]-minute bedtime story for a [age]-year-old about [hero] in [place] who has to [problem]. Calm, a little funny, happy ending, nothing scary.",
      "Make up a game for kids aged [ages] in [space], using [what we have], about [minutes] long. Rules short enough to explain in a minute. No [running, climbing].",
    ],
    checklist: [
      "I skimmed the story and game first and changed anything I didn't like",
      "The hero is made up or a nickname, with no real full names or schools",
      "The game's house rules keep it safe for our space",
    ],
    placeholder: "Story: shy badger, lighthouse, lost key, 5 min, calm\nGame 1: living room treasure hunt, 8 clues...\nGame 2: ...",
    feeds: 4,
  },
};

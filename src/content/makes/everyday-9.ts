import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_9: Record<string, Piece> = {
  "make-time-for-your-hobbies/learn-a-new-skill-fast": {
    title: "My hobby goal and first steps",
    goal: "One clear 30-day goal for your hobby, your starting point, your weekly time, and the first three things to learn, with a self-quiz.",
    why: "A big hobby stalls when you don't know where to start. A goal you can reach in a month and three small first steps turn 'someday' into this week.",
    prompts: [
      "I want to get better at [hobby]. I can already [what you can do]. I have about [minutes] a week. Suggest one goal I could reach in 30 days and the first three things to learn.",
      "Quiz me with three questions on [first skill], and tell me the most common beginner mistake. Then say what I should learn from a video or a real person instead of text.",
    ],
    checklist: [
      "The goal is something I could finish in about a month",
      "It fits the time I really have each week",
      "I know which parts to learn by watching a real person",
    ],
    placeholder: "Hobby: guitar. Now: two chords. Time: 20 min, 4 nights.\n30-day goal: play one campfire song start to finish.\nFirst steps: ...",
    feeds: 0,
  },
  "make-time-for-your-hobbies/plans-and-cut-lists-for-a-build": {
    title: "Starter project plan and cut list",
    goal: "A small starter project with its finished size, materials list, cut list with the working shown, and build steps, all checked by you.",
    why: "A first project you can finish in a weekend or two builds skill fast. Checking every number on paper first saves wood, money and a trip back to the store.",
    prompts: [
      "Plan a [project] about [finished size] from [material and real thickness]. I have [tools]. Give a materials list, a cut list showing how you got each length, and the steps in order.",
      "List every assumption you made about board sizes, joints and saw cuts, so I can check them before I buy anything.",
    ],
    checklist: [
      "I've checked every length myself and allowed for saw cuts and bad ends",
      "The plan only uses tools I own or can borrow",
      "Nothing in it holds a person's weight without a tested plan or a pro",
    ],
    placeholder: "Project: cedar planter, 24 x 12 x 12 in outside.\nCut list: sides 2 @ 24 in, ends 2 @ ...\nChecked: ...",
    feeds: 1,
  },
  "make-time-for-your-hobbies/gear-research-without-the-rabbit-hole": {
    title: "Gear shortlist with a budget",
    goal: "What you need for the hobby, what you already own, a budget, the features to compare, and a shortlist of up to three options to confirm.",
    why: "Gear research can eat the time meant for the hobby. A written budget and three options let you decide in one evening and get back to doing the thing.",
    prompts: [
      "For [hobby], I'll use it for [how and how often]. I already own [gear]. My budget is [amount]. What are the three features that matter, and what do beginners overspend on?",
      "Give me a shortlist of up to three types or models to check. Mark anything you're not sure is current so I can confirm it on the maker's page.",
    ],
    checklist: [
      "It starts from what I already own",
      "The total stays inside my budget",
      "Every model, price and spec is confirmed on the real listing, not the AI",
    ],
    placeholder: "Own: kettle grill. Need: probe thermometer, chimney starter.\nBudget: ...\nShortlist: ...",
    feeds: 2,
  },
  "make-time-for-your-hobbies/practice-plans-that-stick": {
    title: "My weekly practice schedule",
    goal: "A four-week practice plan built around your real week, with short sessions, one focus each, and a one-line log for every session.",
    why: "A plan that fits the gaps in your week is one you'll keep. A short log shows what's working and gives the AI something real to adjust.",
    prompts: [
      "My week: [work, kids' activities, busy nights]. I can practise [hobby] on [days and minutes]. Build a 4-week plan with one focus per session and small steps up each week.",
      "Here's my log from the last two weeks: [paste]. What's improving, what's stuck, which sessions do I skip, and what should I change?",
    ],
    checklist: [
      "Every session fits a slot that's really free",
      "Each session has one focus I can finish in the time",
      "It builds up slowly, and health questions go to my doctor",
    ],
    placeholder: "Tue 20 min: chord changes G-C\nThu 20 min: verse, slow\nSun 40 min: whole song\nLog: date, what, how it went",
    feeds: 3,
  },
  "make-time-for-your-hobbies/share-what-you-made": {
    title: "A post about what I made",
    goal: "A short post or note about your finished project, catch, cook or song, written from your own notes, with a photo checked for private details.",
    why: "Sharing what you made, honestly, closes the loop and gets you tips from people who do the same thing. A checked photo keeps your home and your kids private.",
    prompts: [
      "Here are my notes about [what I made or did]: [what, how long, what went wrong]. Write two short captions that keep my words and skip the hype.",
      "Give me a quick checklist for my photo before I post: what to look for in the background and how to check if the location is attached.",
    ],
    checklist: [
      "It sounds like me and says one real thing about making it",
      "The photo shows no address, plate, school or exact location",
      "If AI helped with the words or image, the post says so",
    ],
    placeholder: "First planter box. Cedar, about four hours, two of them fixing a cut I measured wrong. The tomatoes don't care.",
    feeds: 4,
  },
};

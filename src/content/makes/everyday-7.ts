import type { Piece } from "@/lib/types";

const C = "fix-it-build-it-keep-it-running";

export const MAKES_EVERYDAY_7: Record<string, Piece> = {
  [`${C}/diagnose-it-from-a-photo-or-sound`]: {
    title: "Problem log",
    goal: "A short log of what's wrong around the house and car: the symptom, when it happens, the AI's ranked causes, and DIY, watch or call a pro.",
    why: "Writing the symptom down clearly gets you better answers from the AI and a faster start from a mechanic or plumber. The status column keeps safety calls from slipping.",
    prompts: [
      "Here's a problem: [what it is], [what it's doing], [when it happens], started [when], I've tried [what]. List likely causes, most likely first, and which mean stop and call a pro.",
      "Turn these notes into one log row each: item, symptom, when, likely cause, status (DIY, watch, call a pro). [paste notes]",
    ],
    checklist: [
      "Each problem says when it happens and when it started",
      "Each has a status, and anything gas, electrical, structural or brakes says call a pro",
      "Photos are named so I can show them to whoever fixes it",
    ],
    placeholder: "Car: click front left, tight turns only, since March. Likely CV joint. Status: call a pro\nKitchen faucet: drips when off. Likely cartridge. Status: DIY",
    feeds: 0,
  },
  [`${C}/plan-a-weekend-project`]: {
    title: "Weekend project plan",
    goal: "One project planned for a real weekend: steps in order, materials, a checked cut list, tools, and what usually goes wrong.",
    why: "A plan built from your measurements and your tools is one you can finish. Checking the cut list yourself saves the second trip to the store.",
    prompts: [
      "Plan [project], [size], using [material]. I have [tools], I've built [experience], I have [time]. Give steps in order, materials, a cut list from [board length] boards, and common mistakes.",
      "Show the sum for each board in the cut list, and list any tools or hardware I still need to buy.",
    ],
    checklist: [
      "I re-added the cut list with my own measurements",
      "The steps fit the time I really have, with drying time counted",
      "I checked whether it needs a permit or a pro before buying",
    ],
    placeholder: "Raised bed 4x8 ft, cedar. Cut list: board 1: 8 ft side. Board 2: 8 ft side. Board 3: two 4 ft ends...",
    feeds: 1,
  },
  [`${C}/car-care-without-the-runaround`]: {
    title: "Car upkeep sheet",
    goal: "What your car needs next from the owner's manual schedule, the checks you do yourself, and questions for the shop.",
    why: "With the maker's schedule on one page, any quote is easy to check. The questions let you ask the shop about extras without guessing.",
    prompts: [
      "My car: [year and model], [mileage]. Here's the manual's schedule: [paste]. List what's due now, what's next and at what mileage, and checks I can do myself monthly.",
      "Here are the items on my quote: [items]. Sort them into due per schedule, not listed yet, or depends on inspection, and give me questions to ask.",
    ],
    checklist: [
      "Every due item matches the owner's manual schedule",
      "No VIN, plate number or address is in the sheet or the chat",
      "Brakes, steering and warning lights are marked for a mechanic",
    ],
    placeholder: "Due now (62,000): oil change, tire rotation\nNext: cabin filter (check by date)\nMonthly: tire pressure to door sticker, washer fluid...",
    feeds: 2,
  },
  [`${C}/read-the-manual-for-you`]: {
    title: "Manual maintenance list",
    goal: "A plain-English maintenance list for one or two things you own, taken only from their manuals, with the section for each item.",
    why: "Your model's manual beats a typical answer. Naming the section makes every item easy to check, and its 'qualified technician' lines show what to hand off.",
    prompts: [
      "Here's the maintenance section for my [item and model]: [paste]. Using only this text, list each task, how often, and the section. Write 'not in the manual' for anything else.",
      "From the same text, list anything it says must be done by a qualified or licensed technician.",
    ],
    checklist: [
      "The manual came from the maker's site or the original paper copy",
      "Every task names its section, and I spot-checked two of them",
      "Jobs the manual hands to a technician are marked for a pro",
    ],
    placeholder: "Water heater (model on tank label): check relief valve yearly ('Care and Maintenance'). Anode check: qualified service person...",
    feeds: 3,
  },
  [`${C}/know-when-to-call-a-pro`]: {
    title: "Call-a-pro list",
    goal: "Which jobs in your house and car go to a licensed pro, who to call for each, and the questions to ask before hiring.",
    why: "Deciding calmly beats deciding in a hurry. A list of trades, emergency numbers and hiring questions means the right call is ready when something goes wrong.",
    prompts: [
      "Make a call-a-pro list for my home and car: [jobs and problems]. For each, say which trade handles it (electrician, plumber, gas tech, mechanic, roofer) and why it's not DIY.",
      "Write questions to ask any contractor before hiring, covering license, insurance, permit, written estimate, what's not included and warranty.",
    ],
    checklist: [
      "Gas, electrical, structural, roof and brake jobs all point to a licensed pro",
      "Emergency numbers come from my utility bills or official sites",
      "It reminds me to check licenses on the state or local board's website",
    ],
    placeholder: "Gas smell: leave, call gas utility emergency line from outside\nBreaker keeps tripping: electrician\nBrakes grinding: mechanic...",
    feeds: 4,
  },
};

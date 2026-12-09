import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_7: Record<string, Capstone> = {
  "fix-it-build-it-keep-it-running": {
    name: "a home and car upkeep plan",
    kind: "project",
    hook: "Leave with one plan for the garage wall or your phone: what's wrong now, a project ready to build, the car's schedule, a seasonal checklist, and who to call when it's not yours to fix.",
    goals: [
      "Turn symptoms, manuals and quotes into a plan you can check against the source",
      "Plan projects and upkeep that fit your real tools, time and weekends",
      "Know which jobs go to a licensed pro, and how to hire one well",
    ],
    brief: [
      "You'll put together one upkeep plan for your house and car. Each part comes from something you made in this course: a problem log, a weekend project with a parts and tools list, the car's schedule, a seasonal home checklist from your manuals, and a call-a-pro list.",
      "AI does the drafting and the sorting. Your job is the checking: the cut list against your tape measure, the car schedule against the owner's manual, each maintenance task against its section, and every license against the official board.",
      "Keep it practical and private. Leave out your VIN, plate number, address and account numbers. Gas, electrical, structural, roof and brake work always point to a licensed pro, whatever a chat says.",
    ],
    bar: [
      { label: "Weak checklist line", text: "\"Fall: check the furnace.\"" },
      { label: "Strong checklist line", text: "\"October: swap furnace filter (size on the old filter's frame, per 'Filter Replacement'). Book the yearly gas furnace service with a licensed tech.\"" },
    ],
    stages: [
      {
        title: "Problems to watch",
        goal: "A log of what's wrong now in the house and car, with symptoms, likely causes, and DIY, watch or call a pro.",
        why: "Small problems are cheaper while they're small. A clear log gets you better AI answers and a faster start from whoever fixes it.",
        prompts: [
          "Turn these notes into a log: item, symptom, when it happens, since when, likely cause, status (DIY, watch, call a pro). [paste notes]",
          "For each item marked watch, tell me what change would mean it's time to call someone.",
        ],
        checklist: [
          "Every problem says when it happens and when it started",
          "Gas, electrical, structural and brake items say call a pro",
          "Watch items say what would change that",
        ],
        placeholder: "Car: click front left on tight turns, since March. Call a pro\nFaucet: drips when off. DIY: replace cartridge",
      },
      {
        title: "Projects, parts and tools",
        goal: "The next one or two weekend projects, each with steps, a checked cut list, and one combined parts and tools list.",
        why: "One list for the store, checked against your tape measure, means one trip. Knowing the tools you lack before Saturday saves the morning.",
        prompts: [
          "Plan [project] at [size] with [tools I have] in [time]. Steps, materials, cut list with the sum per board, and common mistakes.",
          "Combine these plans and my problem log into one shopping list: parts, hardware and tools I don't own yet. [paste]",
        ],
        checklist: [
          "I re-added each cut list against my own measurements",
          "Tools I already own are crossed off the list",
          "Anything needing a permit or a pro was checked first",
        ],
      },
      {
        title: "Car upkeep schedule",
        goal: "What's due now and next from the owner's manual, monthly checks you do yourself, and questions for the shop.",
        why: "The maker's schedule is the yardstick for every quote. Monthly checks catch the small stuff before a road trip does.",
        prompts: [
          "My car: [year and model], [mileage]. Here's the manual's schedule: [paste]. List what's due now, what's next, and monthly checks I can do myself.",
          "Write three questions to ask a shop about any item that isn't on the schedule.",
        ],
        checklist: [
          "Due items match the manual's schedule, normal or severe",
          "No VIN, plate or address appears",
          "Brakes, steering and warning lights go to a mechanic",
        ],
      },
      {
        title: "Seasonal home checklist",
        goal: "Spring, summer, fall and winter jobs for the house, taken from your manuals, with the source for each.",
        why: "Most upkeep is seasonal and easy to forget. Tasks from your own manuals fit your actual furnace, water heater and mower.",
        prompts: [
          "Here are maintenance sections from my manuals: [paste]. Using only this text, sort the tasks by season, with the item and section for each. Write 'not in the manual' for anything you add.",
          "Mark every task the manuals say needs a qualified or licensed technician.",
        ],
        checklist: [
          "Each task names its manual and section",
          "I spot-checked at least two against the manual",
          "Technician-only jobs are marked and copied to the call-a-pro list",
        ],
      },
      {
        title: "Call-a-pro list",
        goal: "Which jobs go to which licensed trade, emergency steps for gas and electrical, and the questions to ask before hiring.",
        why: "When something goes wrong, you won't want to search. The list makes the safe call the easy one.",
        prompts: [
          "Make a call-a-pro list from my problem log and checklist: [paste]. For each job, name the trade and why it isn't DIY.",
          "Add short emergency steps for a gas smell and for sparks or a burning smell, and hiring questions on license, insurance, permit and written estimate.",
        ],
        checklist: [
          "Gas, electrical, structural, roof and brake jobs all point to a pro",
          "Emergency numbers come from my bills or official sites",
          "It says to check licenses on the official board's website",
        ],
      },
    ],
    rubric: [
      "Someone else in the house could use it without asking me what anything means.",
      "Every schedule, task and cut list has been checked against the manual or my own measurements.",
      "Gas, electrical, structural, roof and brake work all point to a licensed pro.",
      "It holds no VIN, plate number, address or account numbers.",
    ],
    recap: [
      "Give the AI clear symptoms, real measurements and the manual's own text, and check what comes back.",
      "The owner's manual and the maker's schedule are the yardstick for maintenance and quotes.",
      "AI explains; a licensed pro handles gas, electrical, structural and brakes.",
    ],
    tryIt: "Print the seasonal checklist and the call-a-pro list for the garage wall, and set a reminder for the first job of next season.",
    badge: "Keeps It Running",
  },
};

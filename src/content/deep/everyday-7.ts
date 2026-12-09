import type { DeepCard } from "@/lib/types";

const C = "fix-it-build-it-keep-it-running";

export const DEEP_EVERYDAY_7: Record<string, DeepCard[]> = {
  [`${C}/diagnose-it-from-a-photo-or-sound`]: [
    {
      type: "card",
      title: "Photos and descriptions that narrow it down",
      body: [
        "Take two photos every time: a wide shot that shows where the problem sits, and a close-up of the problem itself. Add a third of the model sticker or brand name. Good light matters more than a good camera, so open the blinds or use a flashlight from the side to show texture, cracks and water.",
        "For leaks, a little setup tells a lot. Slide white cardboard under a parked car overnight; the spot and color of the drip are clues. Put a dry paper towel under a pipe joint and see where it gets wet first. Mark the edge of a ceiling stain in pencil and check if it grows.",
        "In words, cover the conditions: hot or cold, running or idle, at speed or parked, after rain, after a bath, when the furnace kicks on. Then add what changed recently, like a pothole, a new appliance, a cold snap or work someone did. The AI can only reason with what you give it, and timing is often the clue that separates one cause from another.",
      ],
    },
    {
      type: "card",
      title: "Reading the answer like a skeptic",
      body: [
        "A good answer lists a few likely causes, most likely first, and says what would tell them apart. If it jumps straight to one cause with no doubt, ask what else could cause the same symptom and what would rule each one out. That second answer is often more useful than the first.",
        "Watch for steps that go past what you can safely do. Opening an electrical box, working under a car that isn't on proper ramps or jack stands, or taking apart anything with gas should make you stop, whatever the chat says. Ask the AI directly which of its causes mean stop and call someone.",
        "When you do call a pro, bring the photos and your description. A plumber or mechanic who hears 'only on tight left turns, started after a pothole' can often start in the right place, which can save time on the bill.",
      ],
      mood: "think",
    },
  ],

  [`${C}/plan-a-weekend-project`]: [
    {
      type: "card",
      title: "What a plan you can finish looks like",
      body: [
        "A useful plan has the steps in the order you'll do them, a materials list with sizes and counts, a cut list grouped by board, the tools for each step, and a rough time for each part. If any of those is missing, ask for it before you leave the house.",
        "Check the cut list with a pencil. Add up the pieces that come from each board and make sure they fit, with a little allowance for the saw blade and squaring up the ends. Ask the AI to show the sum per board so mistakes are easy to spot. Then check hardware: screws long enough, the right type for outdoor or treated wood, and enough of them.",
        "Finally, compare the time estimate with your real weekend. Drying times for glue, stain and paint add hours. If the plan only works with no breaks, no kids' games and no second trip to the store, ask the AI to split it into two sessions with a good stopping point.",
      ],
    },
    {
      type: "card",
      title: "Where plans go wrong, and where to stop",
      body: [
        "AI plans often assume a tool you don't own, skip a step that a builder would do without thinking, like pre-drilling near the end of a board, or use the nominal size of lumber when the real size is smaller. Ask it to list assumptions about tools and lumber sizes, and to say which steps are easiest to get wrong.",
        "Some projects are not weekend DIY in most places. Decks and stairs, railings, anything that carries people off the ground, removing walls, new electrical circuits and gas connections usually need a permit, an inspection or a licensed pro. The AI can't know your local rules, so call your building department and ask before you buy materials.",
        "Use the AI for these jobs anyway, just differently: to understand how the work is done, to describe it clearly to contractors, and to compare their quotes.",
      ],
      mood: "think",
    },
  ],

  [`${C}/car-care-without-the-runaround`]: [
    {
      type: "card",
      title: "Lining up a quote against the schedule",
      body: [
        "Find the maintenance schedule in your owner's manual or the maker's app. Many schedules give two versions, normal and severe conditions, such as lots of short trips, towing or dusty roads. Ask the AI which one fits how you drive, then which items are due at your mileage and age of car.",
        "Paste the quote's line items, not a photo with your details on it. Ask the AI to sort each one into due per schedule, not listed yet, or depends on inspection. The third group is fair: a worn tire or leaking hose isn't on any schedule. For those, ask the shop to show you or send a photo.",
        "Prices vary by area and by shop, and an AI can't know today's labor rate where you live. Use it to understand what each item is and what to ask, and get a second quote from another shop for anything big.",
      ],
    },
    {
      type: "card",
      title: "What's yours and what isn't",
      body: [
        "Checks most drivers can do: tire pressure against the door sticker with a gauge, tread depth, washer fluid, wiper blades, looking at the oil level with the engine off and cool, and walking around the car for lights that are out. Your owner's manual shows where things are and what to use.",
        "Go to a qualified mechanic for anything that affects stopping or steering: grinding or squealing brakes, a soft or sinking pedal, pulling to one side, vibration through the wheel, clunks over bumps. The same goes for fuel smells, fluid that looks like it's leaking fast, and a flashing check engine light, which the manual will usually treat as urgent.",
        "A small code reader can show the stored code behind a check engine light, and the AI can explain what that code generally means. A code points to a system, not always to a part, so treat it as a starting point for the mechanic, not a shopping list.",
      ],
      mood: "think",
    },
  ],

  [`${C}/read-the-manual-for-you`]: [
    {
      type: "card",
      title: "Getting the right manual into the chat",
      body: [
        "The model number is the key. Look for a plate or sticker inside the door frame, on the back, under a lid or near the filter, and photograph it. Search the maker's own website for that exact number. Avoid manual-download sites full of ads; they can give you the wrong version or ask you to install something.",
        "Long manuals are mostly safety pages and other languages. Paste only the section you need, such as maintenance, troubleshooting or error codes. If your assistant accepts files, you can attach the whole document, but still ask it to name the section or page it used for each answer.",
        "Keep the file. A folder on your phone or computer named for the house and the car, with each manual named by item and model, saves the search next time something breaks.",
      ],
    },
    {
      type: "card",
      title: "Catching answers that didn't come from your manual",
      body: [
        "An AI tends to fill gaps with what is typical. That's handy for an overview and risky for numbers. Tell it in the prompt: answer only from this text, name the section for every answer, and write 'not in the manual' when the answer isn't there. Then spot-check one or two answers against the page yourself.",
        "Some answers must match the manual exactly: torque values, fuel and oil types and mixes, part numbers, filter sizes, clearances, and anything involving gas or electrical connections. If the AI gives one of these without a source, find it in the manual or contact the maker's support line.",
        "Manuals also tell you what not to do yourself. Lines like 'refer servicing to qualified personnel' or 'must be installed by a licensed technician' are worth copying straight onto your call-a-pro list.",
      ],
      mood: "think",
    },
  ],

  [`${C}/know-when-to-call-a-pro`]: [
    {
      type: "card",
      title: "Why some jobs stay with licensed pros",
      body: [
        "Gas, electrical, structural and brake work share a problem: mistakes can be invisible and slow. A loose wire can run warm for months before it fails. A gas fitting can seep. A deck ledger that isn't attached properly can look fine until it's full of people. Licensing and inspections exist to catch exactly these.",
        "An AI can write tidy, confident steps for any of these jobs. It doesn't know your panel, your house's age, your local code or what's behind your wall. It can also be wrong while sounding sure. Use it to understand the job, not to do it.",
        "Your homeowner's insurance and your local building department may also have rules about who does certain work. If you're unsure, ask them directly before you start.",
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Hiring well with AI's help",
      body: [
        "Start by asking the AI to turn your notes and photos into a short job description: what's wrong, where, since when, and what you want done. Sending the same description to each contractor makes the quotes easier to compare.",
        "Ask for a list of questions to bring: licensed and insured for this work, who pulls the permit, what the written estimate includes, what isn't included, how long, what happens if they find more damage, and the warranty on labor and parts. Check licenses on your state or local board's own website.",
        "When quotes come back, cover your address and names and paste the line items. Ask the AI to line them up in a table and point out what one includes that another leaves out. Price differences often come from scope, like permits, haul-away or tear-off, not just the rate.",
      ],
    },
  ],
};

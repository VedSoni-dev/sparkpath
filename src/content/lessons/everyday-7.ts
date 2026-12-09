import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_7: Record<string, Lesson[]> = {
  "fix-it-build-it-keep-it-running": [
    lesson("diagnose-it-from-a-photo-or-sound", "Diagnose it from a photo or sound", 0, 11, [
      card(
        "Give it what a good tech would ask for",
        [
          "An AI assistant can't hear the rattle or touch the pipe. It works from what you tell it, so give it what a mechanic or plumber would ask: what it is, what it's doing, when it happens, when it started, and what you've already tried.",
          "A clear photo helps a lot: the drip with a dry paper towel under it, the stain under the car on a sheet of white cardboard, the model sticker, the whole area and then a close-up.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Car's making a noise.\"" },
          { label: "Useful", text: "\"2014 pickup, about 120,000 miles. Click-click-click from the front left, only on tight turns at low speed, like in a parking lot. Started last week. No warning lights.\"" },
        ],
      ),
      card(
        "Put the sound into words",
        [
          "Even when you can attach a recording, describe the sound yourself. Is it a click, tick, squeal, grind, hum, knock or hiss? Does it follow engine speed or road speed? Only when cold, braking, turning or going over bumps?",
          "What comes back is a list of likely causes, not a diagnosis. Ask it to rank them, say what would tell them apart, and say which ones mean stop using it until someone checks.",
        ],
        "think",
      ),
      compare(
        "A rattle under the car",
        [
          "Vague ask",
          "my car rattles what is it",
          "Rattles can come from many places: heat shields, exhaust, suspension, loose items in the trunk, or engine problems. You may want to see a mechanic.",
        ],
        [
          "Clear ask",
          "Rattle from under the middle of my sedan, only at idle and around 1,500 rpm, gone above that. Sounds like a loose tin can. No lights, drives normally. List likely causes, most likely first, what I can safely look at with the car parked and cool, and what means book a mechanic.",
          "Most likely: a loose exhaust heat shield, which often rattles at certain rpm and goes quiet above it. With the car parked, cool and in park, look from the side without getting under it unless it's on proper ramps or stands. Look for a thin metal shield near the exhaust with a rusted clamp. Book a mechanic if the exhaust itself is hanging, you smell exhaust inside the car, or the noise changes when you brake.",
        ],
        "The clear ask gave the AI the conditions that narrow it down, so it ranked causes and told you when to stop.",
      ),
      sort(
        "Useful clue or not much help?",
        ["Useful clue", "Not much help"],
        [
          ["It only squeals for the first minute on cold mornings", 0],
          ["It's making a weird noise", 1],
          ["A photo of the drip under the car on white cardboard", 0],
          ["It started the day after I hit a big pothole", 0],
          ["The thing is pretty old", 1],
          ["The ceiling stain is right under the upstairs tub", 0],
        ],
        "When it happens, where, what changed, and what it looks like let the AI narrow the causes. Vague words leave it guessing.",
      ),
      quiz(
        "You tell the AI there's a grinding noise when you press the brake pedal. It says it's probably worn pads and you can likely drive a few more weeks. What do you do?",
        [
          "Drive the few weeks it suggests and book a mechanic if the grinding gets louder",
          "Book a brake check now and drive gently and as little as you can until then",
          "Ask the AI for a pad replacement guide and get the job done this weekend",
        ],
        1,
        "Brake grinding can mean metal on metal. The AI can't see the brakes, so a qualified mechanic checks them soon.",
      ),
      chat(
        "Pick something in your house or car that's making a noise, dripping, or looking wrong. Describe it to the AI the way a tech would want: what it is, when it happens, when it started, and what you've tried. Ask for likely causes ranked, and which ones mean stop and call someone.",
        "The learner describes a specific problem with a home item or vehicle, including at least one detail about when or where it happens, and asks for likely causes or when to call a professional.",
        "My kitchen faucet drips from the spout about once a second, even when the handle is fully off. Single handle, about 8 years old. Started a month ago. What are the likely causes, and when...",
        "Add when it happens and what you've tried, then ask: 'Which of these means I should stop and call someone?'",
      ),
      cel("Clue Finder", 30, "You describe problems so the AI can narrow them down."),
    ]),

    lesson("plan-a-weekend-project", "Plan a weekend project", 1, 12, [
      card(
        "Give it the real job, not the dream",
        [
          "A good plan starts with your measurements, the tools you own, what you've built before, the hours you have and roughly what you want to spend. Ask for steps in order, a materials list, a cut list and how long each part should take.",
          "Also ask what usually goes wrong on this kind of job. That one question tends to surface the step that turns a Saturday into three Saturdays.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"How do I build a raised garden bed?\"" },
          { label: "Useful", text: "\"Raised bed, 4 ft by 8 ft, about 22 inches tall, untreated cedar. I have a circular saw and a drill. First build. One Saturday. List materials, a cut list from 8 ft boards, steps in order, and what usually goes wrong.\"" },
        ],
      ),
      card(
        "Check the plan before you buy a single board",
        [
          "AI plans can get the arithmetic wrong, forget a fastener, or assume a tool you don't have. Go through the cut list with your own tape-measure numbers, and ask it to show the sum for each board.",
          "It also doesn't know your local rules. Decks, railings, posts, anything holding weight off the ground, and anything touching wiring or gas can need a permit or a licensed pro. Call your local building department before you start those.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI can give you a plan you could actually finish this weekend.",
        "how do I put up shelves in the garage",
        "Garage shelving is a great project! You can choose from freestanding units, wall-mounted brackets, or built-in wooden shelves. Decide what you want to store and pick the option that suits you best.",
        "The prompt names the project and includes at least two of: measurements, what will go on it, tools on hand, skill level, time or budget, and asks for steps, materials or a cut list.",
        "Give the wall width, what's going on the shelves, your tools and your time, then ask for steps, a materials list and a cut list.",
      ),
      picture(
        "Make a picture of your finished project so you can agree on the look before buying anything. Include what it is, the material, the size and where it sits.",
        "Example: a 4 by 8 foot cedar raised garden bed, two boards high, along a wooden fence in a sunny backyard.",
        ["wood", "wooden", "cedar", "shelf", "shelves", "bed", "bench", "deck", "planter", "table", "rack", "box", "cabinet", "workbench", "pine", "plywood"],
      ),
      quiz(
        "Before the hardware store run, which check catches the most mistakes in an AI project plan?",
        [
          "Ask the AI to double-check its own cut list and confirm it is all correct",
          "Re-add the cut list yourself against the numbers on your own tape measure",
          "Buy one extra of every board and box of screws so any mistake is covered",
        ],
        1,
        "The AI can repeat its own mistake when asked to check. Your measurements and your own sums are the real test.",
      ),
      chat(
        "Pick a project you've been meaning to do. Tell the AI the size, the tools you have, your experience and how much time you've got. Ask for steps in order, a materials list and a cut list, and what usually goes wrong.",
        "The learner names a specific DIY project and gives at least one real constraint (size, tools, time, skill or budget), and asks for steps, materials, a cut list or common mistakes.",
        "I want to build a workbench for the garage, about 6 ft long and 24 inches deep. I have a circular saw, drill and clamps. I've built a bookshelf before. One weekend...",
        "Give a size, your tools and your time, and ask: 'What usually goes wrong on this job?'",
      ),
      cel("Weekend Planner", 30, "You plan jobs you can finish and check them before you buy."),
    ]),

    lesson("car-care-without-the-runaround", "Car care without the runaround", 2, 11, [
      card(
        "The owner's manual beats the shop's menu",
        [
          "Your car's maker sets a maintenance schedule in the owner's manual, by miles and by time. A shop's recommended list can include extras that aren't on that schedule yet. An AI assistant can line up a quote against the schedule and show you which is which.",
          "Paste the quote's line items and your car's year, model and mileage. Leave out your name, plate number, VIN and anything with your address on it.",
        ],
        "wave",
      ),
      card(
        "AI explains, the mechanic decides on safety",
        [
          "AI is good for decoding a warning light from the manual, putting a quote into plain words and drafting questions to ask. It can't see your car, and it can be confidently wrong.",
          "Brakes, steering, suspension, tires that look damaged, fuel smells and a flashing check engine light go to a qualified mechanic. Your manual says which warning lights mean pull over and stop.",
        ],
        "oops",
      ),
      compare(
        "Is this quote fair?",
        [
          "Vague ask",
          "mechanic quoted me $640 is that a ripoff",
          "It depends on the work being done and your location. Repair prices vary widely. You could get a second opinion from another shop.",
        ],
        [
          "Clear ask",
          "2017 compact SUV, 62,000 miles. Quote lines: oil change, cabin air filter, transmission fluid flush, throttle body cleaning, rotate tires. I pasted the manual's schedule below. Which items are due per the schedule, which are extras, and what should I ask the shop?",
          "Per the schedule you pasted: oil change and tire rotation are due now. The cabin filter interval is listed by time, so check when it was last done. Transmission fluid and throttle body cleaning aren't on the schedule at this mileage. Ask the shop: 'What did you see that makes these needed now?' and 'Can you show me?' Then decide.",
        ],
        "With the schedule and the line items, the AI could sort due from extra and give you questions instead of a shrug.",
      ),
      sort(
        "Do it yourself, or book a mechanic?",
        ["Fine to do yourself", "Book a mechanic"],
        [
          ["Check tire pressure against the sticker in the driver's door frame", 0],
          ["Top up the windshield washer fluid", 0],
          ["Swap worn wiper blades for the right size", 0],
          ["The brake pedal feels soft and sinks toward the floor", 1],
          ["The steering wheel shakes at highway speed", 1],
          ["A smell of fuel around the car after it's parked", 1],
        ],
        "Simple checks and swaps are yours. Anything that affects stopping, steering or fuel goes to a qualified mechanic.",
      ),
      quiz(
        "Your tires look low. Which pressure do you fill them to?",
        [
          "The number on the sticker inside the driver's door frame",
          "The maximum pressure printed on the side of the tire",
          "The typical pressure the AI gives for your car's model",
        ],
        0,
        "The door sticker (or the owner's manual) gives the maker's pressure. The sidewall number is the tire's limit, not the target.",
      ),
      makeover(
        "Rewrite this so the AI can help you understand a repair quote and talk to the shop.",
        "my mechanic says I need a bunch of stuff, is that right?",
        "Mechanics often recommend several services. Some may be necessary and others may be optional. It's a good idea to ask questions and get a second opinion if you're unsure.",
        "The prompt gives the car's year or model or mileage, lists at least two quoted items, and asks which are due, what they do, or what to ask the shop. It contains no VIN, plate number or address.",
        "Give year, model and mileage, list the quoted items, and ask which are on the maker's schedule and what to ask.",
      ),
      cel("Straight Talker", 30, "You read a quote against the schedule and ask good questions."),
    ]),

    lesson("read-the-manual-for-you", "Read the manual for you", 3, 10, [
      card(
        "Find the real manual first",
        [
          "Get the model number from the sticker on the thing itself: inside the door, on the back, under the seat, near the filter. Then download the manual from the maker's own website, or use the paper one from the drawer.",
          "Paste the section you need, or attach the file if your assistant takes files. Ask it to answer only from that text and to name the section or page for each answer.",
        ],
        "wave",
      ),
      card(
        "Make it show where it found it",
        [
          "Without the manual, an AI answers from what's typical, and similar models can differ in filter size, oil type or reset steps. Ask it to quote the line it used.",
          "Tell it to write 'not in the manual' when the answer isn't there. Torque numbers, fuel mixes, part numbers and gas or electrical steps are where a guess can cost you.",
        ],
        "think",
      ),
      compare(
        "When to change the furnace filter",
        [
          "No manual",
          "how often should I change my furnace filter",
          "Most furnace filters should be replaced every 1 to 3 months, depending on the filter type, pets and household conditions.",
        ],
        [
          "Manual pasted",
          "Here's the 'Maintenance' section from my furnace manual [pasted]. Using only this text, tell me the filter size, how often to check it, and the steps to swap it. Name the section for each. Say 'not in the manual' if it isn't there.",
          "Filter size: 'Filter Replacement' says to use the size printed on the existing filter's frame. Check: monthly, per 'Routine Maintenance'. Steps: switch the furnace off at its switch, slide the old filter out, put the new one in with the airflow arrow pointing toward the furnace (from 'Filter Replacement'). Replacement interval for your filter type: not in the manual.",
        ],
        "With the manual pasted, you get your model's steps with a source for each, and an honest gap instead of a guess.",
      ),
      quiz(
        "You paste your mower manual's maintenance pages and ask for the blade bolt torque. The AI gives a number but can't point to where it is. What now?",
        [
          "Use it, since it is close to what most mowers of that size seem to use",
          "Ask the AI again, and use the number if it comes back the same twice",
          "Treat it as a guess, and find it in the full manual or ask the maker",
        ],
        2,
        "A number without a source is a guess. The same guess twice is still a guess.",
      ),
      chat(
        "Pick an appliance, tool or vehicle you own. Find its manual and paste one section (maintenance is a good start). Ask the AI for a plain-English maintenance list, using only that text, with the section for each item.",
        "The learner names a specific item and either pastes or describes text from its manual, and asks the AI to answer from the manual, list maintenance steps, or say where in the manual each answer comes from.",
        "This is the maintenance section from my pressure washer manual: [pasted text]. Using only this, give me a list of what to do and how often, and name the section for each...",
        "Paste a section and add: 'Answer only from this text, name the section, and say if something isn't there.'",
      ),
      cel("Manual Reader", 25, "You get answers from your model's manual, with the source."),
    ]),

    lesson("know-when-to-call-a-pro", "Know when to call a pro", 4, 11, [
      card(
        "The lines you don't cross",
        [
          "Gas lines and gas appliances, work inside the electrical panel or new wiring, anything structural (load-bearing walls, deck framing and posts, the roof) and car brakes and steering go to a licensed pro. Mistakes there can hurt people, sometimes long after you've finished.",
          "AI can explain how these systems work so you understand the quote and ask better questions. It can also write clear, confident steps that are wrong for your house or your local code. Confidence is not a license.",
        ],
        "oops",
      ),
      card(
        "Use AI to hire well",
        [
          "Ask the AI to turn your problem into a short description a contractor can quote from, and a list of questions: are you licensed and insured for this, will you pull the permit, what's in the written estimate, and what's not.",
          "Check a license on your state or local licensing board's own website, not a link from an ad. Get more than one quote for big jobs, and have the AI help you compare them line by line.",
        ],
        "wave",
      ),
      sort(
        "Do it yourself, or call a licensed pro?",
        ["Fine to do yourself", "Call a licensed pro"],
        [
          ["Re-caulking around the bathtub", 0],
          ["Tightening a loose cabinet hinge", 0],
          ["A breaker that keeps tripping after you reset it", 1],
          ["Moving the gas dryer to the other side of the laundry room", 1],
          ["A deck beam that has started to sag", 1],
          ["Replacing a furnace filter with the right size", 0],
        ],
        "Small fixes are yours. Gas, repeated electrical trips and anything holding weight go to a licensed pro.",
      ),
      quiz(
        "You ask how to add an outlet in the garage. The AI gives clear, confident steps for running a new circuit from the panel. What does its confidence tell you?",
        [
          "That it's a routine job you can do with care and a good voltage tester",
          "That it checked the current electrical code for your area before answering",
          "Nothing about whether it's right for your house; this one is an electrician's",
        ],
        2,
        "A new circuit from the panel is licensed work, and the AI doesn't know your panel or your local code.",
      ),
      chat(
        "Pick a job around the house or car you've been putting off. Describe it to the AI and ask two things: is this a do-it-yourself job or one for a licensed pro, and what questions should you ask a contractor before you hire one.",
        "The learner describes a specific home or car job and asks whether to do it themselves or hire a professional, or asks for questions to ask a contractor or mechanic.",
        "The bathroom fan stopped working and the switch feels warm. I'm handy but I've never done electrical. Is this mine or an electrician's, and what should I ask when I call?",
        "Describe the job and what you've noticed, then ask: 'DIY or pro? And what do I ask before hiring?'",
      ),
      cel("Right Call", 30, "You know which jobs are yours and which need a licensed pro."),
    ]),
  ],
};

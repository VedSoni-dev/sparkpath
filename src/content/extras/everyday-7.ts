import type { LessonExtra } from "@/lib/types";

const C = "fix-it-build-it-keep-it-running";

export const EXTRAS_EVERYDAY_7: Record<string, LessonExtra> = {
  [`${C}/diagnose-it-from-a-photo-or-sound`]: {
    hook: "A drip you can hear from bed, a click every time you turn into the driveway. Can a photo and a few good words narrow it down?",
    goals: [
      "Describe a problem with what, where, when and what changed",
      "Take photos that show the problem and the model sticker",
      "Treat the AI's answer as ranked guesses, with clear stop points",
    ],
    examples: [
      {
        type: "example",
        title: "The faucet that won't quit",
        context: "Kitchen sink",
        setup: "Rafael's single-handle kitchen faucet drips from the spout even when it's fully off.",
        steps: [
          "He photographs the faucet, the brand name on the base and the shutoff valves under the sink.",
          "He tells the AI it drips about once a second, started a month ago, and the handle feels looser than it used to.",
          "The AI ranks a worn cartridge first and lists the shutoff-and-check steps, with the valves closed first.",
          "It also says to stop and call a plumber if the shutoff valves won't close or start leaking themselves.",
        ],
        takeaway: "Brand, symptom and timing turned a general answer into a likely part and a safe first step.",
      },
      {
        type: "example",
        title: "Click on tight turns",
        context: "The family car",
        setup: "Kenji hears a clicking from the front of his car, only when he turns sharply into parking spots.",
        steps: [
          "He tests it in an empty lot: tight turns left and right, slowly, windows down.",
          "He tells the AI the click is louder turning left, follows road speed, and there are no warning lights.",
          "The AI lists a worn CV joint as a common cause and says a mechanic should confirm it, since it's part of how the wheel is driven.",
          "He books an inspection and asks the shop to check the CV boots for tears.",
        ],
        takeaway: "Testing when the noise happens is the best clue you can give. Steering and drive parts go to a mechanic.",
      },
      {
        type: "example",
        title: "A stain that kept growing",
        context: "When the AI was wrong",
        setup: "Olu sent a photo of a brown ring on the ceiling and asked what it was.",
        steps: [
          "The AI guessed condensation from a bathroom fan and suggested better ventilation.",
          "Olu added a detail he'd left out: the stain sits right under the upstairs tub and gets darker after baths.",
          "The AI changed its answer to a likely leak at the tub drain or overflow, and said to stop using that tub.",
          "A plumber found a failed drain gasket and checked the ceiling for hidden damage.",
        ],
        takeaway: "A missing detail sent the AI the wrong way. Where the problem sits and what makes it worse matter most.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which photo helps the AI most with a small leak under the car?",
        options: [
          "The drip on white cardboard left under the car overnight, plus a wide shot",
          "A close-up of the underside of the engine taken with the flash turned on",
          "A photo of the whole car from the driveway so it knows which model it is",
        ],
        answer: 0,
        explain: "The color and spot of the drip on white card is a strong clue, and the wide shot shows where under the car it is.",
      },
      {
        type: "chat",
        goal: "Describe a sound in words without a recording: what kind of sound, where it comes from, and what makes it start, stop or change. Ask the AI for likely causes ranked and which mean stop.",
        check: "The learner describes a sound with at least two details (type of sound, location, or when it happens) and asks for likely causes or what to do.",
        placeholder: "Low hum from the basement that starts every few minutes and runs about 30 seconds, louder lately. I think it's near the sump pit. What could it be...",
        hint: "Name the sound (hum, click, grind), where it is, and when it starts and stops.",
      },
    ],
    recap: [
      "Give what, where, when it happens, when it started and what you've tried.",
      "Photos: a wide shot, a close-up and the model sticker.",
      "Describe sounds in words, even if you also attach a clip.",
      "The answer is a ranked list of guesses. Ask which ones mean stop and call someone.",
    ],
    vocab: [
      { term: "Symptom", def: "What you can see, hear or smell, as opposed to the cause behind it." },
      { term: "Shutoff valve", def: "A small valve, often under a sink or behind a toilet, that stops water to that fixture." },
      { term: "Model sticker", def: "The label on an appliance or tool with its model and serial number, used to find the right manual and parts." },
    ],
    tryIt: "Pick one small thing that's been bugging you, take a wide shot and a close-up, and ask for ranked causes.",
  },

  [`${C}/plan-a-weekend-project`]: {
    hook: "The lumber's on sale and Saturday's free. Will the plan survive contact with the tape measure?",
    goals: [
      "Give the AI the size, tools, skill and time you really have",
      "Get steps, materials and a cut list, and check the sums yourself",
      "Spot the jobs that need a permit or a licensed pro before you start",
    ],
    examples: [
      {
        type: "example",
        title: "A raised bed in one Saturday",
        context: "Backyard garden",
        setup: "Dwayne wants a 4 by 8 foot raised bed for tomatoes and has one free Saturday.",
        steps: [
          "He tells the AI the size, the height he wants, untreated cedar, and that he owns a circular saw and drill.",
          "He asks for a cut list from 8 foot boards, the screws, and the order of steps.",
          "He re-adds the cut list with a pencil and finds it counted one corner post too few.",
          "He asks the AI to fix it and show the sum per board, then buys from the corrected list.",
        ],
        takeaway: "The plan saved time. The pencil check saved a second trip to the store.",
      },
      {
        type: "example",
        title: "Garage shelves that hold paint cans",
        context: "Garage",
        setup: "Hamid wants shelves along one garage wall for paint cans and camping gear.",
        steps: [
          "He gives the wall width, the ceiling height and that the wall is drywall over wood studs.",
          "He lists what goes on them, including a full box of paint cans, and asks about load.",
          "The AI suggests screwing into studs, not just drywall anchors, and a stud finder to locate them.",
          "He asks what usually goes wrong, and the AI says shelves that are too deep for the brackets.",
        ],
        takeaway: "Telling it what the shelves will hold changed the plan from looking right to holding up.",
      },
      {
        type: "example",
        title: "The deck stairs that weren't a weekend job",
        context: "Back deck",
        setup: "Luis asked for a plan to rebuild the rotten stairs on his back deck.",
        steps: [
          "The AI gave steps for new stringers, treads and a railing.",
          "Luis asked whether stairs and railings need a permit where he lives. The AI said it couldn't know local rules.",
          "He called his town's building department, which said yes, a permit and an inspection.",
          "He used the AI's plan to understand the job and get quotes from licensed deck builders.",
        ],
        takeaway: "Anything that carries people off the ground checks with the building department first.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Weekend DIY, or check rules and pros first?",
        bins: ["Weekend DIY", "Check permits or a pro first"],
        items: [
          { text: "A cedar raised garden bed", bin: 0 },
          { text: "A freestanding workbench for the garage", bin: 0 },
          { text: "Replacing a deck's support posts", bin: 1 },
          { text: "Painting a kid's bedroom", bin: 0 },
          { text: "Adding a light and switch to the shed", bin: 1 },
          { text: "Taking out a wall between the kitchen and dining room", bin: 1 },
        ],
      },
      {
        type: "quiz",
        question: "Which detail most improves an AI plan for garage shelves?",
        options: [
          "What will sit on them, like full paint cans, and what the wall is made of",
          "That you'd like them to look clean and professional when they are finished",
          "That you want the strongest possible shelving at the lowest possible price",
        ],
        answer: 0,
        explain: "Load and wall type decide the brackets and fixings. Looks and 'strongest' don't tell it much.",
      },
    ],
    recap: [
      "Give size, tools, skill, time and budget up front.",
      "Ask for steps, materials, a cut list and what usually goes wrong.",
      "Re-add the cut list yourself before you buy.",
      "Decks, posts, railings, walls, wiring and gas: check permits and call a pro first.",
    ],
    vocab: [
      { term: "Cut list", def: "Every piece you need to cut, with its length, grouped by the board it comes from." },
      { term: "Stud", def: "A vertical wood or metal piece inside a wall that screws can hold onto." },
      { term: "Permit", def: "Permission from your local building department for certain work, often with an inspection." },
    ],
    tryIt: "Take one project off your someday list, measure it tonight, and ask for a cut list you then check with a pencil.",
  },

  [`${C}/car-care-without-the-runaround`]: {
    hook: "The shop hands you a list with six items and a total. Which ones does your car actually need today?",
    goals: [
      "Line up a repair quote against your owner's manual schedule",
      "Know the simple checks you can do and the ones that go to a mechanic",
      "Ask the shop clear questions without sharing your VIN or address",
    ],
    examples: [
      {
        type: "example",
        title: "The oil change that became a list",
        context: "Routine service",
        setup: "Gareth went in for an oil change and was handed a quote with five extra items.",
        steps: [
          "He photographs the quote, covers his name and plate, and pastes the items with his car's year and mileage.",
          "He pastes the maintenance schedule page from his owner's manual.",
          "The AI marks two items as on the schedule now and three as not listed at this mileage.",
          "He asks the shop what they saw that makes the other three needed, and books only what's due.",
        ],
        takeaway: "The manual's schedule is the yardstick. A good shop will explain anything beyond it.",
      },
      {
        type: "example",
        title: "A warning light on the highway",
        context: "Road trip",
        setup: "Two hours from home with the kids in the back, Sunil sees an orange light shaped like an engine.",
        steps: [
          "At the next stop he checks the owner's manual app for that light and whether it's steady or flashing.",
          "It's steady. He asks the AI what a steady check engine light usually means, and what the manual says to do.",
          "The AI says the manual advises getting it checked soon, and that a flashing light is more urgent.",
          "He drives on gently and has a shop read the code when he gets home.",
        ],
        takeaway: "The manual says how urgent a light is. The AI helps you read it calmly.",
      },
      {
        type: "example",
        title: "Brakes the AI couldn't hear",
        context: "Safety call",
        setup: "Pavel's car pulls to the right when he brakes, and he asks the AI if he can fix it himself.",
        steps: [
          "The AI lists possible causes, from a sticking caliper to uneven pad wear.",
          "It also says brakes are safety-critical and a qualified mechanic should inspect them.",
          "Pavel asks it for questions to bring to the shop instead of a how-to.",
          "The mechanic finds a sticking caliper and shows him the uneven pads.",
        ],
        takeaway: "On brakes, the AI's job is to help you understand and ask. The mechanic's job is the fix.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "The shop recommends a fuel system cleaning at 40,000 miles. What's the most useful thing to check?",
        options: [
          "Whether your owner's manual schedule lists it at or near this mileage",
          "Whether other drivers online say the cleaning made their car run better",
          "Whether the AI thinks the price for it is fair for your part of the country",
        ],
        answer: 0,
        explain: "The maker's schedule tells you if it's due. Price and online stories come after that.",
      },
      {
        type: "makeover",
        task: "Rewrite this so the AI can explain a warning light using your car's own manual.",
        weak: "orange light on my dash what does it mean",
        weakReply: "There are many dashboard warning lights. Orange or yellow lights usually indicate something that needs attention soon. Check your owner's manual for details.",
        check: "The prompt describes the light's shape or symbol, says whether it's steady or flashing, gives the car's year or model, and asks what it means or what to do.",
        hint: "Describe the symbol, steady or flashing, the car, and paste the manual's page on lights if you can.",
      },
    ],
    recap: [
      "Your owner's manual schedule is the yardstick for any quote.",
      "Share year, model, mileage and line items; leave out VIN, plate and address.",
      "Fill tires to the door-sticker pressure, not the sidewall number.",
      "Brakes, steering, suspension, fuel smells and flashing lights go to a qualified mechanic.",
    ],
    vocab: [
      { term: "Maintenance schedule", def: "The maker's list of services by miles and time, found in the owner's manual." },
      { term: "VIN", def: "Vehicle identification number, a unique code for your car. Keep it out of chats." },
      { term: "Check engine light", def: "A dashboard light that means the engine computer has stored a fault code. Flashing is more urgent." },
    ],
    tryIt: "Find your owner's manual schedule page and ask the AI which services are due at your car's current mileage.",
  },

  [`${C}/read-the-manual-for-you`]: {
    hook: "The manual is 80 pages in four languages, and you need one answer. Can the AI find it without making it up?",
    goals: [
      "Find the right manual from the model sticker and the maker's site",
      "Ask the AI to answer only from the pasted text and name the section",
      "Catch answers that come from 'typical' instead of your model",
    ],
    examples: [
      {
        type: "example",
        title: "The water heater nobody had touched",
        context: "Basement utilities",
        setup: "Brendan realized he'd never done any maintenance on his electric water heater.",
        steps: [
          "He reads the model number off the label on the tank and downloads the manual from the maker's site.",
          "He pastes the 'Care and Maintenance' section and asks for a plain list, with the section for each item.",
          "The AI lists the yearly checks the manual names and says the anode inspection is 'see a qualified service person'.",
          "He puts the simple checks on his calendar and the anode check on his call-a-pro list.",
        ],
        takeaway: "The manual already says which jobs are yours. The AI makes that easy to read.",
      },
      {
        type: "example",
        title: "The right oil for a two-stroke trimmer",
        context: "Yard tools",
        setup: "Andre's string trimmer needs mixed fuel, and he can't remember the ratio.",
        steps: [
          "He asks without a manual first, and gets a common ratio.",
          "He finds the manual and pastes the fuel page. The AI quotes the ratio from it, which is different.",
          "He asks it to turn that into amounts for the one-gallon can he owns.",
          "He checks the sum himself and writes it on a piece of tape on the can.",
        ],
        takeaway: "'Common' and 'yours' can differ. The pasted page settled it.",
      },
      {
        type: "example",
        title: "A dishwasher error code",
        context: "Kitchen appliance",
        setup: "Wes's dishwasher stopped mid-cycle with a code on the display.",
        steps: [
          "He pastes the error code table from the manual and the code shown.",
          "The AI finds the code in the table: a drain problem, with checks for the filter and the drain hose.",
          "He asks it to say 'not in the manual' for anything it adds, and it flags one tip as its own.",
          "He does the manual's checks and the code clears.",
        ],
        takeaway: "Asking it to label its own additions shows you which advice came from the maker.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to take from the AI, or check the manual?",
        bins: ["Fine as a plain-English summary", "Must match the manual exactly"],
        items: [
          { text: "A short version of the 'Getting started' page", bin: 0 },
          { text: "The torque for a mower blade bolt", bin: 1 },
          { text: "The fuel-to-oil ratio for a two-stroke engine", bin: 1 },
          { text: "Where the reset button usually is on that kind of unit", bin: 0 },
          { text: "The replacement filter's part number", bin: 1 },
        ],
      },
    ],
    recap: [
      "Get the model number from the sticker and the manual from the maker's own site.",
      "Paste the section and ask for answers only from that text.",
      "Ask it to name the section and say 'not in the manual' when it isn't there.",
      "Numbers, part numbers, fuel mixes and gas or electrical steps must match the manual exactly.",
    ],
    vocab: [
      { term: "Model number", def: "The code that identifies your exact version of a product, on its sticker or plate." },
      { term: "Error code", def: "A short code an appliance shows to point to a fault, explained in its manual." },
      { term: "Torque", def: "How tight a bolt should be, given as a number for a torque wrench." },
    ],
    tryIt: "Pick the appliance you use most, find its manual online, and ask the AI for its maintenance list with sections.",
  },

  [`${C}/know-when-to-call-a-pro`]: {
    hook: "The AI just gave you ten confident steps for rewiring the porch light. Should you follow them, or pick up the phone?",
    goals: [
      "Know the jobs that always go to a licensed pro: gas, electrical, structural, brakes",
      "Use AI to describe the job and prepare questions for contractors",
      "Check licenses and compare quotes from official sources",
    ],
    examples: [
      {
        type: "example",
        title: "The warm light switch",
        context: "Electrical",
        setup: "Callum's bathroom fan stopped and the switch plate feels warm to the touch.",
        steps: [
          "He asks the AI whether this is a DIY job. It says a warm switch can mean a loose or overloaded connection.",
          "It tells him to stop using it, turn that circuit off at the breaker if he can do so safely, and call an electrician.",
          "He asks for a short description to give the electrician and questions to ask about the quote.",
          "The electrician finds a loose wire at the switch and replaces it.",
        ],
        takeaway: "Heat at a switch or outlet is a stop sign. The AI helped him explain it, not fix it.",
      },
      {
        type: "example",
        title: "Three quotes for a new roof",
        context: "Hiring a contractor",
        setup: "Joe has three roofing quotes that look nothing alike.",
        steps: [
          "He covers his address and pastes each quote's line items into the chat.",
          "He asks the AI to put them in one table: materials, layers removed, permits, cleanup, warranty, total.",
          "The table shows one quote leaves out the permit and tear-off, which explains its low price.",
          "He checks each roofer's license on his state board's website before calling back.",
        ],
        takeaway: "The AI lines quotes up fairly. The license check comes from the official site.",
      },
      {
        type: "example",
        title: "The gas smell he almost asked about",
        context: "Gas emergency",
        setup: "Matteo notices a faint rotten-egg smell near the furnace and starts typing a question.",
        steps: [
          "He stops typing. A gas smell is not a chat question.",
          "He leaves the house with the family without flipping switches.",
          "From outside, he calls the gas utility's emergency number.",
          "Later, he asks the AI to explain what the technician found so he understands the repair.",
        ],
        takeaway: "In an emergency, call first. The AI is useful afterward, for understanding.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A contractor gives you a license number. Where do you check it?",
        options: [
          "On your state or local licensing board's own website, typed in yourself",
          "By asking the AI whether that license number looks like a real one",
          "On the contractor's own website, where they list their licenses",
        ],
        answer: 0,
        explain: "The licensing board is the official record. The AI and the contractor's own site can't confirm it.",
      },
      {
        type: "chat",
        goal: "You have two quotes for the same job. Paste or describe the line items (no address or names) and ask the AI to compare them side by side and list what to ask each contractor.",
        check: "The learner describes or pastes two quotes or estimates for a home or car job and asks the AI to compare them or suggest questions to ask.",
        placeholder: "Two quotes to replace our water heater. Quote A: tank, install, haul away old one, $X. Quote B: tank, install, permit, expansion tank... Compare them and tell me what to ask.",
        hint: "List what each quote includes and ask: 'What's missing from each, and what should I ask?'",
      },
    ],
    recap: [
      "Gas, electrical panel and wiring, structural work, roofs and car brakes go to a licensed pro.",
      "Confident steps are not proof. The AI doesn't know your house or your local code.",
      "Use AI to describe the job, prepare questions and compare quotes line by line.",
      "Check licenses on the official board's website, and in an emergency call first.",
    ],
    vocab: [
      { term: "Licensed contractor", def: "A tradesperson approved by your state or local board for a type of work, like electrical or plumbing." },
      { term: "Written estimate", def: "A quote on paper or email listing the work, materials and price, so you can compare." },
      { term: "Load-bearing", def: "A wall, beam or post that holds up part of the structure above it." },
    ],
    tryIt: "Write down one job you've been putting off and ask the AI: DIY or pro, and what should I ask before hiring?",
  },
};

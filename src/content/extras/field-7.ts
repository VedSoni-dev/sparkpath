import type { LessonExtra } from "@/lib/types";

export const EXTRAS_FIELD_7: Record<string, LessonExtra> = {
  "ai-in-engineering-and-design/specs-standards-and-ai": {
    hook: "A requirement nobody can test is just a hope. Can an AI help turn hopes into numbers without making them up?",
    goals: [
      "Rewrite a vague requirement as a testable one",
      "Use AI to structure messy notes into draft requirements and open questions",
      "Explain why a quoted standard clause must be checked in the real document",
    ],
    examples: [
      {
        type: "example",
        title: "From email to requirements table",
        context: "Product startup",
        setup: "Nadia, a mechanical engineer, gets a two-page customer email about a handheld sensor housing.",
        steps: [
          "She pastes the email into an approved AI tool and asks: 'List every requirement as a numbered statement. Mark which have a number, and list questions for anything vague.'",
          "The AI returns 14 statements. Six have numbers (IP rating target, drop height 1.0 m, weight under 300 g). Eight say things like 'rugged' and 'comfortable'.",
          "It also lists questions: 'Which drop surface? What temperature range? What does comfortable mean in grams or dimensions?'",
          "Nadia sends those questions to the customer. The answers become the real requirements.",
        ],
        takeaway: "AI is good at structuring text and spotting what is missing. The numbers still come from the customer and from engineering judgment.",
      },
      {
        type: "example",
        title: "Traceability to tests",
        context: "Medical device team",
        setup: "Tomasz's team has 40 requirements and needs each one linked to a verification test before a design review.",
        steps: [
          "He gives the AI the list and asks for a table: requirement ID, test method, pass criterion, and which requirements have no test yet.",
          "The AI returns the table and flags 7 requirements with no measurable criterion, such as 'shall be easy to clean'.",
          "Tomasz and the team rewrite those seven with numbers and agreed methods, and the quality engineer reviews the table.",
          "Nothing leaves the building: they used a company-approved tool because the specs are confidential.",
        ],
        takeaway: "A traceability table is tedious and mechanical, so it suits AI. The review and the acceptance criteria belong to the team.",
      },
      {
        type: "example",
        title: "The clause that did not exist",
        context: "When it goes wrong",
        setup: "Ibrahim asks a chatbot which clause of a pressure equipment standard sets the minimum wall thickness.",
        steps: [
          "The chatbot answers with a clause number and a formula, in confident language.",
          "Ibrahim opens the licensed copy of the standard his employer holds. That clause number covers a different topic.",
          "He asks the chatbot for its source. It apologises and gives a different clause, also wrong.",
          "He finds the right section by using the standard's index, reads the actual formula, and writes the real reference in his report.",
        ],
        takeaway: "A specific-looking citation proves nothing. Read the controlled document, and use the AI only to point you toward topics.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which requirement is best written?",
        options: [
          "The cable shall withstand repeated bending in normal use without any loss of performance over its design life.",
          "The cable shall survive 10,000 bends at a 30 mm radius with no continuity loss, per the agreed test.",
          "The cable shall be at least as durable as the previous model and meet industry flexibility standards.",
        ],
        answer: 1,
        explain: "It states a number, a condition and a measurable pass criterion. The others rely on phrases like 'normal use' or 'as durable' that cannot be tested.",
      },
      {
        type: "sort",
        title: "AI task or engineer's decision?",
        bins: ["AI can draft", "Engineer decides"],
        items: [
          { text: "Group 60 customer comments by theme", bin: 0 },
          { text: "Choose the design life of a bridge component", bin: 1 },
          { text: "Reformat requirements into a template", bin: 0 },
          { text: "Decide the acceptance criterion for a safety test", bin: 1 },
          { text: "List questions to ask the customer", bin: 0 },
        ],
        explain: "Structuring and listing questions is language work. Setting safety-relevant limits and acceptance criteria is judgment owned by the engineer.",
      },
    ],
    recap: [
      "A good requirement has a number, a unit, a condition and a test.",
      "AI is strong at structuring notes, spotting vague words and listing open questions.",
      "Standards are controlled documents: read the clause yourself.",
      "Confidential specs go only into tools your employer approves.",
    ],
    vocab: [
      { term: "Requirement", def: "A statement of what a design must do, written so it can be tested." },
      { term: "Traceability", def: "A link from each requirement to the test or review that shows it was met." },
      { term: "Verification", def: "Checking that the design meets its stated requirements." },
    ],
    tryIt: "Take any three-sentence brief you have written and ask an AI to list every vague word and the question that would replace it with a number.",
  },

  "ai-in-engineering-and-design/calculations-you-can-trust": {
    hook: "An AI gives you a number with a straight face. How do you find out in one minute whether it is right?",
    goals: [
      "Carry units through a calculation to catch errors",
      "Do a quick order-of-magnitude check before trusting a result",
      "Ask AI for a calculation as inspectable code instead of a bare number",
    ],
    examples: [
      {
        type: "example",
        title: "Unit slip in a hand check",
        context: "Plant maintenance",
        setup: "Kofi asks an AI how much a 2 m long steel rod grows when it warms up by 50 C.",
        steps: [
          "Kofi writes the formula himself: delta L = alpha x L x delta T, with alpha about 12e-6 per C for steel.",
          "For a 2 m rod and a 50 C rise: 12e-6 x 2 x 50 = 0.0012 m, which is 1.2 mm.",
          "The AI had said '12 mm'. A factor of ten is a red flag even without the exact formula, since steel rods do not visibly grow by a centimetre over 50 C.",
          "He asks the AI to show the working. It had converted 2 m to 20 dm in one step and never converted back.",
        ],
        takeaway: "A rough hand estimate takes a minute and catches factor-of-ten mistakes. Ask for the working so you can see where a slip happened.",
      },
      {
        type: "example",
        title: "A reusable spreadsheet",
        context: "Civil design office",
        setup: "Mei needs to check bending stress for 25 different beam sizes and wants repeatable results.",
        steps: [
          "Instead of asking for 25 answers, she asks the AI to write a spreadsheet layout: inputs in labelled cells with units, one row per beam, formulas visible.",
          "She reads each formula, then tests row 1 against her own hand calculation. It matches to three figures.",
          "She changes one input deliberately (doubling the load) and checks the stress doubles. This is a sanity test of the sheet itself.",
          "She saves the sheet with a note on assumptions, so a colleague can reuse and review it.",
        ],
        takeaway: "Code or a spreadsheet shows its formula and can be rerun. Test it on one case you know and one deliberate change.",
      },
      {
        type: "example",
        title: "When the answer has no unit",
        context: "When it goes wrong",
        setup: "A student, Dara, pastes an AI result 'required thickness = 3.1' into a report.",
        steps: [
          "His supervisor asks: 3.1 what? Millimetres, inches, or a ratio?",
          "Dara checks the AI's working. Inputs were in mm and MPa, but one pressure was given in bar and used as if it were MPa.",
          "The corrected value is about ten times different, since 1 MPa equals 10 bar.",
          "He adds units to every line of his calculation and re-runs it before including it.",
        ],
        takeaway: "Mixed units are a classic hidden error. A result without a unit, inputs and assumptions is not yet a result.",
      },
    ],
    practice: [
      {
        "type": "makeover",
        "task": "Rewrite this request so you could check the answer instead of just trusting it.",
        "weak": "How much will a 2 m steel shelf bracket bend with a 50 kg load?",
        "weakReply": "It will bend about 3 mm.",
        "check": "The improved prompt gives the inputs with units (length, load, material or section), asks for the method or formula to be named, asks for a script or worked steps with intermediate values and units, asks it to list assumptions, and asks for a quick sanity check the learner can do by hand.",
        "hint": "A bare number cannot be checked. What would let you rerun or audit the working?"
      },
      {
        type: "quiz",
        question: "A calculation for the force to lift a 50 kg load gives 49 N. Quick sanity check?",
        options: [
          "49 N is correct, because the lift force is below the load's weight in kg",
          "Weight is about 50 x 9.8 = 490 N, so 49 N is ten times too small",
          "Forces are always about the same number as the mass in kg, so 49 N is right",
        ],
        answer: 1,
        explain: "Weight is mass times g, about 50 x 9.8 = 490 N. The reported 49 N is ten times too small, likely a dropped factor.",
      },
      {
        type: "quiz",
        question: "Which request gives you the most checkable answer?",
        options: [
          "Ask for the deflection and a confidence level, then ask it to double-check its own result.",
          "Ask it to explain the beam formula in words and give the final deflection to two decimals.",
          "Ask for a short script with units in the names that prints every intermediate value.",
        ],
        answer: 2,
        explain: "A script with units and printed steps can be audited and rerun. A self-check or a prose explanation can sound right and still hide the arithmetic.",
      },
    ],
    recap: [
      "Chat models can slip on arithmetic and units while sounding sure.",
      "Check three ways: units, order of magnitude, and an independent calculation.",
      "Ask for code or a spreadsheet so the formula is visible.",
      "Calculations that protect people still need a qualified engineer's review.",
    ],
    vocab: [
      { term: "Order of magnitude", def: "A rough size check by powers of ten, like whether an answer is about 1, 10 or 100." },
      { term: "Sanity check", def: "A quick test that a result is plausible before you rely on it." },
      { term: "Dimensional analysis", def: "Checking that units on both sides of an equation match." },
    ],
    tryIt: "Pick a calculation you know the answer to, ask an AI to solve it, and check units line by line.",
  },

  "ai-in-engineering-and-design/scripting-cad-and-simulations": {
    hook: "Forty design variants by hand is a week of clicking. Forty by script is a coffee break, if you can trust the script.",
    goals: [
      "Describe how parameters turn a CAD model into a repeatable script",
      "List checks to run on a script that drives a solver",
      "Decide what to keep in version control for a repeatable study",
    ],
    examples: [
      {
        type: "example",
        title: "A parametric enclosure",
        context: "Consumer electronics",
        setup: "Sofia designs a plastic housing and the circuit board keeps changing size.",
        steps: [
          "She asks a coding agent to write a script for her CAD tool's Python interface, taking length, width, wall thickness and screw boss positions from a parameters file.",
          "She reviews the script: variable names carry units, such as wall_mm, and the script prints every parameter when it starts.",
          "When the board grows 4 mm, she edits one number and regenerates the whole part.",
          "She commits the script and parameter file to version control, so any version can be rebuilt.",
        ],
        takeaway: "Parameters make a model repeatable. Naming units and printing inputs makes mistakes visible.",
      },
      {
        type: "example",
        title: "Sweeping a heat sink",
        context: "Thermal analysis",
        setup: "Arjun wants to see how fin spacing affects chip temperature, using a thermal simulation tool with a scripting interface.",
        steps: [
          "He asks the agent to loop over fin spacing from 2 to 6 mm in 0.5 mm steps, run the study, and save peak temperature to a CSV.",
          "Before the full sweep he runs one case and compares it with a simple hand estimate of thermal resistance. They agree within 15 percent.",
          "He runs the sweep and plots temperature against spacing. The curve is smooth with a minimum near 4 mm.",
          "He checks one point at the minimum with a finer mesh to see the result does not move.",
        ],
        takeaway: "Run one case, check it by hand, sweep, then spot-check with a finer mesh. Smooth curves are encouraging but not proof.",
      },
      {
        type: "example",
        title: "Right answer, wrong model",
        context: "When it goes wrong",
        setup: "Lucy's agent finishes a stress sweep and reports a clean table of results.",
        steps: [
          "Everything looks neat, but the stresses are about 100 times lower than her hand estimate.",
          "She opens the model and finds the geometry was built in metres while the loads were set in millimetre units, so the load was applied as a tiny force.",
          "The script ran without errors, because nothing in it checked units.",
          "She asks the agent to add a unit check at the start of the script and a printed summary of loads, then reruns. Now the results match her estimate.",
        ],
        takeaway: "A script that runs is not a script that is right. Cross-check against a hand calc and print units and loads.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Why keep a parametric script and its parameter file in version control?",
        options: [
          "So the exact study can be rebuilt and reviewed later",
          "Because the CAD program cannot save files otherwise",
          "So the solver runs faster",
        ],
        answer: 0,
        explain: "Version control records what was run and lets anyone rebuild and review a study. It does not speed up the solver.",
      },
      {
        type: "sort",
        title: "Check before or after the sweep?",
        bins: ["Before the sweep", "After the sweep"],
        items: [
          { text: "Print units and loads in a dry run", bin: 0 },
          { text: "Look at the stress plot for odd hot spots", bin: 1 },
          { text: "Hand-check a single case", bin: 0 },
          { text: "Refine the mesh at the best design to check the result holds", bin: 1 },
          { text: "Confirm the load is applied to the intended face", bin: 0 },
        ],
        explain: "Setup checks come first so a whole sweep is not wasted. Result checks come after, to see whether the answer is physically believable.",
      },
    ],
    recap: [
      "Scripting APIs let you generate and analyse parts from parameters.",
      "A coding agent can write the script, but you review it and run it.",
      "Always check one case by hand and print units and loads.",
      "Keep scripts and parameter files under version control.",
    ],
    vocab: [
      { term: "Parametric model", def: "A model defined by named values, so changing a value rebuilds the part." },
      { term: "Parameter sweep", def: "Running the same study over a range of values for one or more inputs." },
      { term: "Mesh", def: "The small elements a solver divides a shape into to compute results." },
    ],
    tryIt: "Write down five parameters that define something you design, with their units, as if they were in a configuration file.",
  },

  "ai-in-engineering-and-design/design-reviews-with-ai": {
    hook: "What if you walked into your design review already having answered the questions the skeptic will ask?",
    goals: [
      "Prompt an AI for failure modes and reviewer questions",
      "Explain why an AI's 'looks fine' is not a review",
      "Decide what design information is safe to share with a tool",
    ],
    examples: [
      {
        type: "example",
        title: "A failure-mode warm-up",
        context: "Robotics club",
        setup: "Camila's team is reviewing a gripper design for a competition robot.",
        steps: [
          "She writes a short description: servo-driven two-finger gripper, 3D-printed fingers, 2 kg object, 10 mm per second closing speed.",
          "She asks the AI for failure modes in a table: mode, cause, effect, how to detect it, mitigation.",
          "The table includes finger snapping at the root, servo stall, object slipping, and cable pinching. The team had not thought about the cable.",
          "They bring the table to the review as a starting point and add their own test results.",
        ],
        takeaway: "AI can widen the list of things to talk about. The team supplies facts, tests and decisions.",
      },
      {
        type: "example",
        title: "Playing the skeptic",
        context: "Hardware design review",
        setup: "Chen is presenting a bracket design and worries he has blind spots.",
        steps: [
          "He prompts: 'Act as a skeptical senior reviewer. Read this summary. List the ten weakest assumptions and what evidence would settle each.'",
          "The AI lists assumptions such as 'static load only', 'room-temperature operation', and 'bolts correctly torqued'.",
          "Chen realises the bracket will see vibration from a motor and no fatigue check exists.",
          "He adds a fatigue analysis and a vibration test plan before the real review.",
        ],
        takeaway: "Ask for assumptions and role-play a skeptic. Agreeable answers hide the weak points.",
      },
      {
        type: "example",
        title: "Shared in the wrong place",
        context: "When it goes wrong",
        setup: "Rosa pastes a customer's unreleased product drawings into a free public chatbot to speed up a review.",
        steps: [
          "She later reads her contract, which forbids sharing the customer's drawings with outside services.",
          "She tells her manager at once instead of hiding it.",
          "The company uses an approved tool for future work and, for this case, checks what the contract requires them to report.",
          "Rosa now strips names and dimensions into a generic summary when a tool is not approved.",
        ],
        takeaway: "Check the contract and policy before pasting. If something went wrong, report it promptly.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will produce the most useful review preparation?",
        options: [
          "Here is my design summary. Check it against best practice and tell me if it is ready for the review meeting.",
          "Here is my design summary. List failure modes with cause, effect and detection, and challenge my assumptions.",
          "Here is my design summary. Summarise the main risks in a short paragraph so I can read it on the way in.",
        ],
        answer: 1,
        explain: "A structured request with context and a challenge role gives material you can check. The others ask for a verdict or a short summary that is easy to skim and hard to verify.",
      },
      {
        type: "sort",
        title: "Safe to share with an unapproved tool?",
        bins: ["Likely fine", "Check first"],
        items: [
          { text: "A generic question about how fatigue works", bin: 0 },
          { text: "A client's unreleased CAD model", bin: 1 },
          { text: "A textbook beam problem", bin: 0 },
          { text: "Test data covered by an NDA", bin: 1 },
          { text: "Your own side-project idea with nothing confidential", bin: 0 },
        ],
        explain: "General knowledge questions are low-risk. Anything under contract or confidentiality needs approval before it leaves your control.",
      },
    ],
    recap: [
      "AI can prepare you with failure modes, assumptions and reviewer questions.",
      "Ask it to argue against the design, since models lean agreeable.",
      "Real test data and field history have to come from your team.",
      "Follow contract and company policy when sharing designs.",
    ],
    vocab: [
      { term: "FMEA", def: "Failure mode and effects analysis: a table of how something can fail, why, and what it causes." },
      { term: "Assumption", def: "Something you treat as true without having proved it for this design." },
      { term: "NDA", def: "A non-disclosure agreement: a contract promising to keep information confidential." },
    ],
    tryIt: "Describe a product you know well in five lines and ask an AI for the ten ways it might fail, then circle the ones you had not thought of.",
  },

  "ai-in-engineering-and-design/safety-critical-limits": {
    hook: "If a design fails and someone is hurt, 'the AI said it was fine' will not hold up. Who does sign?",
    goals: [
      "Explain why safety-critical decisions need an accountable, qualified engineer",
      "Separate AI-assisted drafting from sign-off",
      "Describe what to record when AI contributes to engineering work",
    ],
    examples: [
      {
        type: "example",
        title: "Where the line sits",
        context: "Structural office",
        setup: "Victor works for a firm designing a small footbridge.",
        steps: [
          "He uses AI to draft a checklist of load cases and a template for the calculation report. Those are drafting tasks.",
          "He runs the calculations in a validated spreadsheet and checks two by hand.",
          "The chartered engineer reviews the full design, asks about unusual loads like crowds and wind, and signs.",
          "The file records that AI helped with the checklist and template, and what was independently verified.",
        ],
        takeaway: "AI can draft and speed up. A named, qualified person owns the decision and the record shows it.",
      },
      {
        type: "example",
        title: "Medical device label",
        context: "Medical device startup",
        setup: "Hana's team uses AI to draft a risk analysis table for an infusion pump accessory.",
        steps: [
          "The AI proposes hazards like air in the line, wrong flow rate and cable disconnection.",
          "The team adds hazards from the clinical advisor and field complaints from similar products.",
          "Severity and probability ratings are set by the engineers and clinical staff, not copied from the AI.",
          "The quality manager reviews the document against the company's regulated process before release.",
        ],
        takeaway: "AI can widen a hazard list. Ratings, controls and approval stay inside the company's regulated process.",
      },
      {
        type: "example",
        title: "The overconfident green light",
        context: "When it goes wrong",
        setup: "Diego, new to a firm, asks a chatbot whether a bracket holding a heavy overhead light is safe.",
        steps: [
          "The chatbot says it should be fine for typical loads, with no questions about the actual weight or the wall behind it.",
          "Diego's supervisor asks about the fixing: is the wall solid concrete or plasterboard? Nobody had told the chatbot.",
          "The real situation is a plasterboard wall, and the fixings are unsuitable. The design is changed to fix into the structure.",
          "Diego learns to give the AI the actual conditions and to have a qualified person review anything that could fall on people.",
        ],
        takeaway: "The AI had no way to know the conditions. A safety answer without the facts is a guess.",
      },
    ],
    practice: [
      {
        "type": "chat",
        "goal": "You are using an AI to prepare the load calculation for a pedestrian footbridge handrail. Write the message that sets out how you want it to help, and where it must stop.",
        "check": "The learner says the AI is a drafting and checking aid, asks it to state assumptions and name the standard or code to be verified, asks it to flag uncertainty and anything it cannot know, and says a qualified engineer will review and sign off. It should not ask the AI to approve the design.",
        "placeholder": "I am drafting a handrail load check for a footbridge. Help me prepare it, but...",
        "hint": "Say what the AI should do, what it should flag, and who makes the final call."
      },
      {
        type: "quiz",
        question: "A team records that an AI helped draft a hazard list, and that two engineers reviewed and revised it. What does this record do?",
        options: [
          "Shows who was accountable and what was verified",
          "Replaces the need for a final review",
          "Moves legal responsibility to the AI vendor",
        ],
        answer: 0,
        explain: "A clear record supports review and accountability. It does not replace review or shift responsibility away from the professionals.",
      },
      {
        type: "sort",
        title: "Draft with AI, or leave to a qualified person?",
        bins: ["AI can draft", "Qualified person decides"],
        items: [
          { text: "A template for a calculation report", bin: 0 },
          { text: "Approving a design that protects people from falling", bin: 1 },
          { text: "A list of questions for the site inspection", bin: 0 },
          { text: "Choosing the safety factor for a lifting device", bin: 1 },
          { text: "Summarising a long inspection report for a meeting", bin: 0 },
        ],
        explain: "Templates, question lists and summaries support the work. Approvals and safety factors are accountable professional decisions.",
      },
    ],
    recap: [
      "Safety-critical work needs a qualified, accountable person to sign off, under the rules where you work.",
      "AI cannot hold a licence or take responsibility.",
      "Give AI the real conditions, and do not treat its answer as a verification.",
      "Record how AI was used and what was independently checked.",
    ],
    vocab: [
      { term: "Safety-critical", def: "Anything where a failure could seriously injure or kill someone." },
      { term: "Accountable engineer", def: "The qualified person who reviews the work and takes responsibility for it." },
      { term: "Independent verification", def: "A check of a result by a different method or person than the one who made it." },
    ],
    tryIt: "Think of one thing you rely on every day that could hurt someone if it failed, and write who you think is accountable for its design.",
  },

  "ai-in-design-and-architecture/mood-boards-and-concepts": {
    hook: "A client says 'something warm and modern.' How do you find out what that really looks like, fast?",
    goals: [
      "Write a brief that gives an image tool real constraints",
      "Ask for contrasting directions on purpose",
      "Explain why a mood image is not a design decision",
    ],
    examples: [
      {
        type: "example",
        title: "Three directions for a bakery",
        context: "A small bakery",
        setup: "Lina is designing the interior of a 40 square metre neighbourhood bakery.",
        steps: [
          "She writes a brief: narrow shopfront, morning light from the east, a visible oven, a queue that must not block the door.",
          "She asks the AI for three contrasting directions: Flour (pale, soft), Hearth (terracotta and dark wood), Market (bright, tiled, noisy).",
          "She describes each as a short text mood: palette, materials, lighting. The client reacts: love Hearth's warmth, dislike its dark ceiling.",
          "Lina carries the reaction forward: terracotta and wood with a light ceiling.",
        ],
        takeaway: "Contrast shows what the client likes. Their reactions are the real brief.",
      },
      {
        type: "example",
        title: "Student housing common room",
        context: "A college studio",
        setup: "Omar has a studio project on a shared common room for 20 students and a tight budget.",
        steps: [
          "He prompts the assistant for three moods that handle noise, many uses and cheap, tough materials.",
          "One mood uses felt panels and rugs for sound, another uses plywood furniture, another uses plants and curtains.",
          "Omar picks the ideas that fit the budget, sketches them himself, and notes which came from the AI.",
          "He tells his tutor what the tool was used for.",
        ],
        takeaway: "Tie the prompt to constraints like budget and use. Pick and sketch for yourself so the design is yours.",
      },
      {
        type: "example",
        title: "Pretty but impossible",
        context: "When it goes wrong",
        setup: "Grace's image tool gives a stunning lobby with a huge frameless glass wall and a floating stair.",
        steps: [
          "The client falls in love with the image and asks when it can be built.",
          "Grace realises the picture has no structure, no cost and no code behind it.",
          "She explains it is a mood image, then shows two buildable alternatives that keep the glass and light.",
          "From then on she labels mood images 'concept only' on the slide.",
        ],
        takeaway: "Mood images create expectations. Label them, and have buildable alternatives ready.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt is most likely to give a useful mood image for a dental clinic waiting room?",
        options: [
          "A modern, welcoming dental waiting room that feels premium, calming and trustworthy, high-quality photo.",
          "Dental waiting room in the style of a boutique hotel lobby, luxurious, dramatic lighting, 8k, award winning.",
          "Calm 25 m2 family dental waiting room, soft daylight, wipe-clean surfaces, warm wood, plants, children's corner.",
        ],
        answer: 2,
        explain: "It names the space, size, users, light and materials. Mood words and style tags give you the generic average.",
      },
      {
        type: "sort",
        title: "Mood or decision?",
        bins: ["Mood tool", "Needs real design work"],
        items: [
          { text: "A colour and texture feeling for the foyer", bin: 0 },
          { text: "Whether a beam can span 9 m", bin: 1 },
          { text: "Three lighting atmospheres to compare", bin: 0 },
          { text: "A stair's exact dimensions", bin: 1 },
          { text: "A reference for the cafe's cosy feel", bin: 0 },
        ],
        explain: "Feelings and atmospheres suit mood tools. Spans, dimensions and compliance need real design and engineering.",
      },
    ],
    recap: [
      "Use AI to explore a range of directions early.",
      "A specific brief gives results tied to your project.",
      "Ask for contrast on purpose so the client can react.",
      "A mood image is not a drawing, a structure or a cost.",
    ],
    vocab: [
      { term: "Mood board", def: "A collection of images and materials that shows the feeling of a design." },
      { term: "Brief", def: "The description of what a project needs, for whom, and within what limits." },
      { term: "Concept", def: "An early idea of a design, before the details are worked out." },
    ],
    tryIt: "Write a five-line brief for a room you know, then list three contrasting moods you would test.",
  },

  "ai-in-design-and-architecture/iterating-on-images-responsibly": {
    hook: "You tweak a prompt ten times and the image gets worse. What if you had changed only one thing each time?",
    goals: [
      "Change one variable per round when refining an image",
      "Start from your own reference instead of a blank prompt",
      "Label AI imagery honestly for clients and colleagues",
    ],
    examples: [
      {
        type: "example",
        title: "Testing facade materials",
        context: "Housing project",
        setup: "Elena has a massing model for a four-storey apartment block and wants to show materials options.",
        steps: [
          "She starts from a screenshot of her own massing model so the proportions stay fixed.",
          "Round 1: 'Keep this massing. Facade in pale brick.' Round 2: 'Same, but dark timber cladding.' Round 3: 'Same, but pale render with timber balconies.'",
          "Each round changes only the facade. She notes the prompt next to each image.",
          "The client compares three versions of the same building and picks the render with timber balconies.",
        ],
        takeaway: "Starting from your own model and changing one thing keeps comparisons fair.",
      },
      {
        type: "example",
        title: "Lighting study for a classroom",
        context: "School refurbishment",
        setup: "Marco is showing a school how a classroom looks in different light.",
        steps: [
          "He keeps the room view and furniture description the same and changes only the time of day: morning, noon, late afternoon.",
          "The images show where glare would land on desks, which gives the teachers something concrete to discuss.",
          "Marco marks them 'indicative lighting mood, not a daylight analysis'.",
          "For real glare and daylight numbers, a proper daylight simulation is done separately.",
        ],
        takeaway: "AI images illustrate a mood. Real performance comes from real analysis.",
      },
      {
        type: "example",
        title: "The invented view",
        context: "When it goes wrong",
        setup: "Yara's tool adds a mountain view behind a city site and her client treats it as a selling point.",
        steps: [
          "The real site faces a car park. The client has already told others about the view.",
          "Yara apologises and replaces the image with a photo-based version, showing the true surroundings.",
          "She adds a rule to her process: no added views, landmarks or trees that are not there or planned.",
          "She adds a label to every concept image: 'illustrative, not to scale'.",
        ],
        takeaway: "Do not let a render promise things the site does not have. Fix it early and label images.",
      },
    ],
    practice: [
      {
        "type": "makeover",
        "task": "Rewrite this edit request so the AI changes only what you want and the rest of the image stays put.",
        "weak": "Make it better and more realistic.",
        "weakReply": "[Image returned: faces smoothed, the logo redrawn with different letters, the street background replaced with another city.]",
        "check": "The improved prompt names one specific change, lists what must stay the same (for example the logo, text, faces and layout), asks for a small step rather than a full redo, and keeps the original or earlier version to compare.",
        "hint": "'Better' lets the AI change anything. Name one thing to change and what to lock."
      },
      {
        type: "quiz",
        question: "Version 4 of your image is better than version 5. What habit would have made it easy to go back?",
        options: [
          "Saving each version with the prompt that made it",
          "Always using the longest prompt possible",
          "Deleting earlier versions to avoid confusion",
        ],
        answer: 0,
        explain: "Keeping each version with its prompt lets you return to the best one and see what changed between them.",
      },
      {
        type: "sort",
        title: "Honest or misleading label?",
        bins: ["Honest", "Misleading"],
        items: [
          { text: "'Concept image, AI-assisted, materials indicative'", bin: 0 },
          { text: "A caption calling an AI view 'the view from your window'", bin: 1 },
          { text: "'Illustrative only, not to scale'", bin: 0 },
          { text: "No label on an image with materials outside the budget", bin: 1 },
        ],
        explain: "Honest labels tell the viewer what the image can and cannot promise. Misleading ones imply real views, materials or costs.",
      },
    ],
    recap: [
      "Change one variable per round and keep notes.",
      "Start from your own sketch, model or photo to hold proportions.",
      "Label AI images as concept imagery.",
      "Do not add views or materials that will not exist.",
    ],
    vocab: [
      { term: "Iteration", def: "Repeating a cycle of try, look and adjust to improve a result." },
      { term: "Reference image", def: "An image you give a tool as a starting point or guide." },
      { term: "Massing", def: "The overall size and shape of a building before detail is added." },
    ],
    tryIt: "Take one sketch of yours, write two prompts that differ in only one thing, and compare which part of the result changed.",
  },

  "ai-in-design-and-architecture/codes-specs-and-documents": {
    hook: "A chatbot tells you the minimum width of a corridor, with total confidence. Whose rules is it quoting?",
    goals: [
      "Use AI to draft and tidy design documents from your own data",
      "Explain why codes must be checked in the adopted edition",
      "Cross-check two documents using a list of mismatches",
    ],
    examples: [
      {
        type: "example",
        title: "A finish schedule from room data",
        context: "Small interiors firm",
        setup: "Paula has a room list with finishes in a messy spreadsheet and needs a clean schedule.",
        steps: [
          "She pastes the room data and a template into the AI tool and asks for a table: room, floor, walls, ceiling, notes.",
          "The AI fills it and flags three rooms where the wall finish is missing.",
          "Paula checks each row against her drawings, fills the gaps, and corrects one wrong entry the AI had guessed.",
          "She sends the schedule to the architect for review.",
        ],
        takeaway: "AI is quick at formatting your own data and spotting gaps. You check every row before it goes out.",
      },
      {
        type: "example",
        title: "Checking a spec against a schedule",
        context: "Architecture office",
        setup: "Kwame wants to find mismatches between a door schedule and the specification's hardware section.",
        steps: [
          "He pastes both and asks for a list of mismatches, each with the line it comes from in each document.",
          "The AI finds four: a door number missing in the spec, two different closer types, and a fire-rated door without matching hardware.",
          "Kwame verifies each against the source documents and confirms three; the fourth was a typo in the AI's reading.",
          "He corrects the real three and issues the update.",
        ],
        takeaway: "Ask for specific mismatches with sources so you can confirm each one.",
      },
      {
        type: "example",
        title: "The wrong country's rule",
        context: "When it goes wrong",
        setup: "Imani asks a chatbot for the minimum stair width for a small public building.",
        steps: [
          "It gives a number and calls it 'the code'.",
          "Imani asks which code, edition and jurisdiction. The chatbot admits it is describing a rule from a different country.",
          "She looks up the adopted code for her building's location and checks for local amendments.",
          "Her project architect, the licensed professional, confirms the requirement and the authority's plan reviewer agrees at submission.",
        ],
        takeaway: "Code rules depend on place, edition and use. Verify at the source and let the licensed professional confirm.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the safest use of an AI assistant with a building code?",
        options: [
          "Ask it to summarise the code for your building type and rely on the summary for your design checks",
          "Paste the code section you hold, ask for the requirements it contains, then check the list against the text",
          "Ask whether your design complies, then ask it to quote the clause so you can see its source",
        ],
        answer: 1,
        explain: "Working from the actual text and checking the output against it is reliable. A summary from memory, or a quoted clause you have not verified, can be invented.",
      },
      {
        type: "sort",
        title: "Who is the source of truth?",
        bins: ["Your project documents", "Adopted code or authority"],
        items: [
          { text: "The finishes in room 204", bin: 0 },
          { text: "Required fire rating of a corridor wall", bin: 1 },
          { text: "Door count in the schedule", bin: 0 },
          { text: "Accessibility requirements for the entrance", bin: 1 },
        ],
        explain: "Your own project facts live in your documents. Legal requirements live in the adopted code and with the authority having jurisdiction.",
      },
    ],
    recap: [
      "AI speeds up drafting and tidying from your own project data.",
      "Codes are local, edition-specific legal documents.",
      "Verify requirements at the source and with the responsible professional.",
      "Ask for lists of mismatches you can confirm.",
    ],
    vocab: [
      { term: "Specification", def: "A written description of the materials, products and workmanship a project requires." },
      { term: "RFI", def: "Request for information: a formal question from the contractor to the design team." },
      { term: "Authority having jurisdiction", def: "The body that enforces the code where the building is located." },
    ],
    tryIt: "Take a small list of rooms and finishes and ask an AI to format it as a schedule, then check each line.",
  },

  "ai-in-design-and-architecture/presenting-to-clients": {
    hook: "The client does not want your whole design process. What do they need to hear in five minutes?",
    goals: [
      "Shape a design story around the client's decision",
      "Use AI to produce plain-language explanations and likely questions",
      "Check every figure before it reaches a client",
    ],
    examples: [
      {
        type: "example",
        title: "Homeowner kitchen choice",
        context: "A family home",
        setup: "Tara has two kitchen layouts and a couple who must choose this week.",
        steps: [
          "She tells the AI: audience is a couple who cook together, decision is Layout A versus B, they worry about cost and mess.",
          "She asks for a one-page comparison in plain words and five likely questions with short answers.",
          "The draft is good but states a price difference of 4,000 that Tara knows is 6,500 from her quote. She corrects it.",
          "She presents the comparison with the right numbers and the couple decides.",
        ],
        takeaway: "Give audience and decision. Check every number against your own documents.",
      },
      {
        type: "example",
        title: "Community meeting",
        context: "Public library board",
        setup: "Ahmed presents a library extension to a volunteer board with no design background.",
        steps: [
          "He asks the AI for a ten-minute script that explains the plan in three steps without jargon and ends with the decision needed.",
          "He edits it to remove two claims he cannot back up and adds his own examples from the town.",
          "He prepares the likely questions: noise, cost, construction disruption, and rehearses answers aloud.",
          "At the meeting he says the images are concept only and shows a timeline from the real project plan.",
        ],
        takeaway: "AI can draft the script, and you make it true, local and yours.",
      },
      {
        type: "example",
        title: "A promise in the summary",
        context: "When it goes wrong",
        setup: "Beatriz's AI-written summary says the project is 'fully accessible and within budget'.",
        steps: [
          "She had never said either. Accessibility is still under review and the budget has a risk item.",
          "She edits the summary to say what is known: accessibility strategy is in progress, and the budget includes a stated allowance.",
          "She adds a rule for herself: read each sentence of an AI-written client document and ask where it comes from.",
          "The client receives an accurate summary that does not create a false promise.",
        ],
        takeaway: "Fluent text can contain claims you never made. Every promise needs a source in your documents.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which opening to a client presentation is the best?",
        options: [
          "A short recap of the brief, then a walk through each option in the order you explored it",
          "What you propose, why it fits their goals, and the decision you need from them",
          "The three strongest images shown without comment, so the design speaks for itself",
        ],
        answer: 1,
        explain: "Clients need the proposal, its reason and the decision. Process detail can be offered after.",
      },
      {
        type: "sort",
        title: "Check before sending",
        bins: ["Must verify against documents", "Style choice"],
        items: [
          { text: "Costs and dates in the summary", bin: 0 },
          { text: "Choice of a friendly tone", bin: 1 },
          { text: "Claims about accessibility or compliance", bin: 0 },
          { text: "Order of the slides", bin: 1 },
        ],
        explain: "Facts, figures and compliance claims need sources. Tone and order are your own presentation choices.",
      },
    ],
    recap: [
      "Build the story around the client's decision.",
      "Tell AI the audience, what they know and what they must decide.",
      "Check every figure and claim against project documents.",
      "Protect client confidentiality when using tools.",
    ],
    vocab: [
      { term: "Audience", def: "The people you are speaking to, with their knowledge and concerns." },
      { term: "Plain language", def: "Clear everyday words that keep the meaning without jargon." },
      { term: "Client brief", def: "The client's stated goals and limits for the project." },
    ],
    tryIt: "Explain one technical feature of a building you know to a friend in three sentences, then ask an AI to do the same and compare.",
  },

  "ai-in-design-and-architecture/credit-copyright-and-originality": {
    hook: "An AI image tool can echo a style in seconds. Does that make the result yours to sell as original?",
    goals: [
      "Identify practices that are usually fine, need checking, or should be avoided",
      "Describe how to record your own contribution",
      "Explain why disclosure and credit matter in design work",
    ],
    examples: [
      {
        type: "example",
        title: "Brainstorming from your own brief",
        context: "A freelance studio",
        setup: "Joon uses AI to brainstorm ideas for a cafe entrance, using only his own brief and sketches.",
        steps: [
          "He reads the tool's terms and checks they allow commercial use for client work.",
          "He asks for general ideas, such as a deep porch, a bench by the window, or a threshold planting bed.",
          "He sketches his favourite two himself and keeps the sketches, versions and notes.",
          "His client contract mentions AI use, so he tells them what he used it for.",
        ],
        takeaway: "Own brief, checked terms, your own sketches and honest disclosure form a solid foundation.",
      },
      {
        type: "example",
        title: "A reference you do not own",
        context: "A design student's portfolio",
        setup: "Mina wants to upload a photographer's building image into a tool to restyle it for her portfolio.",
        steps: [
          "She asks herself whether she has the right to use the photo this way. She does not.",
          "She emails the photographer to ask for permission and goes ahead only if she receives it.",
          "Meanwhile she uses her own photo of a similar building as the reference.",
          "In the portfolio she credits the original photographer wherever the work draws on theirs.",
        ],
        takeaway: "Other people's work needs permission or a licence. Credit what you draw on.",
      },
      {
        type: "example",
        title: "Passing off a style",
        context: "When it goes wrong",
        setup: "Dev prompts a tool to design 'exactly like' a living architect's signature work and presents it to a client as original.",
        steps: [
          "The client recognises the style and asks whether it is a copy.",
          "Dev has no real answer, since the result mirrors someone else's recognisable features.",
          "He has damaged trust and risks a dispute, and no one can say what he contributed.",
          "Next time he starts from his own brief and general principles, keeps records, and credits any inspiration.",
        ],
        takeaway: "Imitating a living designer and calling it original misleads the client. Build from your own thinking and credit your influences.",
      },
    ],
    practice: [
      {
        "type": "chat",
        "goal": "You used AI images plus your own sketches for a client's logo concepts. Ask the AI to help you write a short, honest process note for the client.",
        "check": "The learner states what the AI did and what they did themselves (sketches, selection, edits), names the tool, asks the note to avoid overclaiming ownership or guaranteeing originality, and asks the AI to flag what the learner should verify, such as licences or similarity to existing marks.",
        "placeholder": "Help me write a short note for my client about how I made these logo concepts. I sketched three ideas by hand, then used...",
        "hint": "Be specific about who did what, and ask the AI not to claim more than is true."
      },
      {
        type: "quiz",
        question: "Which habit best protects your claim to your own design?",
        options: [
          "Putting a copyright notice on every image, which protects it without anything else",
          "Keeping sketches, versions, prompts and notes about your decisions",
          "Saving only the final image and deleting the drafts to keep files tidy",
        ],
        answer: 1,
        explain: "A record of your process shows your thinking and contribution. A notice or a final image alone does not.",
      },
      {
        type: "sort",
        title: "Fine, check, or avoid?",
        bins: ["Generally fine", "Check first", "Avoid"],
        items: [
          { text: "Brainstorm from your own brief", bin: 0 },
          { text: "Using a client's confidential file in a public tool", bin: 1 },
          { text: "Claiming AI work is entirely hand-made", bin: 2 },
          { text: "Reading the tool's licence before using output commercially", bin: 0 },
          { text: "Using someone else's photo as a reference without permission", bin: 1 },
        ],
        explain: "Your own ideas and reading terms are low-risk. Others' work and confidential files need permission, and misrepresenting authorship should be avoided. For real disputes ask a qualified lawyer.",
      },
    ],
    recap: [
      "Rules about training data and output ownership differ between places and are still developing. Ask a lawyer for real cases.",
      "Read tool terms and your client contract.",
      "Do not use others' work or confidential files without rights or permission.",
      "Be honest about AI use, credit sources and keep your process records.",
    ],
    vocab: [
      { term: "Copyright", def: "A legal right that lets creators control how their original work is copied and used." },
      { term: "Licence", def: "Permission, with terms, to use someone else's work in a stated way." },
      { term: "Attribution", def: "Crediting the people whose work you drew on." },
    ],
    tryIt: "Pick an image tool or assistant you use and find its terms about commercial use, then write down one thing they allow and one they do not.",
  },
};

import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_7: Record<string, Lesson[]> = {
  "ai-in-engineering-and-design": [
    lesson("specs-standards-and-ai", "Specs, standards and AI", 0, 10, [
      card(
        "A spec is a promise you can test",
        [
          "Engineering work starts from requirements: statements a design must meet, written so someone can later prove it did or did not. 'The pump shall deliver 20 L/min at 3 bar, measured at the outlet, for 5,000 hours' can be tested. 'The pump should be quiet and reliable' cannot.",
          "AI is genuinely useful here. It can turn a rambling customer email into a draft requirements list, flag vague words (fast, robust, user-friendly), split compound requirements, and build a traceability table linking each requirement to a test. All of that is language work, and language work is what these models do well.",
          "Standards are the trap. Models can quote a clause number and wording that sound perfect and are wrong, from the wrong edition, or invented. A standard is a controlled document you buy or access through your organisation. Use AI to find which topics to look up, then read the actual clause yourself.",
        ],
        "think",
      ),
      sort(
        "Testable requirement or vague wish?",
        ["Testable", "Vague"],
        [
          ["The housing shall withstand a 1.2 m drop onto concrete with no cracks, 6 drops, 6 orientations.", 0],
          ["The enclosure should feel premium and durable.", 1],
          ["Battery life shall be at least 10 h at 25 C under the defined usage profile.", 0],
          ["The system must be fast and easy to maintain.", 1],
          ["Output ripple shall not exceed 50 mV peak-to-peak at full load.", 0],
        ],
        "A testable requirement has a number, a unit, a condition and a way to measure. Words like fast, robust and premium hide the real number.",
      ),
      makeover(
        "A customer wrote: 'The bracket needs to be strong and light.' Rewrite this prompt so the AI helps you draft testable requirements and asks about what is missing instead of guessing.",
        "Write requirements for a strong light bracket.",
        "1. The bracket shall be strong. 2. The bracket shall be lightweight. 3. The bracket shall be corrosion resistant. 4. The bracket shall comply with all applicable standards.",
        "The improved prompt gives context (load, mounting, environment), asks for measurable requirements with units and test methods, asks the AI to list its assumptions and the questions it needs answered, and says not to cite standards it cannot verify.",
        "Give the load case and environment, ask for numbers plus a test method, and tell it to list open questions rather than invent values.",
      ),
      quiz(
        "An AI assistant says 'Clause 6.3.2 of the standard requires a minimum safety factor of 2.0.' What should you do?",
        [
            "Copy it in, since a clause number that specific is unlikely to be invented",
            "Open the current edition and read the clause yourself before relying on it",
            "Ask the AI for the clause wording and use it if the wording matches your memory",
        ],
        1,
        "A confident clause number is not evidence. Models can blend editions or invent clauses, and asking if it is sure just gets more confidence. The controlled document is the source.",
      ),
      quiz(
        "Which job is the best fit for AI in the requirements stage?",
        [
            "Deciding which safety factor the final design should use, based on similar past projects",
            "Checking the draft requirements are complete, so the team can skip the review meeting",
            "Turning 40 pages of messy meeting notes into a draft requirements table",
        ],
        2,
        "Summarising and structuring text is low-risk and easy to check. Setting safety factors and declaring completeness are engineering judgments that belong to the responsible engineer.",
      ),
      cel("Spec Sharpener", 30, "You use AI to sharpen requirements and still read the standard yourself."),
    ]),
    lesson("calculations-you-can-trust", "Calculations you can trust", 1, 11, [
      card(
        "Arithmetic is where chat models slip",
        [
          "A language model predicts plausible text. It does not run a calculator inside its head, so long chains of arithmetic, unit conversions and sign errors can go wrong while the answer still looks neat. The risk is highest when the output is a single confident number with no working shown.",
          "Build a habit of three checks. First, units: carry them through every line and make sure the final unit is the one you expected (N, Pa, m/s, not a mystery). Second, order of magnitude: estimate by hand in 30 seconds and see whether the AI's number is in the same ballpark. Third, an independent calculation: a spreadsheet, a script, or a hand calc from a different route.",
          "The best use is to have AI write the calculation as code or a spreadsheet you can inspect, rather than asking for a bare number. Code shows its formula, runs the same way every time, and can be rerun with new inputs.",
        ],
        "think",
      ),
      quiz(
        "Water flows at 0.01 m^3/s through a pipe of 0.1 m inner diameter. Mean velocity is Q divided by area, and area is pi times d squared over 4. The AI reports 0.318 m/s. What is the likely mistake?",
        [
          "It used pi times d squared and forgot the divide by 4, making area 4 times too big",
          "It converted litres to cubic metres twice",
          "It used the radius where the diameter belongs and the answer is otherwise right",
        ],
        0,
        "Correct area is about 0.00785 m^2, so velocity is about 1.27 m/s. Forgetting the /4 gives area 0.0314 m^2 and velocity 0.318 m/s, exactly one quarter. A quick hand check catches it.",
      ),
      compare(
        "Bare number or inspectable calculation?",
        [
          "Bare number",
          "What is the bending stress in a 50 mm x 10 mm rectangular steel bar, 1 m long, cantilevered with 200 N at the free end?",
          "The bending stress is about 24 MPa.",
        ],
        [
          "Show the work",
          "Same bar: 50 mm wide and 10 mm deep, loaded in the 10 mm depth direction, 1 m cantilever, 200 N at the tip. Write a short Python function with units in the variable names, show the formula for sigma = M*c/I, and print each intermediate value. State your assumptions.",
          "Assumptions: loading across the 10 mm depth, static, linear elastic, self-weight ignored.\nM = F*L = 200 N * 1 m = 200 N*m\nI = b*h^3/12 = 0.05 * 0.01^3 / 12 = 4.17e-9 m^4\nc = h/2 = 0.005 m\nsigma = M*c/I = 200*0.005/4.17e-9 = 2.4e8 Pa = 240 MPa\nNote: this is high for many structural steels. Check against the material's yield strength and the intended load direction.",
        ],
        "The bare '24 MPa' is off by a factor of 10 and gives you no way to see why. The worked version exposes assumptions and flags the problem. Always ask for working you can audit.",
      ),
      sort(
        "How should each calculation be checked?",
        ["Quick hand estimate", "Independent script or spreadsheet", "Needs licensed engineer review"],
        [
          ["Converting 750 kPa to bar before you paste it into a report", 0],
          ["Sizing 30 repeated rows of beam deflections for a parts list", 1],
          ["Load rating for a lifting beam that will carry people", 2],
          ["Checking a motor torque figure looks reasonable (within 2x)", 0],
          ["A pressure vessel wall thickness calculation for a real plant", 2],
          ["Sweeping a pump curve over 50 flow rates", 1],
        ],
        "Small sanity checks need a quick estimate, repeated numeric work wants code you can rerun, and anything that protects people goes to a qualified engineer whatever tool did the arithmetic.",
      ),
      quiz(
        "Your AI gives a final answer of '4.2' for a stress. What is the first thing missing?",
        [
            "A longer and more detailed explanation in friendlier wording",
            "A unit and the inputs and assumptions that produced it",
            "A second AI to run the same calculation and agree",
        ],
        1,
        "A number without a unit is not an engineering result. Without inputs and assumptions you cannot check or reproduce it, and a second AI can share the same error.",
      ),
      cel("Number Skeptic", 35, "You check units, magnitude and method before trusting a figure."),
    ]),
    lesson("scripting-cad-and-simulations", "Scripting CAD and simulations", 2, 12, [
      card(
        "Let the script do the repeating",
        [
          "Many CAD and simulation tools expose a scripting interface, often in Python. Instead of clicking through the same steps 40 times, you describe the geometry or study as parameters and run a script. This is called parametric work: change a number, regenerate the part, rerun the analysis.",
          "A coding agent is a good partner for this. It can write a script that builds a bracket from named parameters, loops over thicknesses or hole positions, runs a solver, and writes results to a CSV and a plot. You review the script, run it, and keep it in version control so the study is repeatable.",
          "The risks are specific. A script can run happily on wrong units, a mesh that is too coarse, or loads applied to the wrong face. Always check the first result against a hand calc, look at the model visually, and make the agent print its parameters and units at the start of every run.",
        ],
        "think",
      ),
      trace(
        "A coding agent sweeps bracket thickness",
        [
          ["user", "Using our CAD scripting API, build the L-bracket from params.json, run the static study at 800 N, and sweep thickness from 3 to 8 mm. Report max stress and mass for each."],
          ["think", "Read params.json first and confirm units before building any geometry."],
          ["call", "read params.json  ->  {\"leg_mm\": 60, \"width_mm\": 30, \"hole_dia_mm\": 8, \"load_N\": 800, \"material\": \"steel_s235_like\"}"],
          ["call", "run build_bracket.py --thickness 5 --dry-run  (prints parameters and units, no solve)"],
          ["result", "Units: mm, N, MPa. Volume 11,400 mm^3, mass 0.089 kg. Load applied to face 'hole_inner'.", "Good practice: the script prints units and what each load is applied to."],
          ["guard", "Hand check: leg 60 mm, 800 N gives M = 48 N*m. Section b*t^2/6 = 30*25/6 = 125 mm^3 gives about 384 MPa nominal at 5 mm.", "A hand calc before trusting the solver. If the solver disagrees by 10x, something is wrong."],
          ["call", "run sweep.py  (thickness 3..8 step 1, 6 solves)"],
          ["result", "t=3: 1067 MPa | t=4: 600 | t=5: 392 | t=6: 267 | t=7: 196 | t=8: 150. Mass 0.053 to 0.142 kg. Results saved to sweep.csv.", "t=5 solver value 392 MPa vs hand 384 MPa: close, so the setup is plausible."],
          ["human", "Engineer reviews the plot, checks the load face in the 3D view, then selects t=6 for the next step.", "Choosing the design and judging the stress concentrations stays with the engineer."],
          ["final", "Sweep done. Thickness 6 mm gives 267 MPa and 0.107 kg. Files: sweep.py, sweep.csv, stress_vs_thickness.png. Note: sharp inner corner not filleted, so real peak stress will be higher."],
        ],
        {
          at: 5,
          question: "Why does the agent compute a hand estimate before running the sweep?",
          options: [
            "To catch a wrong unit, load or setup before 6 solves are trusted",
            "Because solvers cannot run without a hand calculation",
            "To make the report longer",
          ],
          answer: 0,
          explain: "An independent rough number lets you spot a unit mistake or a wrongly applied load before you build a whole study on it.",
        },
        "Read how an agent drives a CAD and solver scripting interface, and where checks belong.",
      ),
      makeover(
        "You want an agent to write a parametric script for a mounting plate. Rewrite the prompt so the script is safe to review and rerun.",
        "Write a script to make a plate and test it.",
        "Here is a Python script that creates a plate. (The script uses mixed inch and mm values, hard-codes a 100 load on an unspecified face, and never prints parameters.)",
        "The improved prompt names the API or tool generically, lists parameters with units in a config file, asks for printed units and loads at the start, asks for a dry-run mode and a results CSV, and requires a hand-calc cross-check and comments on assumptions.",
        "Ask for named parameters with units, a dry run, printed assumptions, saved results and a cross-check.",
      ),
      sort(
        "Where does each issue get caught?",
        ["Script review", "Result check", "Both"],
        [
          ["A hard-coded 0.3 that should be 3 mm", 0],
          ["Peak stress at a sharp corner that depends on mesh size", 1],
          ["Load applied to the wrong face", 2],
          ["Results written to the wrong output file name", 0],
          ["Solution changes a lot when the mesh is refined", 1],
        ],
        "Review the script for what it says, check the results for what it did, and expect some errors (like the wrong load face) to need both views.",
      ),
      cel("Script Wrangler", 35, "You let scripts repeat the work and checks catch the mistakes."),
    ]),
    lesson("design-reviews-with-ai", "Design reviews with AI", 3, 10, [
      card(
        "A tireless second reader, not the reviewer of record",
        [
          "A design review is where people question a design before it is built: what are the loads, what happens if this fails, did we handle the edge case? AI can act as an extra reader that prepares you. Feed it your design summary and ask for failure modes, missing requirements and questions a reviewer might ask.",
          "Good reviews use structured prompts. Ask for an FMEA-style table (failure mode, effect, cause, how it is detected, what to do), a list of assumptions, or a check of your report against your own checklist. Always paste in only what you are allowed to share: unreleased designs and client data may be confidential, so use an approved tool and strip identifying details if policy requires.",
          "What AI cannot do is know your product, your physical test results or your company's lessons learned unless you tell it. It also tends to be agreeable. Ask it to argue against the design, and treat its list as prompts for the real review meeting, not as the review itself.",
        ],
        "think",
      ),
      chat(
        "Ask the AI to prepare you for a design review of a small battery-powered garden water pump. Give it some context and ask for failure modes plus the questions a reviewer would raise.",
        "The learner's message describes the design (even briefly), asks for failure modes or an FMEA-style list and for reviewer questions, and ideally asks the AI to challenge the design and state its assumptions.",
        "Our pump: 12 V battery, runs outdoors, 5 L/min...",
        "Give context, ask for failure modes with causes and effects, and tell it to push back rather than agree.",
      ),
      sort(
        "What can the AI contribute to the review?",
        ["Useful prep", "Needs real data or people"],
        [
          ["A list of possible failure modes to discuss", 0],
          ["Whether this weld survives 10 years of vibration on your machine", 1],
          ["Questions a skeptical reviewer might ask", 0],
          ["Results from your own fatigue test", 1],
          ["A check that your report covers each item on your checklist", 0],
          ["Company lessons learned from the last field failure", 1],
        ],
        "AI is good at structured prompts from text you give it. Real test data, field history and actual validation must come from your team.",
      ),
      quiz(
        "You paste a design summary and the AI replies 'Looks great, no concerns.' What is the best next move?",
        [
          "Treat it as a pass and skip the review meeting",
          "Prompt it to act as a skeptical reviewer and list the ten weakest assumptions",
          "Switch to a different AI and keep going until one says it looks great",
        ],
        1,
        "Models tend to agree. Giving a role that must find problems, and asking for assumptions, produces material you can actually check.",
      ),
      quiz(
        "Before pasting a client's unreleased drawing into a chatbot, what should you check first?",
        [
            "Whether your contract and company policy allow sharing it with that tool",
            "Whether the drawing is tidy and labelled clearly enough for the chatbot to read",
            "Whether the chatbot has a long enough context window for the whole drawing set",
        ],
        0,
        "Client designs are often covered by confidentiality agreements. Use only approved tools and share only what you are permitted to.",
      ),
      cel("Design Reviewer", 30, "You use AI to prepare for reviews while keeping the human review real."),
    ]),
    lesson("safety-critical-limits", "Safety-critical limits", 4, 11, [
      card(
        "When failure can hurt someone, a person is accountable",
        [
          "Safety-critical work covers anything where failure can injure or kill: structures, pressure equipment, lifting gear, medical devices, vehicles, electrical installations, aircraft. In many places such work must be reviewed and signed off by a licensed or chartered engineer, who takes personal and legal responsibility for it. The details vary by country and by discipline, so check the rules where you work.",
          "An AI tool cannot hold a licence, cannot be held responsible, and cannot take an oath. It also has no way to know about conditions it was never told, such as a corroded member, a changed load path or a site that differs from the drawings. So the rule is simple: AI can help you draft, calculate and check, but the accountable engineer must understand and own every safety decision.",
          "In practice that means keeping a record: what AI was used for, which results were independently verified, who reviewed, and what was signed. If you could not explain a number to the reviewer without saying 'the AI said so', it is not ready.",
        ],
        "think",
      ),
      sort(
        "Who decides?",
        ["AI can help draft or check", "Accountable engineer decides", "Both, with documented checks"],
        [
          ["A first-draft test plan outline for review", 0],
          ["Whether a lifting beam is safe to rate for people", 1],
          ["A script that sweeps design options for the engineer to choose from", 2],
          ["Final sign-off on a pressure vessel design", 1],
          ["A checklist of items for a pre-start safety walk-through", 0],
          ["The factor of safety for a medical device part", 1],
        ],
        "Drafts and comparisons are fair game. Safety factors, ratings and sign-offs are human, accountable decisions.",
      ),
      compare(
        "Two ways to use AI near a safety decision",
        [
          "Hands-off trust",
          "Check this crane runway beam is OK for a 5 tonne load. Just tell me yes or no.",
          "Yes, it is OK. A beam of that size handles 5 tonnes easily.",
        ],
        [
          "Supporting the engineer",
          "I am the responsible engineer. Here are my load cases, span, section and material. List the checks I need (bending, shear, deflection, local effects, fatigue), what inputs each needs, and which standard clauses I should look up. Do not give a pass or fail.",
          "Checks to perform: bending at midspan, shear at supports, deflection limit from your governing code, local flange and web effects at wheel loads, lateral-torsional buckling, fatigue for repeated cycles. Inputs missing: wheel spacing, dynamic factor, support conditions, duty class. Look up the load combination and deflection limit in the current edition of your applicable standard. This is a checklist for your own calculations.",
        ],
        "The first reply sounds reassuring and has no basis. The second helps the engineer do a more complete job, and keeps the decision with the person who signs.",
      ),
      quiz(
        "An engineer used AI to speed up a spreadsheet and the numbers match a hand check. Who is responsible for the result of a stamped design?",
        [
          "The AI vendor",
          "The engineer who reviews it and signs it",
          "Nobody, because the numbers matched",
        ],
        1,
        "Responsibility sits with the accountable professional. Matching a check reduces risk, but it does not transfer accountability to a tool or a vendor.",
      ),
      quiz(
        "A junior engineer wants to put 'verified by AI' as the sign-off on a calculation for a rooftop anchor. What is the best response?",
        [
            "Allow it if the AI shows its full working and lists the standards it used",
            "Allow it once a second AI tool has checked the same calculation and agrees with the answer",
            "Have a qualified engineer independently review and sign, and record where AI helped",
        ],
        2,
        "A tool cannot verify in the professional sense. A named, qualified person must review, and the record should show where AI helped.",
      ),
      cel("Safety First", 40, "You know where AI helps and where a licensed engineer must decide."),
    ]),
  ],
  "ai-in-design-and-architecture": [
    lesson("mood-boards-and-concepts", "Mood boards and concepts", 0, 10, [
      card(
        "Use AI to explore, not to decide",
        [
          "Early design is about range: many directions fast, so you and the client can react. An image generator or chat assistant can produce a dozen takes on a brief in minutes: warm and tactile, crisp and minimal, coastal, industrial. That is useful for a mood board, a conversation starter that shows feeling rather than a building.",
          "The quality of the exploration depends on the brief. 'A modern cafe' gives you the average cafe. 'A 60 square metre corner cafe in a former printing shop, brick walls, north light, a quiet reading corner, local ceramics, durable surfaces for heavy use' gives you something to react to.",
          "Treat every generated image as a mood, not a design. It has no structure, no code compliance, no real dimensions or materials that exist in a catalogue. Its job is to help the team and client say 'more of this, less of that', which then guides real design work.",
        ],
        "think",
      ),
      compare(
        "Same cafe, two briefs",
        [
          "Vague brief",
          "Make a mood board for a modern cafe.",
          "Mood A: white walls, light wood, plants, pendant lights, minimal. Mood B: dark wood, leather, industrial. Mood C: bright colourful. (Generic, could be any cafe anywhere.)",
        ],
        [
          "Specific brief",
          "Mood board for a 60 m2 corner cafe in a former printing shop. Brick walls, tall north-facing windows, a quiet reading corner, local ceramics on display, hard-wearing floors and counters. Customers are students and remote workers. Give 3 contrasting directions, each with palette, 3 materials, lighting character, and one line on how it supports the reading corner.",
          "Direction 1, Print Room: inky blue accents, exposed brick, steel shelving, warm task lamps; materials: brick, blackened steel, oak; lighting: pools of warm light over a calm base. Reading corner: sound-absorbing curtain and deep banquette. Direction 2, Kiln: ...",
        ],
        "Specifics about site, users and constraints give you directions that are different from each other and tied to the project. Ask for contrast on purpose.",
      ),
      makeover(
        "Rewrite this prompt for a text-to-image tool so the result is useful as one tile on a mood board for a small public library reading room.",
        "A beautiful library.",
        "(An image description: a grand domed library with endless shelves, gold light, marble columns, nothing like a small community space.)",
        "The improved prompt states room size and type, mood and light, materials, who uses it, the camera view (interior, eye level), and what to avoid, such as grand scale or marble. It should read like a brief, not a vague wish.",
        "Name the space, the people, the light, three materials, the viewpoint and what to avoid.",
      ),
      sort(
        "Which belongs on a concept mood board?",
        ["Good mood-board use", "Not a design decision"],
        [
          ["A palette and texture reference for the lobby", 0],
          ["A generated image used as proof that a cantilever will work", 1],
          ["Three contrasting lighting moods for the client to react to", 0],
          ["A generated stair used as the stair detail on the drawings", 1],
          ["A mood image to explain 'calm and tactile' to the team", 0],
        ],
        "Mood images carry feeling. They carry no structure, dimensions or code compliance, so they cannot stand in for design decisions.",
      ),
      quiz(
        "Why ask the AI for three contrasting directions instead of one best idea?",
        [
            "Because the AI gives its most accurate result when asked for several at once",
            "So you and the client can react and learn what you actually prefer",
            "Because the first idea an AI gives is usually wrong, so you need spares",
        ],
        1,
        "Contrast gives people something to push against. Their reactions (more of this, less of that) become the real brief.",
      ),
      cel("Concept Explorer", 30, "You get range from AI and keep the design thinking human."),
    ]),
    lesson("iterating-on-images-responsibly", "Iterating on images responsibly", 1, 10, [
      card(
        "Change one thing at a time",
        [
          "Image iteration is a loop: describe, look, adjust, repeat. Because generators vary a lot between runs, changing the whole prompt each time makes it hard to learn what caused what. Good practice is to change one variable per round (the time of day, a material, the viewpoint) and keep the rest of the description the same, noting which version came from which prompt.",
          "Many tools let you start from a reference image, such as your own sketch, a massing model screenshot or a photo of the site, and describe the change you want. Starting from your own base keeps proportions and layout under your control, which matters more than any single pretty result.",
          "Be honest about what the images are. Label AI-generated visuals as concept imagery when you share them, do not use them to imply real materials or site conditions, and do not present a render of something that cannot be built as a promise. Clients make money decisions from pictures.",
        ],
        "think",
      ),
      compare(
        "Rewriting everything or changing one variable",
        [
          "Change everything",
          "Round 3: Now make it a glass pavilion by a lake at sunset with a timber roof and a cosy feel and also add people and make it futuristic.",
          "(The result changes layout, style and mood all at once. You cannot tell which phrase caused the glass, the roof or the futuristic look, and the earlier version you liked is gone.)",
        ],
        [
          "Change one variable",
          "Keep the same view and the same massing from version 2. Change only the time of day to late afternoon, with warm low sun from the left. Do not change materials or layout.",
          "Version 3: same composition and materials as version 2, with a warm low light from the left, longer shadows and a softer sky. Everything else unchanged.",
        ],
        "One change per round means you learn what each phrase does and can go back to the version you liked.",
      ),
      sort(
        "Honest or misleading use of an AI render?",
        ["Honest", "Misleading"],
        [
          ["Labelled 'concept image, AI-generated, not to scale'", 0],
          ["Showing a render with a materials palette that the budget cannot afford, unlabelled", 1],
          ["Using a sketch of your own as the starting reference and saying so", 0],
          ["Adding a generated mountain view the real site does not have", 1],
          ["Telling the client which elements are placeholders", 0],
        ],
        "The test is whether the client will believe something false from the picture. Label it, and do not add views, materials or conditions that will not exist.",
      ),
      quiz(
        "Your generator produced a lovely image with a floating staircase. A client loves it. What should you do?",
        [
            "Check it with the structural engineer and cost it before showing it as an option",
            "Keep the image, add a footnote saying 'concept only', and let the client choose first",
            "Redraw the staircase by hand to look more realistic, then present it as planned",
        ],
        0,
        "The picture creates an expectation. Structural feasibility, cost and code are real questions that must be answered before anyone treats the image as a plan.",
      ),
      quiz(
        "You want to keep the shape of your massing model and just test different facade materials. Which approach fits?",
        [
            "Describe the whole building from scratch each time, with only the facade wording changed",
            "Ask for several new buildings each round and pick the facade you like best",
            "Start from a screenshot of your massing model and change only the facade wording",
        ],
        2,
        "Using your own model as the starting reference holds proportion and layout steady, so only the variable you chose changes.",
      ),
      cel("Responsible Iterator", 30, "You iterate on purpose and label what the images really are."),
    ]),
    lesson("codes-specs-and-documents", "Codes, specs and documents", 2, 11, [
      card(
        "Documents are where AI saves time and where it can hurt you",
        [
          "Design work produces a lot of text: specification sections, room schedules, finish schedules, meeting notes, RFIs (requests for information), door and window lists, addenda. AI can draft, tidy and cross-check these quickly, especially when you give it your own project data and a template to follow.",
          "Building codes and accessibility rules are different. They are legal documents that depend on the jurisdiction, the adopted edition, local amendments and the building's use. An assistant can explain a topic in general terms, but it may state a requirement from another country, an old edition or no edition at all. The authority having jurisdiction and the current adopted code are the sources of truth, and a licensed professional is responsible for compliance.",
          "A good workflow: you supply the source text (the section of the code you have, the manufacturer's data, the project brief), ask the assistant to draft or compare against it, then check every number and cross-reference yourself before it leaves the office.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this prompt so an AI drafts a specification section for interior paint that your team can actually edit and check.",
        "Write a paint spec.",
        "SECTION 09 91 00 PAINTING. The contractor shall paint all surfaces with high-quality paint. (Generic, no products, no finish levels, no references to project areas, nothing to verify.)",
        "The improved prompt supplies the project type, areas and substrates, the finish levels and colours from the schedule, the format or template to follow, and asks the AI to mark assumptions and anything needing the architect's decision, and not to invent product names or standards.",
        "Give the substrates, areas and finishes, the template, and ask it to flag assumptions rather than invent products.",
      ),
      sort(
        "Draft with AI, or confirm from the source?",
        ["AI can draft", "Confirm from the source"],
        [
          ["A first-draft RFI response letter", 0],
          ["Minimum clear width of an accessible route in your jurisdiction", 1],
          ["A formatted door schedule from your own data", 0],
          ["Whether an assembly meets the required fire rating", 1],
          ["Tidying meeting notes into action items", 0],
          ["The currently adopted edition of the building code", 1],
        ],
        "Formatting and drafting from your own information is safe to speed up. Legal and safety requirements must come from the adopted code and the authority, not from a model's memory.",
      ),
      quiz(
        "An assistant states a minimum corridor width as a specific number and says it is 'the code requirement'. What is the best use of that number?",
        [
            "Use it on the drawings, since a specific number is unlikely to be a guess",
            "Treat it as a lead and verify it in the code edition adopted for the site",
            "Ignore it, because assistants cannot be trusted with any numbers from a code",
        ],
        1,
        "It may be right for another place or edition, or wrong for this building type. Verify against the adopted code and ask the authority when in doubt.",
      ),
      quiz(
        "You ask an assistant to cross-check a finish schedule against the specification. What makes this most reliable?",
        [
            "Ask it from memory what the finish schedule probably says about each room and the spec",
            "Ask it for a yes or no on whether the two documents match, then move on",
            "Paste both documents and ask it to list mismatches, then you confirm each one",
        ],
        2,
        "Giving it both texts and asking for a list of specific mismatches gives you items to confirm. A yes or no hides what it missed.",
      ),
      cel("Document Detective", 30, "You speed up the paperwork and verify the rules at the source."),
    ]),
    lesson("presenting-to-clients", "Presenting to clients", 3, 10, [
      card(
        "Start from the client's question",
        [
          "Clients do not want every option. They want to understand what you propose, why, what it costs in money and time, and what you need from them. AI can help you turn a technical design story into a clear client-facing narrative: a one-page summary, a script for a 10-minute presentation, a list of likely questions with plain answers.",
          "Tailor the audience. A homeowner, a board of trustees and a planning committee each care about different things. Give the assistant who they are, what they already know and what decision they must make, and ask for jargon-free language that still says exactly what you mean.",
          "Keep your standards. Check that the story matches the drawings and the budget, that renders are labelled as concept, and that you have not promised more than you can deliver. Never paste a client's private information into a tool your contract or policy does not allow.",
        ],
        "think",
      ),
      chat(
        "Ask the AI to help prepare a short client presentation for a kitchen renovation: give the audience and the decision they need to make, and ask for a plain-language outline plus likely questions.",
        "The learner's message names the audience (for example a homeowner couple), the decision they need to make, asks for a plain-language outline or script, and asks for likely client questions with answers, ideally noting that numbers and facts will be checked by the designer.",
        "Our clients are a couple deciding between two layouts for their kitchen...",
        "Say who the audience is, what decision they face, and ask for an outline plus likely questions in plain language.",
      ),
      compare(
        "Jargon dump or client-ready",
        [
          "Jargon dump",
          "Explain the facade to the client.",
          "The facade uses a rainscreen cladding system with a ventilated cavity and thermal-break fixings to mitigate condensation risk and meet U-value targets.",
        ],
        [
          "Client-ready",
          "Explain the facade to a retired couple who want a warm, low-maintenance home. Use plain words, one analogy, and say what it means for comfort, upkeep and cost. Keep it under 120 words.",
          "Think of the outer wall like a raincoat with a small gap behind it. Rain stays out, and air can move behind to keep the wall dry. For you that means fewer damp problems, less repainting, and a warmer house in winter. It costs a bit more up front than plain render, and I will show you both options with prices.",
        ],
        "Say who the audience is and what they care about. The explanation stays accurate while it speaks about comfort, upkeep and cost.",
      ),
      quiz(
        "The AI wrote a summary saying the project 'will finish in 8 weeks'. Your schedule says 11 weeks. What should you do?",
        [
            "Send it, since the AI read the full project file and wrote the summary so fluently",
            "Correct it to your schedule and check every number against the project documents",
            "Change the project schedule to 8 weeks, since the AI may have seen newer data",
        ],
        1,
        "The project documents are the truth. Fluent text can contain wrong figures, so every date, price and quantity must be checked before it reaches a client.",
      ),
      quiz(
        "Which detail is best to give an AI when you want it to tailor a presentation?",
        [
            "Who the audience is, what they already know and what decision they need to make",
            "The project name, the style you like and a request to make it sound impressive",
            "The full slide deck from last time, so the AI can copy the same length and tone",
        ],
        0,
        "Audience, knowledge and decision let the assistant choose the right content, level and next step.",
      ),
      cel("Client Whisperer", 30, "You turn design thinking into a story the client can act on."),
    ]),
    lesson("credit-copyright-and-originality", "Credit, copyright and originality", 4, 11, [
      card(
        "Whose work is it?",
        [
          "Generative tools are trained on large collections of existing work, and the rules about training data, ownership of outputs and similarity to existing designs are still developing and differ between countries. This is not legal advice: for any real project, check the terms of the tool you use, your client contract and, when it matters, a lawyer who knows your jurisdiction.",
          "Several practical habits hold up everywhere. Read the licence terms of each tool you use for client work. Do not feed in other people's copyrighted images, drawings or confidential client material unless you have the right to. Do not prompt a tool to imitate a living designer's distinctive style and then present the result as original.",
          "Be transparent. Tell clients and employers when AI was used and for what, credit people whose work you drew on (including photographers and the designers behind reference images), and keep records of your process: your sketches, your decisions, your edits. Originality in practice is mostly your thinking and judgment, with AI as a tool.",
        ],
        "think",
      ),
      sort(
        "Fine, check first, or avoid?",
        ["Generally fine", "Check terms or permission first", "Avoid"],
        [
          ["Using AI to brainstorm layout ideas from your own brief", 0],
          ["Uploading a client's confidential drawings to a public chatbot", 1],
          ["Prompting for 'exactly in the style of' a named living architect and passing it off as yours", 2],
          ["Using AI-generated imagery in a client deck after reading the tool's licence for commercial use", 0],
          ["Using a photographer's image as a reference in a tool without a licence to do so", 1],
          ["Presenting an AI output as entirely hand-drawn work", 2],
        ],
        "Brainstorming from your own ideas is low-risk. Other people's work and confidential material need rights or permission, and passing off or misrepresenting authorship is a line to avoid.",
      ),
      quiz(
        "A client asks whether the concept images were made with AI. What is the best answer?",
        [
            "Say no, since you edited every image afterwards and the final work is yours",
            "Say they are 'digitally created', which is technically true and avoids a long discussion",
            "Tell them honestly which parts used AI and what you did, and check your contract",
        ],
        2,
        "Honest disclosure builds trust and avoids misrepresenting your work. Contracts may also have terms about AI use that you must follow.",
      ),
      compare(
        "Copying a style or developing your own",
        [
          "Imitate",
          "Generate a house exactly in the style of a famous living architect so I can pitch it as our design.",
          "(The output closely echoes recognisable signature features. Presenting it as your own invites claims of copying and misleads the client about who designed it.)",
        ],
        [
          "Develop",
          "Here is my own sketch and brief. Suggest three ways to develop the massing and the entrance sequence, drawing on general principles such as courtyard houses, daylight and privacy. Do not imitate any specific designer.",
          "Option 1: a courtyard plan with a low gate wing for privacy, with the living room opening to the courtyard for daylight. Option 2: ... Option 3: ... (General principles applied to your brief.)",
        ],
        "Anchor the work in your own brief and general design principles. Credit what you draw on, and the result stays yours to defend.",
      ),
      quiz(
        "Which record best supports your claim of authorship if someone asks?",
        [
            "The final render saved in high resolution with your name on it",
            "Your sketches, versions, prompts and the decisions you made and why",
            "The tool's own account history, since it saves every image you made there",
        ],
        1,
        "Process records show what you contributed. A final image alone shows nothing about how it was made.",
      ),
      cel("Fair Play", 35, "You use AI in a way that credits others, protects clients and keeps your work yours."),
    ]),
  ],
};

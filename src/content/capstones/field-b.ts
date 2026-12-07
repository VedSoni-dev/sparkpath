import type { Capstone } from "@/lib/types";

export const CAP_FIELD_B: Record<string, Capstone> = {
  "ai-in-scientific-research": {
    name: "a verified literature map",
    kind: "project",
    hook: "Leave with a literature map on your own research question where every claim links to a paper you opened and read.",
    goals: [
      "Search a field with AI and read the primary papers yourself",
      "Check every AI-made claim against the source before it enters your notes",
      "Write up your analysis plan and limits so a colleague could reproduce your work",
    ],
    brief: [
      "A literature map is the document you would hand a new lab member or a collaborator: the question, the key papers grouped by what they found, where they disagree, and what is still open. You'll build one on a question from your own work.",
      "AI is useful for finding candidates and drafting summaries. It also invents citations and misstates results. The rule here is simple: no claim goes in the map unless you opened the paper and found the passage that supports it.",
      "Good looks like a map a reviewer could audit line by line. Every claim has a reference you checked, every gap is named as a gap, and the methods note says exactly what the AI did and what you did.",
    ],
    bar: [
      { label: "Weak entry", text: "\"Studies show drug X reduces inflammation (Smith et al., 2021).\"" },
      { label: "Strong entry", text: "\"In a 48-patient randomized trial, X lowered CRP at 12 weeks versus placebo (Table 2); effect not seen at 24 weeks. Paper opened and checked: [DOI].\"" },
    ],
    stages: [
      {
        title: "The question and search plan",
        goal: "State your research question in one sentence and write the search plan: databases, search strings, date range, inclusion and exclusion rules.",
        why: "A vague question gives a vague map. Writing inclusion rules before you see results keeps you from only keeping papers that agree with you.",
        prompts: [
          "My research question: [question]. Help me sharpen it into one testable sentence, then suggest database search strings (PubMed, Scopus, arXiv, whichever fits) with synonyms and MeSH or equivalent terms. Don't list papers yet.",
          "Here is my question: [question]. Propose inclusion and exclusion criteria I should fix before searching, and name two ways my search could be biased.",
        ],
        checklist: ["The question could be answered by a specific kind of study", "My inclusion and exclusion rules are written before I look at results", "I named at least one way this search could miss relevant work"],
        placeholder: "Question: In adults with [condition], does [intervention] change [outcome]?\nDatabases: ...\nInclude: peer-reviewed, 2015 on, human studies...",
      },
      {
        title: "Papers I opened and read",
        goal: "List 8 to 12 key papers. For each, give the reference, the design and sample, the main finding, and one limit, taken from the paper itself.",
        why: "AI can fabricate plausible references and summarize abstracts that overstate the result. Reading the methods and results sections is the only check.",
        prompts: [
          "Suggest search directions and the kinds of papers I should look for on [question]. Do not invent specific citations. Tell me what to search for so I can find and open the papers myself.",
          "Here is the text of a paper I opened: [paste methods and results]. Summarize design, sample size, main result and stated limitations. Quote the sentence each point comes from.",
        ],
        checklist: ["I opened every paper listed, not just the abstract", "Every reference has a DOI or link I confirmed resolves to that paper", "Each entry states a limit, not only the headline result", "I deleted any suggestion I couldn't find"],
        placeholder: "1. Author, year, journal, DOI.\nDesign: RCT, n=...\nFinding: ...\nLimit: ...",
      },
      {
        title: "Claims and the evidence map",
        goal: "Group the papers into three to five claims the field makes, say which papers support or contradict each, and rate how strong the evidence is.",
        why: "A list of papers isn't a map. The value is in the groupings, the conflicts and your judgment of how much weight each claim can bear.",
        prompts: [
          "Here are my paper notes: [paste]. Group them into claims. For each claim list supporting and contradicting papers by my numbering, and flag where sample sizes, methods or populations differ. Use only my notes.",
          "Where do these papers disagree, and what in their methods could explain it? Point to my notes for each point.",
        ],
        checklist: ["Each claim cites papers by my numbering and nothing else", "Contradictions are shown, not smoothed over", "I rated evidence strength and can defend each rating", "No claim rests on a single small study without saying so"],
      },
      {
        title: "Verification pass",
        goal: "Re-check every claim in your map against its source and log what you changed, removed or downgraded.",
        why: "This is the audit that makes the document trustworthy. A log of corrections also tells a reader how much to trust the rest.",
        prompts: [
          "Here is my map and the passages I extracted: [paste]. For each claim, say whether the passage fully supports, partly supports or does not support it. Be strict and quote the gap.",
          "List the statements in my map that read as stronger than the evidence (words like proves, shows, causes) and suggest hedged wording.",
        ],
        checklist: ["I checked each claim against the passage, not against the AI's summary", "I logged at least the corrections I made", "Causal language only appears where the design supports it"],
        placeholder: "Claim 2: AI said 'reduces mortality'. Paper reports reduced hospitalization only. Changed.",
      },
      {
        title: "Methods note and open questions",
        goal: "Write the methods note (what AI did, what you did, what is not reproducible) and list the open questions and next experiments.",
        why: "Journals and funders increasingly ask how AI was used. A plain methods note protects your credibility and lets others rerun your search.",
        prompts: [
          "Draft a short methods note from my search plan and verification log: [paste]. State plainly which steps used AI, which were done by hand, and what a reader would need to repeat the search. Don't add steps I didn't do.",
        ],
        checklist: ["A reader could repeat my search from this note", "It says which steps used AI without hedging or hiding", "My open questions are specific enough to become a study"],
      },
    ],
    rubric: [
      "Every claim links to a paper you opened yourself.",
      "A reviewer could audit it line by line and find the same passages.",
      "It shows where the evidence is thin or conflicting.",
      "The methods note is honest about what the AI did.",
    ],
    recap: [
      "AI finds candidates and drafts summaries; the paper is the only source of truth.",
      "A map groups claims and conflicts instead of listing papers.",
      "A short methods note about AI use is part of reproducibility.",
    ],
    tryIt: "Send the map to one colleague and ask them to spot-check three claims against the papers. Count how many hold up.",
    badge: "Verified Lit Mapper",
  },

  "ai-in-biology-and-biotech": {
    name: "a validated experiment plan",
    kind: "project",
    hook: "Leave with an experiment design memo for a biology question, with every AI suggestion validated or flagged and a biosafety review attached.",
    goals: [
      "Use sequence and structure tools while knowing what their outputs do and don't mean",
      "Design controls and validation steps that test AI predictions in the lab",
      "Run a biosafety and dual-use check before anything goes to the bench",
    ],
    brief: [
      "You'll write an experiment design memo of the kind a PI or biosafety committee would read: the hypothesis, what a model or database predicted, how you will test it, and what could go wrong.",
      "Predicted structures, embeddings and variant scores are hypotheses, not results. The memo treats every AI output as a claim to be checked against a database record, a primary paper or a wet-lab control.",
      "Good looks like a plan where each prediction has a stated confidence, a validation assay, a negative control and a decision rule for what you do if it fails. Biosafety sign-off stays with your institution.",
    ],
    bar: [
      { label: "Weak plan", text: "\"The model predicts the mutation stabilizes the protein, so we will express the mutant.\"" },
      { label: "Strong plan", text: "\"Predicted ΔΔG of -1.2 kcal/mol is within model error. Test with thermal shift against wild type and a known destabilizing mutant as control; proceed only if Tm rises by 2 °C or more in triplicate.\"" },
    ],
    stages: [
      {
        title: "Hypothesis and prediction",
        goal: "State your biological hypothesis and list which parts come from AI predictions (structure, sequence similarity, variant effect) versus published experiments.",
        why: "Mixing predicted and measured facts is the commonest way a plan goes wrong. Label the source of every premise.",
        prompts: [
          "My system: [protein or pathway]. My hypothesis: [hypothesis]. Help me list which premises would be experimentally established and which would be computational predictions. Don't state any as fact unless I paste a source.",
          "Which of these premises are predictions only? [paste]. What database record or paper would I need to check for each?",
        ],
        checklist: ["Every premise is labeled measured or predicted", "I know which database entry or paper backs each measured premise", "The hypothesis could be proven wrong by a result"],
      },
      {
        title: "Checking the tool output",
        goal: "Record what each tool returned (BLAST hits, a predicted structure with confidence scores, a variant effect score) and check it against an independent source.",
        why: "Low-confidence regions of a predicted structure, or a hit with a weak E-value, look just as tidy in a figure as strong ones. Read the confidence numbers.",
        prompts: [
          "Here is the output from [tool]: [paste]. Explain what each score or confidence value means, which regions or hits I should distrust, and what I should compare it against. Do not guess at values that aren't in the paste.",
          "Give me a checklist for judging whether a predicted structure of [protein] is reliable enough to design a mutant from.",
        ],
        checklist: ["I noted confidence values, not just the picture or top hit", "I checked at least one result against UniProt, PDB or a primary paper", "I flagged regions or hits I don't trust", "I can say which tool version and database date I used"],
        placeholder: "Tool: ... version ...\nResult: ...\nConfidence: low in residues 120-160 (flexible loop)\nChecked against: PDB entry ...",
      },
      {
        title: "Design, controls and validation",
        goal: "Describe the experiment: constructs or conditions, positive and negative controls, replicates, readout, and the result that would make you stop.",
        why: "A model that suggests an experiment cannot tell you whether your assay is sensitive enough. Controls and decision rules are what make the result interpretable.",
        prompts: [
          "Given this hypothesis and these predictions: [paste]. Suggest a set of controls (positive, negative, vehicle), replicate numbers and orthogonal readouts. Tell me which suggestions depend on assumptions I must check with my lab.",
          "Critique my design as a skeptical reviewer would. What would make the result uninterpretable? [paste design]",
        ],
        checklist: ["There is a positive and a negative control for the main readout", "I wrote the failure case and what I'd do next", "Replicates and statistics are stated, not left for later", "An orthogonal assay confirms any prediction"],
      },
      {
        title: "Limits of the model",
        goal: "Write a plain list of where the AI or model is likely wrong for your system: training data gaps, organism, conditions, known failure modes.",
        why: "Models are trained on what has been measured. A rare organism, membrane protein or engineered sequence may sit outside it, and reviewers will ask.",
        prompts: [
          "For [tool or model type], what are the known failure modes for [my organism, protein class or condition]? Say clearly where you are uncertain, and tell me which papers I should read to confirm.",
        ],
        checklist: ["Each limit names a specific reason, not 'models can be wrong'", "I looked up at least one benchmark or paper on these limits", "The plan does not depend on any single prediction being right"],
      },
      {
        title: "Biosafety and sign-off",
        goal: "Write the biosafety and responsibility section: agents and organisms, containment level, dual-use concerns, who must approve, and what you will never put into a public AI tool.",
        why: "Containment, dual-use review and approvals belong to qualified people and your institution's committees. AI can help you draft the questions, never the decision.",
        prompts: [
          "Draft the questions I should bring to my institutional biosafety committee for this plan: [paste summary]. Do not tell me the plan is approved or safe. List what a qualified biosafety officer must decide.",
          "List categories of information I should never paste into a public AI tool in a biology lab (unpublished sequences under IP or embargo, patient-derived data, select agent information, and so on).",
        ],
        checklist: ["It names who signs off: PI, IBC, biosafety officer, IRB where needed", "It states the biosafety level and I confirmed it with the right person", "No sequences, patient data or protocols restricted by my institution were pasted into AI", "I considered dual-use risk and wrote what I'd do if the work raised concern"],
        placeholder: "Sign-off needed: IBC protocol review, PI approval.\nNever pasted: patient-derived sequences, unpublished IP, select agent data.",
      },
    ],
    rubric: [
      "Every AI prediction in it is labeled and has a way to be tested.",
      "A skeptical reviewer would find controls and decision rules, not just hope.",
      "It says who signs off, and it doesn't claim the AI approved anything.",
      "Nothing restricted or identifiable was shared with an outside tool.",
    ],
    recap: [
      "A prediction is a hypothesis until an assay confirms it.",
      "Read confidence scores and known failure modes, not just the output figure.",
      "Biosafety decisions belong to qualified humans and your institution.",
    ],
    tryIt: "Take the plan to your next lab meeting and ask a colleague which prediction they would trust least, and why.",
    badge: "Validated Bio Planner",
  },

  "ai-in-engineering-and-design": {
    name: "a design review memo",
    kind: "project",
    hook: "Leave with a design review memo for one component, where every AI calculation is re-checked by hand or tool and the sign-off is clear.",
    goals: [
      "Turn requirements and standards into a checkable spec",
      "Verify AI calculations independently, with units and sanity checks",
      "State what a licensed engineer must review and sign",
    ],
    brief: [
      "You'll write a design review memo for one real component or subsystem from your work: requirements, the governing standards, the key calculations, the failure modes and the review sign-off.",
      "AI is fast at drafting and scripting, and it makes confident arithmetic and unit errors, misquotes clause numbers and invents tolerances. Everything numeric in this memo is recomputed by you with a hand calc, a spreadsheet or a script you ran.",
      "Good looks like a memo a checker could pick up cold: each number has a source or a check, each standard clause is one you read, and the safety-critical items are marked for a licensed engineer.",
    ],
    bar: [
      { label: "Weak line", text: "\"The beam is adequate per the code.\"" },
      { label: "Strong line", text: "\"Max bending stress 142 MPa (hand calc, M = 18.2 kN·m, S = 128 cm³), below 0.6 Fy = 150 MPa per [standard, clause I read]. Checked in spreadsheet; AI draft had a unit error, corrected.\"" },
    ],
    stages: [
      {
        title: "Requirements and standards",
        goal: "List the functional requirements, loads or operating conditions, and the standards that govern, each with the clause you read.",
        why: "A spec is only checkable if each line has a number, a unit and a source. Clause numbers an AI quotes from memory are often wrong.",
        prompts: [
          "My component: [describe]. Operating conditions: [loads, temperatures, life]. Turn this into a numbered requirements list with units and a column for the source of each. Mark anything you are assuming.",
          "Which kinds of standards typically govern [component type] in [industry or jurisdiction]? Name them only as things for me to look up and read, not as quoted clauses.",
        ],
        checklist: ["Every requirement has a number, a unit and a source", "I opened each standard and found the clause myself", "Assumptions are listed as assumptions"],
        placeholder: "R1: Max deflection 5 mm at 2 kN. Source: client spec rev B.",
      },
      {
        title: "Calculations I re-checked",
        goal: "Show the 3 to 5 key calculations with inputs, formula, result and units, and the independent check you ran on each.",
        why: "Language models can set up the right formula and still get the arithmetic or the units wrong. A second method catches both.",
        prompts: [
          "Set up the calculation for [quantity] given: [inputs with units]. Show every step and the units at each step, and state which formula or clause you are relying on so I can verify it.",
          "Here is my hand calculation: [paste]. Check it step by step and tell me where you disagree. I will recompute whatever you flag.",
        ],
        checklist: ["Each result has units carried through every step", "I re-did each calculation by hand, spreadsheet or script, not by asking AI again", "The numbers pass a sanity check against a rule of thumb or similar design", "I recorded where the AI was wrong"],
        placeholder: "Calc 1: bending stress. AI said 14.2 MPa. Hand calc: 142 MPa (AI dropped a factor of 10 converting cm³).",
      },
      {
        title: "Scripts and models",
        goal: "If you used a script, CAD macro or simulation, document what it does, the inputs, the mesh or step settings, and how you checked it against a known case.",
        why: "A script that runs without errors can still be wrong. Validating against a case with a known answer is the minimum.",
        prompts: [
          "Write a short script to compute [quantity] from [inputs]. Add comments with units. Then suggest a test case with a known analytical answer I can compare against.",
          "Here is my simulation setup: [paste]. What assumptions and mesh or convergence checks should I verify before trusting the result?",
        ],
        checklist: ["I ran the script on a case with a known answer and it matched", "Boundary conditions and mesh or step size were checked, not defaulted", "A colleague could rerun it from my notes"],
      },
      {
        title: "Findings and failure modes",
        goal: "List the failure modes (FMEA style), the margin on each, and the issues a design review would raise, with an owner and action for each.",
        why: "A review memo is useful because it names what could break. Ranking by severity keeps attention on the items that matter.",
        prompts: [
          "Play a skeptical design reviewer on this memo so far: [paste]. List the questions you would raise, ranked by severity, and what evidence would close each one. Don't invent test data.",
          "Draft a failure modes table for [component]: mode, cause, effect, severity, detection, mitigation. I will correct it against our real history.",
        ],
        checklist: ["High-severity items come first", "Each finding has an owner and an action", "At least one failure mode came from our own history, not only the AI"],
      },
      {
        title: "Sign-off and safety limits",
        goal: "Write the sign-off section: which items are safety-critical, who must review and stamp them, and what data must never go into a public AI tool.",
        why: "Safety-critical sign-off belongs to a licensed or qualified engineer. AI output is a draft and never a stamp. Client and export-controlled data stay out of public tools.",
        prompts: [
          "Draft a sign-off block for this memo: items that are safety-critical, who reviews each, and the statement that AI output was verified independently. Do not state that anything is approved or compliant.",
          "List the kinds of information an engineer should never paste into a public AI tool: proprietary drawings, client-confidential data, export-controlled technical data, and so on.",
        ],
        checklist: ["Safety-critical items are listed by name and assigned to a qualified reviewer", "The memo says what AI was used for and how its output was checked", "No confidential or export-controlled data went into a public tool", "I did not write 'approved' or 'compliant' on anyone's behalf"],
        placeholder: "Safety-critical: anchor bolts, load path. Reviewer: licensed PE [name to fill]. Not for AI: client drawings, controlled data.",
      },
    ],
    rubric: [
      "Every number can be traced to a source or an independent check.",
      "A colleague could redo your calculations from the memo alone.",
      "The safety-critical items have a named qualified reviewer.",
      "It shows where the AI was wrong, not just where it helped.",
    ],
    recap: [
      "AI can set up the problem; you verify the numbers and units.",
      "Validate scripts and simulations against a known answer.",
      "Safety-critical sign-off belongs to a qualified human.",
    ],
    tryIt: "Give the memo to a colleague and ask them to recompute one calculation without looking at yours. Compare.",
    badge: "Design Review Lead",
  },

  "ai-in-journalism-and-media": {
    name: "a verified story package",
    kind: "project",
    hook: "Leave with a short news story, its source log and a disclosure note, where every fact is traced to a source you checked.",
    goals: [
      "Prepare interviews and research with AI without trusting its facts",
      "Verify claims and media through independent sources",
      "Disclose AI use clearly so readers can trust the piece",
    ],
    brief: [
      "You'll produce a story package: a 400 to 600 word piece on a real local or topic story, a source log showing how each fact was verified, and a short note on how AI was and wasn't used.",
      "AI can suggest questions, summarize documents you provide and tighten your draft. It cannot be a source. Every name, number, quote and date goes through the same checking you would apply to a tip from a stranger.",
      "Good looks like a story an editor could fact-check in one pass: each claim sits next to its source, quotes come from recordings or documents, and any image has a provenance check.",
    ],
    bar: [
      { label: "Weak", text: "\"According to officials, the budget rose 12 percent.\" (no source, no document)" },
      { label: "Strong", text: "\"The county budget rose from $48.2 million to $53.9 million, per page 14 of the adopted FY budget (PDF, retrieved and checked); the finance director confirmed by phone.\"" },
    ],
    stages: [
      {
        title: "Angle and interview plan",
        goal: "Write the story angle in one sentence, who you need to speak to, and your ten best interview questions.",
        why: "AI is good at generating question lists. Your judgment is in choosing which questions will produce news and which sources have a stake.",
        prompts: [
          "My story: [topic and place]. Suggest three possible angles and the types of people and documents I should seek for each. Don't give me facts about the topic; I'll report those myself.",
          "My angle: [angle]. Draft 15 interview questions for [type of source], including three hard questions they may not want to answer. I'll pick the best.",
        ],
        checklist: ["The angle says what is new or at stake, not just the topic", "I have at least one source with no stake in the outcome", "The hardest question made my list"],
        placeholder: "Angle: The city quietly cut ...\nSources: city finance director, two affected residents, an outside budget analyst.",
      },
      {
        title: "Source log and verification",
        goal: "List every fact you plan to use, its source, and how you confirmed it independently, with a status of confirmed, single-source or unverified.",
        why: "An AI summary can drop a negation or invent a number. Two independent sources, or the primary document itself, is the standard.",
        prompts: [
          "Here are the claims I plan to use: [paste]. For each, tell me what primary source or kind of second source would confirm it. Do not tell me the claims are true.",
          "I pasted a document: [text]. Pull out the figures, dates and names and quote the exact sentence for each so I can check them against the original.",
        ],
        checklist: ["Every fact has a source I opened, not an AI summary", "Single-source items are labeled and held back or attributed", "Quotes are from my recording or a document, never from AI", "I reread any number against the document"],
        placeholder: "Fact: Budget rose $5.7M. Source: FY adopted budget p.14 (opened). Second: finance director by phone. Status: confirmed.",
      },
      {
        title: "Checking media",
        goal: "For any photo, audio or video you use or received, record where it came from and what you did to check it is real.",
        why: "Synthetic media and recycled images travel fast. No detector is reliable alone, so provenance, reverse search and a call to the source carry the weight.",
        prompts: [
          "I received an image or video: [describe, don't paste personal details]. List the verification steps a journalist should run: reverse image search, metadata, geolocation clues, contacting the original uploader. Tell me what each can and can't prove.",
        ],
        checklist: ["I traced the media to its earliest source", "I did not rely on an AI-detection tool alone", "I'd be comfortable explaining my check to a skeptical editor"],
      },
      {
        title: "The draft story",
        goal: "Write the 400 to 600 word story using only your confirmed facts, with attribution in plain words.",
        why: "AI can tighten and flag unclear sentences. It also smooths hedges away and can add claims that sound right, so edit with the source log open.",
        prompts: [
          "Here is my draft and source log: [paste]. Tighten the prose for clarity and flag any sentence making a claim that is not in the log. Do not add facts, quotes or numbers.",
          "Suggest three headlines that are accurate to the story and not more dramatic than the evidence.",
        ],
        checklist: ["Every sentence with a fact traces to my log", "The headline doesn't promise more than the story proves", "No quote came from AI", "My voice survived the edit"],
      },
      {
        title: "Disclosure and trust note",
        goal: "Write the note readers or an editor would see: where AI was used, where it wasn't, and how facts were checked.",
        why: "Trust is built by being specific. A one-line 'AI was used' tells nobody anything; naming the task and the human check does.",
        prompts: [
          "Draft a short reader-facing note from my log: [paste what AI did and what I verified]. Plain, specific, no apology and no overselling. Don't claim anything I didn't do.",
          "What would my newsroom's AI policy likely need me to record about sources, unpublished material and confidential notes? I'll check the real policy.",
        ],
        checklist: ["It names the tasks AI did and the checks I did", "It matches what I actually did", "Confidential sources and unpublished material never went into a public tool"],
      },
    ],
    rubric: [
      "An editor could check every fact against your log in one pass.",
      "No quote or number came from the AI.",
      "The disclosure is specific and true.",
    ],
    recap: [
      "AI is a tool for questions and tightening, never a source.",
      "Verification means a primary document or a second independent source.",
      "Specific disclosure is what earns reader trust.",
    ],
    tryIt: "Hand the package to a colleague and have them try to break one fact. Fix what they find before you publish anything.",
    badge: "Verified Reporter",
  },

  "ai-in-hr-and-recruiting": {
    name: "a fair hiring kit",
    kind: "project",
    hook: "Leave with a hiring kit for one role: job post, structured screening criteria, interview guide and an onboarding plan, all checked for bias and data care.",
    goals: [
      "Write job posts that attract the right people and screen on the job",
      "Build structured interviews with scoring anchors",
      "Handle employee and candidate data with care and keep humans deciding",
    ],
    brief: [
      "You'll build a kit for one real role at your organization (or one you expect to hire): the job post, criteria used to screen, an interview guide with a scoring rubric and a first-30-days onboarding plan.",
      "AI is quick at drafting and quick at repeating bias. It tends to produce gendered or exclusionary wording and to prefer familiar-looking résumés. This kit puts every screening decision on written, job-related criteria, with a person making the call.",
      "Good looks like a kit a hiring manager could use tomorrow and an employment lawyer or HR lead would not wince at. Final decisions and legal review stay with qualified people.",
    ],
    bar: [
      { label: "Weak criterion", text: "\"Strong culture fit and a go-getter attitude.\"" },
      { label: "Strong criterion", text: "\"Has run a vendor onboarding with at least three external parties. Evidence: describe one, with the outcome and their role. Scored 1 to 4 on the rubric.\"" },
    ],
    stages: [
      {
        title: "Role and job post",
        goal: "Write the job post: real must-haves versus nice-to-haves, day-to-day work, pay range if your law or policy requires it, and welcoming language.",
        why: "Long wish lists and coded words (ninja, rockstar, digital native) narrow who applies. The post should describe the work, not the ideal person.",
        prompts: [
          "Role: [title]. The real work: [tasks]. Must-haves: [list]. Draft a job post that separates must-haves from nice-to-haves, uses plain words and avoids coded or age-biased language. Leave the pay range as [range] for me to fill in.",
          "Review this job post for wording that could discourage qualified people (gendered, age-coded, unnecessary degree or years requirements): [paste].",
        ],
        checklist: ["Each must-have is something you could not train in 90 days", "No coded or exclusionary words left", "It describes the actual work in the first ten lines"],
        placeholder: "Must-have: 3 years running payroll end to end. Nice-to-have: experience with [system].",
      },
      {
        title: "Screening criteria",
        goal: "Write 4 to 6 job-related criteria and how each is judged from an application, without using protected characteristics or proxies.",
        why: "Criteria fixed before you see candidates are the best defence against bias, yours or the tool's. Proxies like graduation year, name, address or employment gaps can stand in for protected traits.",
        prompts: [
          "Turn this job post into 5 screening criteria with observable evidence for each: [paste]. Flag any criterion that could act as a proxy for age, gender, race, disability or national origin.",
          "What are common proxies for protected characteristics in résumé screening, and how should I avoid them?",
        ],
        checklist: ["Each criterion is observable in the application", "I removed proxies like graduation year, name or address", "A person makes the screening decision; AI only organizes evidence", "I'd apply the same criteria to every candidate"],
      },
      {
        title: "Structured interview guide",
        goal: "Write 6 to 8 questions tied to the criteria, with a 1 to 4 scoring rubric describing what each score looks like.",
        why: "Same questions and the same scoring anchors for everyone make interviews fairer and more predictive than conversation.",
        prompts: [
          "From these criteria: [paste], draft behavioral and situational questions. For each give a 1 to 4 rubric with a concrete example answer at each level. Avoid questions about family, age, health, religion or origin.",
          "Check my questions for anything that could elicit protected information, and rewrite those: [paste].",
        ],
        checklist: ["Every question maps to a criterion", "Each score level has an example, not an adjective", "Nothing asks about family plans, age, health or origin"],
      },
      {
        title: "Onboarding and policies",
        goal: "Write a 30 day onboarding plan, and a short plain-language answer to two policy questions a new hire would ask.",
        why: "Policies drafted by AI can contradict your handbook or local law. Anchor to your actual documents, and have HR or legal review anything that states a rule.",
        prompts: [
          "Draft a 30 day onboarding plan for [role] with week-by-week goals, people to meet and what a new hire should know by day 30. Mark anything that depends on our policies as [check handbook].",
          "Here is our policy text: [paste]. Rewrite it in plain language for a new hire. Don't add rules that aren't in the text.",
        ],
        checklist: ["Policy answers match our real handbook, which I checked", "Anything legal or benefits-related is marked for HR review", "A new hire would know what to do on day one"],
      },
      {
        title: "Data and fairness check",
        goal: "Write the data and fairness section: what candidate and employee data may go into AI tools, what never may, and how you will audit outcomes.",
        why: "Candidate and employee records are sensitive. Many places regulate automated hiring tools, so legal and HR owners must review the process and decisions.",
        prompts: [
          "List the kinds of employee and candidate data that should never be pasted into a public AI tool (SSNs, health information, performance reviews, immigration status, and so on) and safer ways to work, such as removing names.",
          "Suggest how a small team could check its hiring outcomes for adverse impact by group, and what I should ask legal or HR to own.",
        ],
        checklist: ["Sensitive fields are listed as never-paste", "A named person or team owns legal review and final hiring decisions", "I wrote how outcomes will be reviewed, not just hoped"],
        placeholder: "Never paste: SSN, health or leave details, reviews. Owner of final decision: hiring manager + HR.",
      },
    ],
    rubric: [
      "A hiring manager could run the process tomorrow.",
      "Every screening line is about the work, not the person.",
      "A human decides, and the data rules are written down.",
    ],
    recap: [
      "Write criteria before looking at candidates.",
      "Structured questions with scoring anchors beat gut feel.",
      "Candidate data is sensitive and humans make the decision.",
    ],
    tryIt: "Ask your HR lead or a lawyer to read the kit for one concern, then fix what they raise before you post the role.",
    badge: "Fair Hiring Builder",
  },

  "ai-in-operations-and-supply-chain": {
    name: "a process and forecast review",
    kind: "project",
    hook: "Leave with a process map, a demand forecast with its error measured, and a vendor risk summary, each with a fallback for when the model is wrong.",
    goals: [
      "Map a process before automating any part of it",
      "Forecast demand and measure how wrong the forecast is",
      "Plan exceptions and human checks for when the model fails",
    ],
    brief: [
      "You'll write an operations review for one real process or product line: the as-is map, a simple demand forecast checked against history, a vendor or contract risk summary and the handoffs you would automate.",
      "AI is useful for drafting, pattern spotting and reading contracts. It is bad at knowing your lead times, your exceptions and your data quality. So the review states the data, the error and the fallback for every automated step.",
      "Good looks like a document an ops lead could take to a planning meeting: numbers with a measured error, contract terms checked against the actual PDF and a clear list of what stays manual.",
    ],
    bar: [
      { label: "Weak", text: "\"AI predicts demand will grow 15 percent, so order more.\"" },
      { label: "Strong", text: "\"Backtest on the last 12 weeks: forecast MAPE 18 percent, naive last-year baseline 22 percent. Order to the forecast plus a safety stock of 2 weeks, and review any week where actuals miss by over 25 percent.\"" },
    ],
    stages: [
      {
        title: "The process as it is",
        goal: "Map one process end to end: steps, owners, handoffs, systems, time per step and where things stall.",
        why: "Automating a broken process makes it faster at being broken. A map shows where the real delay is before you pick a tool.",
        prompts: [
          "I'll describe a process: [describe steps]. Turn it into a numbered as-is map with owner, system, typical time and handoff for each step, and ask me about anything unclear. Don't suggest solutions yet.",
          "Where in this map are the likely bottlenecks and rework loops? Mark them as guesses for me to check with data. [paste]",
        ],
        checklist: ["Each step has an owner and a time", "I included the exceptions and rework, not just the happy path", "I checked the map with someone who does the work"],
        placeholder: "1. Order received (sales ops, CRM, 10 min). 2. Credit check (finance, 1 day) ...",
      },
      {
        title: "Forecast and its error",
        goal: "Build a simple demand forecast from your history and measure its error against a naive baseline on data it didn't see.",
        why: "A forecast with no measured error is a guess with a chart. Comparing to last year's number or last week's tells you if the model earns its place.",
        prompts: [
          "I have weekly demand data for [product]: [paste summary or columns]. Suggest two simple forecasting methods suited to this data and a way to backtest on the last 12 weeks with MAPE and a naive baseline. Explain in plain words and say which assumptions I should check.",
          "Here are my forecast and actuals: [paste]. Compute the error by week and tell me where the forecast fails (promotions, stockouts, holidays). I'll check the arithmetic myself.",
        ],
        checklist: ["I tested on weeks the model hadn't seen", "I compared against a simple baseline", "I recalculated the error myself in a spreadsheet", "Stockouts and promotions are accounted for in the history"],
      },
      {
        title: "Vendor and contract summary",
        goal: "Summarize one vendor contract or quote: price, term, renewal, SLA, penalties, termination and anything unusual, each with the page it's on.",
        why: "AI summarizes contracts well and occasionally misses a clause or reverses one. Page references let you check each point in seconds, and legal reviews anything binding.",
        prompts: [
          "Here is the contract text: [paste]. List price and escalators, term, auto-renewal, SLA and credits, liability caps, termination rights and unusual clauses. Give the section or page for each so I can verify. Say if a topic isn't covered.",
          "Compare these two vendor quotes on total cost over 3 years, delivery risk and exit terms: [paste]. Show the arithmetic.",
        ],
        checklist: ["Every point has a section I opened and read", "I recomputed any totals", "Anything binding is marked for legal or procurement review", "No confidential pricing went into a public tool"],
      },
      {
        title: "Automating the handoffs",
        goal: "Pick two handoffs to automate, and for each write the trigger, the action, who is notified and what a person must approve.",
        why: "Handoffs fail on edge cases. Writing the trigger and the approval step first keeps automation from silently sending wrong orders.",
        prompts: [
          "For these two handoffs: [describe]. Draft an automation spec: trigger, inputs, action, who is notified, what a person must approve, and what happens on missing or odd data.",
        ],
        checklist: ["Each handoff has a clear trigger and an owner", "Money, orders or customer promises need human approval", "Missing data stops the flow and tells someone"],
      },
      {
        title: "When the model is wrong",
        goal: "Write the monitoring and fallback plan: what you will watch, the threshold that triggers a manual override and who decides.",
        why: "Forecasts and automations drift as demand, suppliers and data change. A named check and override make failure cheap instead of silent.",
        prompts: [
          "Suggest the metrics and thresholds a supply chain team should watch to know a forecast or automation has gone wrong (forecast error, stockouts, exception rates). Frame them as starting points I'll tune with my own data.",
        ],
        checklist: ["There's a number that triggers a manual override", "A named person owns the decision", "I wrote what we do while the model is off"],
        placeholder: "If weekly error exceeds 25 percent two weeks running, planner reverts to last year plus manual adjust.",
      },
    ],
    rubric: [
      "The forecast shows its error against a simple baseline.",
      "Contract points each point to a page you checked.",
      "Every automated step has a human check and a fallback.",
    ],
    recap: [
      "Map the process before you automate it.",
      "A forecast without a measured error is a guess.",
      "Plan for the day the model is wrong.",
    ],
    tryIt: "Bring the map and the forecast error to your next planning meeting and ask which handoff hurts most.",
    badge: "Ops Reviewer",
  },

  "ai-in-real-estate": {
    name: "a compliant listing package",
    kind: "project",
    hook: "Leave with a listing package for one property: an accurate description, a comp analysis you checked, a disclosure checklist and a client update.",
    goals: [
      "Write listings that are vivid and accurate",
      "Check comps and market claims against real sources",
      "Keep wording and client communication within fair housing rules",
    ],
    brief: [
      "You'll build a listing package for a real or realistic property: the description, a comparable sales summary, a document and disclosure checklist, and a short client update email.",
      "AI writes appealing copy fast, and it also invents features, rounds numbers up and uses phrases that can steer buyers by family status, religion or race. Every feature you list must be confirmed and every phrase checked against fair housing rules.",
      "Good looks like a package your broker would approve: facts you verified, comps with source and date, disclosures routed to the right professional, and no wording that could be read as steering.",
    ],
    bar: [
      { label: "Weak", text: "\"Perfect for young families in a safe, quiet, walkable neighborhood.\"" },
      { label: "Strong", text: "\"Three bedrooms, 1,640 sq ft (per county record), renovated kitchen 2022. Half a mile to the elementary school and two blocks to the park.\"" },
    ],
    stages: [
      {
        title: "Facts and the listing",
        goal: "List the confirmed facts of the property and write the listing description from them.",
        why: "Copy sells, but a wrong square footage or an unpermitted addition described as a bedroom creates liability. Start from confirmed facts only.",
        prompts: [
          "Property facts I confirmed: [beds, baths, sq ft with source, year, upgrades with dates, lot, HOA]. Write a 120-word listing description using only these facts. Do not add features, views or neighborhood claims I haven't given.",
          "Give me three different opening lines for this listing that lead with real features: [paste facts].",
        ],
        checklist: ["Every feature is one I confirmed on site or in records", "Numbers match the county or MLS record", "It describes the home, not the kind of person who should buy it"],
        placeholder: "3 bed, 2 bath, 1,640 sq ft (county record), roof 2019 (invoice), no HOA.",
      },
      {
        title: "Comps and market read",
        goal: "Summarize 3 to 5 comparable sales with address, date, price, size and adjustments, and give a price range with your reasoning.",
        why: "AI doesn't have live MLS data and will happily invent sales. Your comps come from your MLS or public records, and the judgment is yours.",
        prompts: [
          "Here are the comps I pulled from the MLS: [paste]. Build a comparison table with price per sq ft and suggest which adjustments to consider (beds, condition, lot, date of sale). Do not add comps or numbers I didn't give.",
          "Draft the explanation I'd give a seller for the range I arrived at: [paste my range and reasoning]. Keep it plain and honest about uncertainty.",
        ],
        checklist: ["Every comp is one I pulled and checked in a real source", "I recomputed price per sq ft myself", "The range is a range, with the reason for each end", "Dates are recent enough to be fair"],
      },
      {
        title: "Documents and disclosures",
        goal: "Write a checklist of the disclosures and documents this transaction needs and who is responsible for each.",
        why: "Required disclosures differ by state and property. AI can remind you of categories, but a licensed professional or attorney decides what is required and signs.",
        prompts: [
          "Draft a seller document checklist for a [type of property] sale in [state], covering typical categories (lead paint, HOA, known defects, permits). Mark each as 'confirm with broker or attorney', because I'll verify requirements with them.",
          "Summarize this inspection report in plain language, quoting the page for each issue: [paste].",
        ],
        checklist: ["Required items were confirmed with my broker or attorney, not AI", "Known defects are listed, not softened", "Seller documents and personal data were not pasted into a public tool"],
      },
      {
        title: "Client communication",
        goal: "Write a client update email covering what's happened, what's next and an honest read of the market, in your own voice.",
        why: "Clients decide based on what you tell them. Promises about price, appreciation or schools aren't things you can guarantee, and AI will state them confidently.",
        prompts: [
          "Draft an update email to a seller after [number] showings and [feedback]. Warm, clear, with next steps. Don't promise a price or a sale date.",
          "Rewrite this email shorter and plainer without adding claims: [paste].",
        ],
        checklist: ["No promises about price, timing or future value", "It sounds like me", "Next steps and who does them are clear"],
      },
      {
        title: "Fair housing and accuracy check",
        goal: "Review the whole package line by line for fair housing problems and unverified claims, and record what you changed.",
        why: "Steering and discriminatory phrasing can be illegal even when unintended. Advertising rules apply to AI-written copy exactly as they do to yours.",
        prompts: [
          "Review this listing package for wording that could violate fair housing rules (familial status, religion, race, disability, national origin, and so on) and for claims about schools, crime or demographics. Flag and suggest neutral replacements. I will confirm with my broker.",
        ],
        checklist: ["No wording points to who should or shouldn't live there", "No claims about schools, safety or demographics without an official source", "My broker or compliance contact reviewed it", "I logged what I changed"],
        placeholder: "Changed 'great for families' to a description of bedrooms. Removed 'safe neighborhood'.",
      },
    ],
    rubric: [
      "Every fact and number can be checked in a record.",
      "The comps are real and the range is honest.",
      "The wording describes the property, not who should live there.",
    ],
    recap: [
      "Write from confirmed facts, not from the AI's imagination.",
      "Comps come from real sources and judgment is yours.",
      "Fair housing applies to AI-written copy too.",
    ],
    tryIt: "Run your next listing through the fair housing check before it goes live, and keep a log of what changed.",
    badge: "Listing Pro",
  },

  "ai-for-economics-and-policy": {
    name: "a replicable policy memo",
    kind: "project",
    hook: "Leave with a policy memo backed by public data you cleaned, an analysis you can rerun and claims scaled to what the evidence supports.",
    goals: [
      "Find, clean and document a public dataset",
      "Run and check an analysis, including the paper you rely on",
      "Write findings with honest uncertainty",
    ],
    brief: [
      "You'll write a two-page policy memo on a question from your area: the issue, one dataset you found and cleaned, a simple analysis, a critical read of one key paper and a recommendation with its caveats.",
      "AI can find data sources, draft analysis code and summarize papers. It can also produce a regression that runs and means nothing, cite studies that don't exist and state causal effects from correlations. So every step is logged and checked.",
      "Good looks like a memo a senior analyst could replicate from your notes, with confidence intervals or ranges, limits named and a recommendation that doesn't claim more than the data can support.",
    ],
    bar: [
      { label: "Weak", text: "\"The program caused a 9 percent drop in unemployment.\"" },
      { label: "Strong", text: "\"Counties in the program saw unemployment fall 0.9 points more than comparison counties (95 percent interval -0.2 to 2.0). The design can't rule out that counties chose to join because conditions were already improving.\"" },
    ],
    stages: [
      {
        title: "Question and data source",
        goal: "State the policy question and identify one public dataset, with the agency, table, dates, variable definitions and known quirks.",
        why: "Most errors start with misunderstood variables. Reading the codebook is slow and worth it, and AI can't know whether your table was revised last month.",
        prompts: [
          "My policy question: [question]. Suggest public datasets (national statistics offices, BLS, Census, World Bank, OECD, FRED, or a relevant local source) that might help and what to check in their documentation. Don't state any numbers.",
          "Here is a codebook excerpt: [paste]. Explain what each variable measures, the units, and the known breaks or revisions I should watch for.",
        ],
        checklist: ["I downloaded the data from the agency, not from a summary", "I read the documentation for the variables I use", "I noted vintage, units and any series breaks"],
        placeholder: "Source: BLS LAUS county series, retrieved [date]. Units: percent, annual average. Break: 2020 methodology update.",
      },
      {
        title: "Cleaning log",
        goal: "Record every cleaning step: missing values, merges, recodes, outliers, and how many rows each step changed.",
        why: "Cleaning choices change results. A log with row counts lets a colleague see what you did and spot a merge that silently dropped half the sample.",
        prompts: [
          "Here is a sample of my data and the problems I see: [paste]. Suggest a cleaning plan and write the steps so each logs how many rows it changed. I'll run them and check the counts.",
          "My merge went from [n] to [m] rows. List the likely causes and how to check each.",
        ],
        checklist: ["Every step has a row count before and after", "I looked at the raw rows that were dropped", "A colleague could rerun the cleaning from my log"],
      },
      {
        title: "The analysis I checked",
        goal: "Run one simple analysis (descriptive comparison or a regression), report the estimate with its uncertainty and run at least one robustness check.",
        why: "An agent can write code that runs and still answers a different question. Sanity-check the sign, size and sample, and see whether the result survives a reasonable change.",
        prompts: [
          "Write code for [analysis] on my cleaned data with columns [list]. Explain in plain words what the model assumes and what the coefficient means. I'll run it and check results against a hand calculation on a small subset.",
          "Here are my results: [paste]. Is the effect size plausible? What robustness check would a skeptical referee ask for first?",
        ],
        checklist: ["I reproduced one number by hand or in a second tool", "I report an interval or range, not just a point estimate", "I ran one robustness check and noted the result", "The sample matches what I described"],
      },
      {
        title: "A critical read of one paper",
        goal: "Summarize the key paper your argument relies on: question, identification strategy, data, main result and the weaknesses.",
        why: "Policy memos often lean on one study. An AI abstract won't catch weak identification or a result driven by one outlier. Read the design section.",
        prompts: [
          "I pasted the methods and results of a paper: [paste]. Summarize the identification strategy and list threats to validity a referee might raise. Quote the passage for each point.",
        ],
        checklist: ["I read the methods myself, not just the abstract", "I can say in a sentence why the estimate is causal or not", "I'd be comfortable if the authors read my summary"],
      },
      {
        title: "The memo with honest claims",
        goal: "Write the two-page memo: issue, evidence, recommendation, and a limits section that says what the data can't tell us.",
        why: "Decision-makers act on what you write. Matching confidence to evidence, and naming what would change your mind, is the job.",
        prompts: [
          "Draft a policy memo from my notes: [paste]. Plain language, recommendation first, evidence next. Match the strength of each claim to my stated uncertainty and do not add numbers or citations that aren't in my notes.",
          "Rewrite any sentence in this draft that implies causation when my design only shows correlation: [paste].",
        ],
        checklist: ["The recommendation follows from the evidence", "Causal words appear only where my design earns them", "The limits section would survive a hostile reader", "Every number matches my log"],
      },
    ],
    rubric: [
      "A colleague could replicate every figure from your notes.",
      "Claims are as strong as the evidence and no stronger.",
      "You can explain what the cited paper did and where it is weak.",
    ],
    recap: [
      "Read the codebook before trusting the column.",
      "Check an AI-written analysis against a hand calculation.",
      "Honest uncertainty is what makes a memo credible.",
    ],
    tryIt: "Send the memo and the cleaning log to a colleague and ask them to find one place the evidence doesn't support the wording.",
    badge: "Evidence-Based Analyst",
  },

  "ai-for-startups-and-founders": {
    name: "a founder operating plan",
    kind: "project",
    hook: "Leave with a one-page validation plan, an agent-run workflow, an investor-ready pitch outline and a list of what you will not automate.",
    goals: [
      "Test an idea against real customers before building",
      "Run a small agent-assisted workflow with human review",
      "Decide what stays human, especially customer trust and money",
    ],
    brief: [
      "You'll write the operating plan for your startup idea or early company: who the customer is, how you'll test demand this month, which work you give to AI and agents, your pitch outline and a short list of things you refuse to automate.",
      "AI makes it cheap to produce market research, decks and support replies. It also produces confident fake competitor data and generic strategy. The plan here is grounded in conversations with real people and numbers you can show.",
      "Good looks like something you could hand a cofounder or an investor: a specific customer, a test with a pass-or-fail number, claims you can source and clear rules for where a human stays in the loop.",
    ],
    bar: [
      { label: "Weak", text: "\"Our market is $50 billion and we only need 1 percent.\"" },
      { label: "Strong", text: "\"We'll interview 15 owners of 5 to 20 person dental offices. Pass if 6 say they'd pay $99 a month and 3 prepay a pilot within two weeks.\"" },
    ],
    stages: [
      {
        title: "Customer and the test",
        goal: "Name your specific customer, their problem in their words and a validation test with a number that says pass or fail.",
        why: "Ideas feel validated when friends say they sound good. A test with a threshold, run on strangers, tells you something.",
        prompts: [
          "My idea: [idea]. Help me narrow the first customer to a specific group I can reach this month, and draft ten non-leading interview questions about their current behavior and spending. No hypothetical 'would you use' questions.",
          "Design a cheap test for this idea (landing page, concierge pilot, prepayment) with a pass-or-fail threshold I set before I start: [idea]",
        ],
        checklist: ["The customer is specific enough to find on LinkedIn or in a forum", "The pass threshold was written before I ran the test", "At least some questions ask about past behavior and money"],
        placeholder: "Customer: owners of 5 to 20 person dental practices.\nTest: 15 interviews. Pass: 6 would pay, 3 prepay.",
      },
      {
        title: "Evidence from real people",
        goal: "Record what real customers said, and which claims about your market and competitors you confirmed from a primary source.",
        why: "AI market sizes and competitor lists are often invented or stale. Your conversations and the competitors' own pricing pages are evidence.",
        prompts: [
          "Here are my interview notes: [paste]. Find patterns, quote the lines that support each, and flag where I may be leading or only hearing from friendly people. Don't add what customers 'probably' think.",
          "List the kinds of competitors and substitutes I should check for [idea], including doing nothing. I'll look each up myself.",
        ],
        checklist: ["Findings are quotes and counts, not impressions", "Every competitor fact came from their own site or a customer", "I recorded the evidence that goes against my idea"],
      },
      {
        title: "The one-person team",
        goal: "Describe three workflows an agent or AI will do for you, with the input, the output, the review you do and the failure you'll watch for.",
        why: "A one-person team works when each task has a defined output and a check. Unreviewed agent work compounds mistakes.",
        prompts: [
          "My startup: [describe]. Suggest three recurring tasks (research, outreach drafts, bookkeeping prep, content) that an AI agent can do, and for each: input, output, what I must review, and how it could fail.",
          "Write the instruction I'd give an agent to do [task], including what it must not do and when to stop and ask me.",
        ],
        checklist: ["Each workflow has a reviewer, and it's me or a named person", "I defined what the agent must never do", "I could tell within a minute if an output was wrong"],
      },
      {
        title: "Pitch and investor outline",
        goal: "Write the pitch outline: problem, customer, evidence, solution, traction, ask, with every number sourced to your own tests.",
        why: "Investors ask about your evidence. A deck built from your interviews and a clear ask is stronger than a polished one built from generic research.",
        prompts: [
          "Using only the facts in my notes: [paste], draft a 10-slide pitch outline with the one-sentence message per slide. If a number isn't in my notes, leave a blank, don't invent one.",
          "What are the three toughest questions an early-stage investor would ask about this outline, and what evidence would I need to answer each?",
        ],
        checklist: ["Every number appears in my notes or in a source I opened", "The ask says how much, for what, to reach which milestone", "I put the weakest assumption on the table, not hidden"],
      },
      {
        title: "What I will not automate",
        goal: "List what stays human, and the rules for customer support: what AI drafts, what a person sends, and what is never automated.",
        why: "Trust, refunds, firing a vendor and legal or financial promises are where one wrong automated reply costs you a customer or worse.",
        prompts: [
          "Draft support rules for a small startup: which request types AI can draft for my review, which I answer personally, and which must never be automated (refunds over a threshold, legal, safety, angry customers). Keep it short.",
        ],
        checklist: ["Money, contracts and angry customers are on the human-only list", "Customer data rules say what never goes into a public tool", "I wrote when I will revisit this list"],
        placeholder: "Human only: refunds over $100, anything legal, anyone who writes 'cancel' in anger.",
      },
    ],
    rubric: [
      "The customer is specific and the test has a pass number.",
      "Every claim in the pitch has a source you opened or a conversation you had.",
      "The plan says what stays human.",
    ],
    recap: [
      "Validate with strangers and numbers, not compliments.",
      "Each agent workflow needs a reviewer and a failure you'll watch for.",
      "Decide what you won't automate before you're tempted to.",
    ],
    tryIt: "Book three customer conversations this week and run the first questions from stage one.",
    badge: "Founder Operator",
  },

  "ai-in-design-and-architecture": {
    name: "a client concept presentation",
    kind: "project",
    hook: "Leave with a client presentation for one project: concept direction, image iterations you can explain, a code and spec checklist, and a credit and originality note.",
    goals: [
      "Turn a client brief into mood boards and concepts with a clear point of view",
      "Iterate on AI images while keeping the design intent and the credit honest",
      "Check codes, specs and documents yourself before presenting",
    ],
    brief: [
      "You'll build a concept presentation for a real or realistic project: a brief summary, two concept directions with image prompts and chosen outputs, a code and spec check, a client walkthrough script and a note on credit and originality.",
      "AI image tools are fast at atmosphere and weak at buildable detail, scale and local codes. The skill is directing them toward your intent and being clear with the client about what is an idea and what is a design.",
      "Good looks like a deck a client would trust: images labeled as concept only, code items sourced to the actual document, and a candid note on what was generated, from which references and how you handled originality.",
    ],
    bar: [
      { label: "Weak", text: "\"Modern, warm, minimalist living room.\"" },
      { label: "Strong", text: "\"Low-slung oak joinery, plaster walls in warm grey, north light from a high clerestory, a single linen sofa. Reference: [project you studied]. Concept image only, not to scale.\"" },
    ],
    stages: [
      {
        title: "Brief and mood board",
        goal: "Summarize the client brief in a paragraph and build a mood board described in words: materials, light, mood, references you chose.",
        why: "The brief and your point of view come first. Prompting without them produces pretty, generic images that don't answer the client.",
        prompts: [
          "Client brief: [paste]. Reflect back the three most important needs, any contradictions in the brief, and questions I should ask before designing. Don't propose a design yet.",
          "From these needs: [paste], suggest two contrasting mood directions described in materials, light and atmosphere, so I can choose.",
        ],
        checklist: ["It states what the client needs, not just a style", "I resolved or flagged contradictions in the brief", "Each reference is a real work I looked at and can name"],
        placeholder: "Needs: a calm home office with north light, room for 600 books, budget mid-range.",
      },
      {
        title: "Concepts and image iterations",
        goal: "Develop two concept directions with an image prompt for each, record how you refined it across at least three iterations and choose one image per concept.",
        why: "Iteration is where design happens. Saying what you changed and why shows direction, not slot-machine pulling.",
        prompts: [
          "For this concept: [describe], write an image prompt covering composition, materials, light and camera height. Then give three variations that each change one thing, so I can see the effect.",
          "This generated image has [problem: wrong scale, impossible structure, odd details]. How should I change the prompt, and which details must I fix by hand in my own design software?",
        ],
        checklist: ["Each iteration changed one thing for a stated reason", "Chosen images are labeled concept only", "I noticed and noted impossible or unbuildable details", "Images show the concept, not a claimed final design"],
      },
      {
        title: "Codes, specs and documents",
        goal: "List the code and spec items that affect the concept (egress, accessibility, fire, energy, materials) each with the clause you read in the adopted document.",
        why: "AI quotes codes from memory and mixes editions and jurisdictions. The adopted code and your local authority decide, and a licensed professional signs the drawings.",
        prompts: [
          "For a [type of space] in [jurisdiction], list the code topics I should check (accessibility, egress, fire, energy, ventilation). Don't state requirements or numbers; tell me which section types to look up.",
          "Summarize this spec section in plain language for a client, quoting what I pasted: [paste]. Don't add requirements that aren't there.",
        ],
        checklist: ["Every code item cites a clause I opened in the adopted edition", "Anything affecting safety is marked for the licensed architect or engineer", "Client documents were not pasted into a public AI tool without permission"],
        placeholder: "Egress: width and travel distance, [adopted code] section [x], checked [date]. Reviewer: licensed architect.",
      },
      {
        title: "Presenting to the client",
        goal: "Write the walkthrough script: what you'll say for each slide, the decision you need from the client and how you'll explain what's concept and what's real.",
        why: "Clients remember the picture. Telling them what is mood, what is buildable and what is next prevents the surprise when the budget or code changes things.",
        prompts: [
          "Draft a walkthrough script for this presentation: [paste]. Each slide: what I say, the question I ask the client and a clear sentence on what is concept versus buildable. Keep it conversational.",
          "What objections might this client raise about the concept images, and how could I respond honestly?",
        ],
        checklist: ["Each slide ends with a decision or question for the client", "I say plainly that images are concept only", "I'd be comfortable if the client asked how every image was made"],
      },
      {
        title: "Credit and originality note",
        goal: "Write the note: which images were AI-generated, which tools, what references informed them, and how you checked the work isn't copying a living designer.",
        why: "Generated images can echo specific designers or projects. Clear credit, and a quick originality check, protects you and keeps trust with clients and peers. Contract terms about AI use belong to you and your counsel.",
        prompts: [
          "Draft a short disclosure note for a client deck: what was generated with AI, what I designed by hand, and what references I studied. Plain and specific. Don't claim anything I didn't do.",
          "What should I check about copyright, tool terms and my client contract before using generated images in a deliverable? List questions for a lawyer, not answers.",
        ],
        checklist: ["It names which images are generated and which are mine", "I looked for close resemblance to existing works or designers", "I read the tool's terms and my contract on AI use, or flagged them for a lawyer"],
      },
    ],
    rubric: [
      "A client could tell what is concept and what is buildable.",
      "Every code item points to a clause you actually read.",
      "The credit note is specific and true.",
    ],
    recap: [
      "Brief and point of view come before prompts.",
      "AI images are atmosphere; codes and details come from real documents.",
      "Say what was generated and from what, plainly.",
    ],
    tryIt: "Show the deck to a colleague and ask them which image they'd be unsure is buildable. Add a note for it.",
    badge: "Concept Presenter",
  },
};

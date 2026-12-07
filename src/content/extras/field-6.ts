import type { LessonExtra } from "@/lib/types";

export const EXTRAS_FIELD_6: Record<string, LessonExtra> = {
  "ai-in-scientific-research/literature-search-and-reading": {
    hook: "An AI hands you ten perfect-looking references. How many of them exist, and how would you find out in five minutes?",
    goals: [
      "Use AI to build a search strategy rather than to supply citations",
      "Check that a cited paper exists and supports the claim",
      "Separate triage reading from judging a paper's quality",
    ],
    examples: [
      {
        type: "example",
        title: "Building a search string",
        context: "A first-year PhD student",
        setup: "Yasmin is starting a review on sleep and teen mental health and does not know the field's vocabulary yet.",
        steps: [
          "She asks the AI for synonyms and database search terms, not for papers: 'Suggest keywords and a PubMed-style Boolean query for sleep duration and adolescent depression.'",
          "The AI offers terms she had not thought of, such as 'sleep hygiene', 'circadian' and 'adolescent' versus 'teen', and shows how to combine them with AND and OR.",
          "She runs the query herself in the database and gets 640 hits.",
          "She sorts the hits by study design and reads abstracts of the most relevant ones first.",
        ],
        takeaway: "AI is good at vocabulary and query building. The database, not the chatbot, supplies the real papers.",
      },
      {
        type: "example",
        title: "Triage with a summary",
        context: "A busy lab meeting",
        setup: "Dev has 25 abstracts to sort before Friday and pastes them into an approved AI tool.",
        steps: [
          "He asks: 'For each abstract, list the organism or population, sample size, design and main result in one line. Quote the abstract; do not add anything.'",
          "The AI returns a neat table he can scan in minutes.",
          "He marks six papers as relevant and reads those in full, checking the methods himself.",
          "He notices one paper's table says 'n = 12' where the abstract said 120. He corrects it from the PDF.",
        ],
        takeaway: "Summaries help you choose what to read. Numbers you will use must come from the paper itself.",
      },
      {
        type: "example",
        title: "The paper that was not there",
        context: "When it goes wrong",
        setup: "Lucia's draft cites 'Haddad et al. 2018' on a drug's effect on memory, from a chatbot that had no search tool.",
        steps: [
          "She searches the title and author in the database and in the journal's website. Nothing matches.",
          "She asks the AI where it found the paper, and it apologises and offers another reference that also cannot be found.",
          "She deletes the citation and searches the topic herself, finding two real papers with weaker, more mixed results.",
          "She rewrites her sentence to match what those papers actually show.",
        ],
        takeaway: "A reference that looks real can be invented. If you cannot find it, you cannot cite it, and your sentence may need to change.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "An AI literature tool cites a paper and says it 'shows a causal link'. You open the paper and it is an observational survey. What do you do?",
        options: [
          "Keep the causal wording, since the tool read the full paper and flagged it",
          "Say it found an association, since the design is an observational survey",
          "Drop the paper, because a survey can never support a claim in a review",
        ],
        answer: 1,
        explain: "The tool overstated. Your wording must match the study design in the paper itself.",
      },
      {
        type: "sort",
        title: "Check before you cite, or fine to rely on?",
        bins: ["Check before citing", "Fine for brainstorming"],
        items: [
          { text: "A DOI the AI gave you", bin: 0 },
          { text: "Alternative terms for your topic", bin: 1 },
          { text: "A statistic from an AI summary", bin: 0 },
          { text: "A list of questions a reviewer might ask", bin: 1 },
          { text: "A claim that 'most studies agree'", bin: 0 },
        ],
        explain: "Anything you will present as fact needs a source you opened. Ideas and vocabulary are safe to brainstorm.",
      },
    ],
    recap: [
      "AI helps you search and triage; it does not replace reading.",
      "Fabricated references look real, so look up every one.",
      "Check that numbers and claims appear in the paper itself.",
      "Match your wording to the study design.",
    ],
    vocab: [
      { term: "Boolean query", def: "A search built with AND, OR and NOT to include or exclude terms." },
      { term: "Fabricated citation", def: "A reference an AI invented that looks real but does not exist." },
      { term: "Triage", def: "Quickly sorting papers into read now, read later and skip." },
    ],
    tryIt: "Pick a topic you know. Ask an AI for search terms only, run them in a real database, and see which terms actually found useful papers.",
  },

  "ai-in-scientific-research/coding-analyses-with-an-agent": {
    hook: "The code ran with no errors and gave p = 0.03. Why is that not yet a result?",
    goals: [
      "Give an agent a clear analysis plan before it codes",
      "Reconcile row counts and exclusions after each step",
      "Explain why trying many analyses inflates false positives",
    ],
    examples: [
      {
        type: "example",
        title: "Counting rows",
        context: "A teaching lab",
        setup: "Kofi's class collected 120 plant-height measurements and asked an agent to compare two fertilisers.",
        steps: [
          "The agent loads the file and reports 120 rows, then 112 after 'cleaning'.",
          "Kofi asks: 'Which 8 rows were removed and why?' The agent lists eight rows with blank height values.",
          "He checks the field notebook: four of those plants were knocked over, but four have measurements on paper that were never typed in.",
          "He enters the missing values and reruns the analysis with all 116 valid plants.",
        ],
        takeaway: "Ask what was removed and why. Silent exclusions change results.",
      },
      {
        type: "example",
        title: "Fixing a unit mistake with a plot",
        context: "A chemistry group",
        setup: "Erin asks an agent to fit a standard curve for absorbance versus concentration and the fit looks oddly poor.",
        steps: [
          "She asks the agent to plot the raw points before fitting anything.",
          "Three points sit far off the line. She sees that one set of concentrations is in micromolar and the rest are in millimolar.",
          "She tells the agent to convert units, adds a comment in the script, and refits.",
          "The curve now fits well, and the script keeps a note of the conversion for the lab record.",
        ],
        takeaway: "A plot of the raw data catches mistakes a fitting function cannot see.",
      },
      {
        type: "example",
        title: "Forking paths",
        context: "When it goes wrong",
        setup: "Raj tells an agent: 'Find out if the supplement helps.' The agent runs several tests and subgroup splits and reports one with p = 0.04.",
        steps: [
          "Raj asks how many analyses were run in total. The agent says about 14.",
          "With many tests, a few will cross 0.05 by chance, so one small p-value among 14 is weak evidence.",
          "He writes an analysis plan with one primary test chosen in advance and labels the others as exploratory.",
          "He reruns the plan and reports every test, including the ones that were not significant.",
        ],
        takeaway: "Decide the main test before looking. Report everything you tried.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "An agent merges a sample table with a metadata table and the result has 18 fewer rows than the samples. What is the most useful next step?",
        options: [
          "Carry on, since 18 fewer rows probably means duplicates were cleaned out",
          "Ask the agent to fill the 18 missing rows with the average of the others",
          "Find which 18 samples did not match, for example IDs in different formats",
        ],
        answer: 2,
        explain: "Lost rows in a merge often mean IDs do not match. Find out why before trusting the result; filling or ignoring the gap hides the problem.",
      },
      {
        type: "sort",
        title: "Plan first, or exploratory?",
        bins: ["Planned in advance", "Exploratory, label as such"],
        items: [
          { text: "Comparing treatment and control on the pre-registered outcome", bin: 0 },
          { text: "Noticing a pattern in one subgroup after looking at the data", bin: 1 },
          { text: "Testing the one hypothesis written in your proposal", bin: 0 },
          { text: "Trying a different outlier rule because the first gave p = 0.07", bin: 1 },
        ],
        explain: "Planned tests carry more weight. Choices made after seeing the data are exploratory and need to be labelled and treated cautiously.",
      },
    ],
    recap: [
      "Give the agent a plan, a data dictionary and logging instructions.",
      "Reconcile row counts after every step.",
      "Plot raw data to catch unit and structure problems.",
      "Report all analyses you ran, not only the winner.",
    ],
    vocab: [
      { term: "Analysis plan", def: "The tests and exclusions you decide on before looking at results." },
      { term: "Data leakage in analysis", def: "Letting information from the answer shape your steps, which makes results look better than they are." },
      { term: "Exploratory analysis", def: "Looking for patterns without a pre-set hypothesis; useful, but results need confirming." },
    ],
    tryIt: "Take a small dataset you know. Ask an agent to analyse it, then check its row counts and make one raw-data plot yourself.",
  },

  "ai-in-scientific-research/lab-notes-and-protocols": {
    hook: "AI can turn messy notes into a clean methods paragraph in seconds. What if it quietly fills in a step you never did?",
    goals: [
      "Prompt an AI to structure your notes without adding details",
      "Compare an AI draft against an approved protocol",
      "Decide what data should stay out of general AI tools",
    ],
    examples: [
      {
        type: "example",
        title: "Notes to methods",
        context: "End of a lab day",
        setup: "Noor has scribbled notes about growing yeast cultures and needs a methods paragraph for her lab's shared record.",
        steps: [
          "She pastes only her notes and writes: 'Rewrite as a methods paragraph. Use only my notes. Mark gaps as [MISSING].'",
          "The AI produces a paragraph with two [MISSING] tags, one for the temperature and one for the starting cell density.",
          "She checks her instrument log and fills in both values herself.",
          "She saves the final text with the date and her initials in the notebook.",
        ],
        takeaway: "Tell the AI to mark gaps. A visible gap beats a confident guess.",
      },
      {
        type: "example",
        title: "Comparing with the SOP",
        context: "A shared core facility",
        setup: "Tariq asks an AI to turn a long equipment manual into a checklist for a new student.",
        steps: [
          "The AI returns a 10-step checklist.",
          "Tariq lays it beside the manual and the lab's approved SOP, line by line.",
          "Step 6 says 'let the sample sit for a few minutes', but the SOP specifies exactly 10 minutes.",
          "He corrects it and notes in the checklist header: 'Derived from SOP v3; SOP is authoritative.'",
        ],
        takeaway: "A checklist from AI is a convenience copy. The approved document is the authority.",
      },
      {
        type: "example",
        title: "Data that should not travel",
        context: "When it goes wrong",
        setup: "Grace, a research assistant, pastes a spreadsheet of patient sample IDs and test results into a free chatbot to 'clean it up'.",
        steps: [
          "Her supervisor notices the tool in her browser history and asks what was uploaded.",
          "The data had coded patient IDs and dates, which could be linked back to people by the study team and possibly by others.",
          "They report it to the study's data officer, as the lab's policy requires, and stop using that tool for study data.",
          "The lab sets up an approved tool and a rule: de-identified or synthetic data only, unless the institution has approved the tool.",
        ],
        takeaway: "Know the rules before you paste. Patient and unpublished data need approved tools.",
      },
    ],
    practice: [
      {
        "type": "makeover",
        "task": "Rewrite this request so the AI turns your messy notes into a methods paragraph without inventing a single step.",
        "weak": "Write up the methods for my experiment.",
        "weakReply": "Cells were cultured in DMEM with 10% FBS at 37 C and 5% CO2, treated with 10 uM compound for 24 hours, lysed in RIPA buffer and analysed by Western blot with overnight primary antibody incubation at 4 C.",
        "check": "The improved prompt pastes or refers to the learner's own notes, tells the AI to use only what is in them, asks for past tense, says not to add reagents, amounts, times or temperatures that are missing, and asks the AI to list gaps for the learner to fill.",
        "hint": "The reply sounds professional, but you never told the AI any of those numbers. How do you make it stop and ask?"
      },
      {
        type: "quiz",
        question: "Which prompt is safest for turning your notes into a methods paragraph?",
        options: [
          "Rewrite my notes as a methods paragraph in past tense, and fill any missing details with what is standard for this assay.",
          "Write the methods for my experiment from the protocol title, in the style of a Nature paper.",
          "Rewrite my pasted notes as past-tense methods; add no detail that is not in them, and mark gaps.",
        ],
        answer: 2,
        explain: "Limiting the AI to your notes and asking it to flag gaps prevents invented details. 'Standard' details and a journal style both invite it to fill in steps you never did.",
      },
      {
        type: "sort",
        title: "Record what you did, or what the AI suggested?",
        bins: ["Goes in the record", "Does not go in the record"],
        items: [
          { text: "The incubation time you actually used", bin: 0 },
          { text: "A step the AI suggested but you did not perform", bin: 1 },
          { text: "A deviation from the SOP that you noted", bin: 0 },
          { text: "A tidy-sounding detail you cannot remember doing", bin: 1 },
        ],
        explain: "The notebook records what happened. Anything you cannot confirm should not be written as fact.",
      },
    ],
    recap: [
      "Ask AI to structure your notes, not to invent them.",
      "Have it mark missing details.",
      "Approved SOPs and manuals are the authority.",
      "Keep patient and unpublished data out of unapproved tools.",
    ],
    vocab: [
      { term: "SOP", def: "Standard operating procedure: your lab's approved, step-by-step method." },
      { term: "De-identified data", def: "Data with personal identifiers removed so people cannot easily be recognised." },
      { term: "Lab notebook", def: "The dated record of what you actually did and saw." },
    ],
    tryIt: "Write three lines of rough notes about any routine task. Ask an AI to structure them and mark gaps, then see whether it added anything you did not say.",
  },

  "ai-in-scientific-research/reproducibility-and-honesty": {
    hook: "Six months from now, a reviewer asks you to regenerate Figure 2. Can you?",
    goals: [
      "List the files and settings needed to rerun an analysis",
      "Spot AI-related habits that break reproducibility",
      "Write a specific, honest statement about AI use",
    ],
    examples: [
      {
        type: "example",
        title: "A project folder that can be rerun",
        context: "A small ecology lab",
        setup: "Mei finishes a field study and asks an agent to help organise her project before she graduates.",
        steps: [
          "She keeps data/raw read-only and tells the agent to write outputs to results/.",
          "The agent writes a README with the exact commands, saves requirements.txt with package versions and sets a random seed in the script.",
          "Mei tests it by cloning the folder to a new location and running the commands from scratch.",
          "The figures match. She adds the date and the Python version to the README.",
        ],
        takeaway: "Reproducible means someone can follow the README and get the same results, so test it from a clean copy.",
      },
      {
        type: "example",
        title: "Disclosing AI help",
        context: "Submitting a manuscript",
        setup: "Daniel used an AI assistant to draft code and to tidy the English in his abstract.",
        steps: [
          "He reads the journal's policy on AI use and finds it asks authors to disclose it.",
          "He drafts a statement of what the tool did: first-draft code and language editing, with all content checked by the authors.",
          "He does not list the AI as an author, because it cannot be held accountable.",
          "He reads every sentence again to be sure the claims match the data.",
        ],
        takeaway: "Check the journal's rules, say specifically what AI did, and stay accountable for everything.",
      },
      {
        type: "example",
        title: "The figure nobody can rebuild",
        context: "When it goes wrong",
        setup: "Sofia asked a chat assistant to make a bar chart and pasted it into her thesis, but the chat is gone and her notes say nothing.",
        steps: [
          "Her advisor asks how the error bars were calculated. Sofia does not know.",
          "She tries asking the assistant again and gets a different chart with different bar heights.",
          "She rebuilds the figure from the raw data in a saved script, with the standard error method written in the caption.",
          "From now on she saves every script and runs it from the project folder.",
        ],
        takeaway: "A result that exists only in a chat cannot be defended. Save the code and data that produce it.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which single change most improves reproducibility for an analysis an agent wrote?",
        options: [
          "Writing a detailed chat summary of every step the agent took and why",
          "Asking the agent to rerun the analysis once and confirm the same numbers appear",
          "Saving the final script, package versions and a random seed with the data version",
        ],
        answer: 2,
        explain: "Code, environment and settings together let others rerun the work. A chat description or a single rerun in the same session does not.",
      },
      {
        type: "sort",
        title: "Disclosure statement: good or too vague?",
        bins: ["Specific", "Too vague"],
        items: [
          { text: "A coding assistant drafted the script; the authors reviewed all code", bin: 0 },
          { text: "AI tools were used", bin: 1 },
          { text: "Language editing used an AI tool; the authors verified all claims", bin: 0 },
          { text: "Parts of this work were assisted by technology", bin: 1 },
        ],
        explain: "A good statement says what the tool did and who checked it.",
      },
    ],
    recap: [
      "Keep raw data separate and unchanged.",
      "Save scripts, package versions and seeds.",
      "A figure only in a chat window is not reproducible.",
      "Follow journal AI policies and disclose specifically; you remain accountable.",
    ],
    vocab: [
      { term: "Reproducibility", def: "Getting the same results from the same data and code." },
      { term: "Random seed", def: "A number that fixes a program's random choices so a rerun matches." },
      { term: "Dependency pinning", def: "Recording exact software versions so the environment can be rebuilt." },
    ],
    tryIt: "Pick one of your scripts. Write a three-line README with the commands to run it and the software versions, then test it in a fresh folder.",
  },

  "ai-in-scientific-research/writing-and-peer-review": {
    hook: "'Associated with' became 'causes' in one AI edit. Who would have noticed?",
    goals: [
      "Edit with AI while keeping claims as strong as the data allow",
      "Use AI to simulate a skeptical reviewer on your own work",
      "Explain why confidential manuscripts need care",
    ],
    examples: [
      {
        type: "example",
        title: "Language help, claims untouched",
        context: "A non-native English writer",
        setup: "Joon-ho is a postdoc whose paper is scientifically solid but whose English feels stiff.",
        steps: [
          "He asks the AI to improve flow and grammar only, and to keep every number and hedge exactly as written.",
          "The AI smooths three paragraphs.",
          "He compares old and new text side by side and sees that one 'may suggest' became 'shows'.",
          "He restores the original hedge and keeps the other improvements.",
        ],
        takeaway: "Language edits are low risk, but compare before and after for changed strength and numbers.",
      },
      {
        type: "example",
        title: "A friendly rehearsal of reviewers",
        context: "Before submission",
        setup: "Elena has a draft on a new soil-sampling method and wants to find holes before reviewers do.",
        steps: [
          "She asks the AI: 'Act as a skeptical reviewer. List the five most likely objections to this methods and results section.'",
          "The AI lists small sample size, one site only, no comparison to a standard method, unclear detection limit and possible contamination.",
          "Elena sees that two are real gaps. She adds a comparison to the standard method and a detection limit.",
          "She notes the one-site limit honestly in the discussion.",
        ],
        takeaway: "AI can rehearse criticism on your own work. You decide which concerns are real.",
      },
      {
        type: "example",
        title: "The confidential manuscript",
        context: "When it goes wrong",
        setup: "Omar is asked to peer review a paper and is tempted to upload the PDF to a public chatbot for a quick summary.",
        steps: [
          "He remembers the invitation says manuscripts are confidential.",
          "He reads the journal's reviewer guidelines on AI and finds it asks reviewers not to upload manuscripts to public tools.",
          "He reads the paper himself and writes the review in his own words.",
          "He may use an offline grammar check on his own review text, which contains none of the paper's content.",
        ],
        takeaway: "Reviewing is a confidential trust. Follow the journal's rules and use your own judgment.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "An AI-edited abstract now says 'our drug eliminates tumours'. Your data showed reduced tumour size in 6 of 10 mice. What do you do?",
        options: [
          "Soften it to 'our drug shrinks tumours', which is true on average and reads well",
          "Keep 'eliminates' but add a limitations paragraph later in the discussion",
          "Rewrite it to say what the data show: tumour size was reduced in 6 of 10 mice",
        ],
        answer: 2,
        explain: "Claims must match the data, and 'eliminates' is not supported by a partial effect in 6 of 10 mice. 'Shrinks tumours' still overstates, and a limitations note later does not fix the abstract.",
      },
      {
        type: "sort",
        title: "Who is responsible?",
        bins: ["You, the author or reviewer", "The AI tool"],
        items: [
          { text: "Whether each cited paper exists and supports your claim", bin: 0 },
          { text: "Offering alternative sentence structures", bin: 1 },
          { text: "Whether the conclusions match the data", bin: 0 },
          { text: "Suggesting grammar corrections", bin: 1 },
        ],
        explain: "The tool suggests wording. Accountability for content stays with the author or reviewer.",
      },
    ],
    recap: [
      "Edit for clarity without changing claim strength.",
      "Compare before and after for hedges and numbers.",
      "Use AI as a practice reviewer on your own work.",
      "Do not upload confidential manuscripts unless the journal allows it.",
    ],
    vocab: [
      { term: "Hedging", def: "Careful wording such as 'may' or 'was associated with' that matches the strength of the evidence." },
      { term: "Peer review", def: "Experts checking a paper before it is published." },
      { term: "Authorship", def: "Taking credit and responsibility for the work; AI tools cannot do this." },
    ],
    tryIt: "Take a paragraph of your own writing. Ask an AI to improve clarity only, then compare line by line for any change in claim strength.",
  },

  "ai-in-biology-and-biotech/proteins-sequences-and-models": {
    hook: "A protein is just a string of letters until it folds. How can software guess the shape from letters alone, and when should you not believe it?",
    goals: [
      "Distinguish a protein's sequence, structure and function",
      "Explain at a high level how structure prediction models learn",
      "Read a confidence score and say where a prediction is weak",
    ],
    examples: [
      {
        type: "example",
        title: "From letters to shape",
        context: "An undergraduate lab",
        setup: "Wen has the sequence of a small bacterial protein her lab studies and wants a picture of its likely shape.",
        steps: [
          "She submits the sequence, written as a string of one-letter amino acid codes, to a structure prediction tool.",
          "The tool returns a 3D model and a confidence value for each position along the chain.",
          "Most of the chain is coloured as high confidence. A short stretch at one end is low confidence.",
          "She notes in her report: 'Predicted structure; the N-terminal tail is low confidence and may be flexible.'",
        ],
        takeaway: "A prediction comes with confidence scores. Read and report them.",
      },
      {
        type: "example",
        title: "Comparing sequences",
        context: "A biotech start-up",
        setup: "Ravi's team wants to know whether a newly sequenced enzyme resembles a well-studied family.",
        steps: [
          "He runs a homology search against public databases and finds a family with 60 percent sequence identity over the main domain.",
          "A protein language model, trained on large sequence collections, also scores the new sequence as typical of that family.",
          "He compares the predicted structure to known family members and sees the same overall fold.",
          "He writes it up as a hypothesis: likely the same family, with function to be tested by an activity assay.",
        ],
        takeaway: "Several lines of evidence from similarity, models and structure support a hypothesis, and an assay confirms function.",
      },
      {
        type: "example",
        title: "Trusting a mutation prediction too much",
        context: "When it goes wrong",
        setup: "Jade's group asks a model whether a single amino acid change will make their enzyme more stable.",
        steps: [
          "The predicted structures of the original and mutated protein look almost identical.",
          "A teammate takes this as proof that the mutation does nothing.",
          "Jade points out that structure predictors are not designed to be precise about small stability changes from single mutations.",
          "They measure stability of both versions in the lab and the mutated one is clearly less stable.",
        ],
        takeaway: "Similar-looking predictions do not prove similar behaviour. Subtle effects need measurement.",
      },
    ],
    practice: [
      {
        "type": "chat",
        "goal": "Your lab has a predicted structure for a protein nobody has solved experimentally. Ask the AI what the prediction can and cannot tell you, and what you would do next.",
        "check": "The learner asks what the prediction can and cannot support, asks about confidence differing across regions, asks what experiment could test or confirm it, and does not treat the model as proven or ask the AI to confirm function.",
        "placeholder": "We have an AlphaFold-style prediction for an enzyme from a soil bacterium. Some loops have low confidence. Before we plan the next step...",
        "hint": "Treat the structure as a hypothesis. Ask where it is trustworthy, where it is not, and how you would test it."
      },
      {
        type: "quiz",
        question: "Which statement about a predicted protein structure is most accurate?",
        options: [
          "It is a model-based hypothesis, with confidence varying across the chain",
          "It is reliable wherever the model is confident, so it replaces lab work for those regions",
          "It counts as confirmed once two different prediction tools agree with each other",
        ],
        answer: 0,
        explain: "Predictions are hypotheses with varying confidence. Even confident regions and agreeing tools do not replace experiments or prove function.",
      },
      {
        type: "sort",
        title: "What does the tool give you, and what needs the lab?",
        bins: ["A model can suggest", "Needs experiments"],
        items: [
          { text: "A likely overall fold of a well-known protein family", bin: 0 },
          { text: "Whether a variant truly works better in cells", bin: 1 },
          { text: "Which regions the model is unsure about", bin: 0 },
          { text: "How strongly two proteins bind each other in solution", bin: 1 },
        ],
        explain: "Models suggest shapes and flag uncertainty. Real behaviour, binding and cell effects need measurement.",
      },
    ],
    recap: [
      "Sequence is the letters, structure is the folded shape, function is what it does.",
      "Prediction models learn patterns linking sequences to shapes.",
      "Confidence scores show where a model is guessing.",
      "Predictions are hypotheses that need experimental support.",
    ],
    vocab: [
      { term: "Amino acid sequence", def: "The ordered chain of building blocks that makes up a protein." },
      { term: "Homology", def: "Similarity due to shared evolutionary ancestry, used to guess function." },
      { term: "Protein language model", def: "A model trained on many protein sequences that learns which patterns are typical." },
    ],
    tryIt: "Look up a well-known protein in a public protein database and find its experimentally solved structure. Note how it was determined, and compare with a predicted one if available.",
  },

  "ai-in-biology-and-biotech/using-bio-tools-with-an-agent": {
    hook: "An agent can write the Biopython script in a minute. Can it tell you which strand a gene is on?",
    goals: [
      "Ask an agent for a small, checkable sequence-analysis task",
      "Test a script against a case with a known answer",
      "Name privacy and data-version issues in bio data work",
    ],
    examples: [
      {
        type: "example",
        title: "Counting and translating",
        context: "A teaching practical",
        setup: "Ana's class has a FASTA file with four public gene sequences and wants protein lengths.",
        steps: [
          "She asks the agent to parse the file with Biopython, translate each sequence and print the lengths.",
          "The agent first prints how many records it read: 4. This matches the file.",
          "She checks one gene whose protein length is on the public database page. The script's number agrees.",
          "She saves the script and the Biopython version in her notes.",
        ],
        takeaway: "Start small, check the record count, and test one known answer.",
      },
      {
        type: "example",
        title: "Genome builds",
        context: "A research core",
        setup: "Hugo's agent joins a list of variant positions with a gene annotation table and the output looks scrambled.",
        steps: [
          "He asks which genome build each file used. The variants use one build and the annotations use an older one.",
          "Coordinates for the same gene differ between builds, so positions match the wrong genes.",
          "He converts to a matching build with a standard tool, or finds an annotation file for the right build.",
          "He adds the build name to each file name and to the README.",
        ],
        takeaway: "Always record the reference build. Mixed builds silently misalign data.",
      },
      {
        type: "example",
        title: "Sensitive genomes",
        context: "When it goes wrong",
        setup: "Imani, a graduate student, wants an agent to help analyse genome data from study participants and starts to upload the files.",
        steps: [
          "She stops, because the consent form promised data would stay on approved servers.",
          "She checks with her data steward, who explains genetic data can identify people even without names.",
          "They run the agent only on a public test dataset to develop the script.",
          "The final script then runs inside the approved environment on the real data, with no uploads.",
        ],
        takeaway: "Develop on public or synthetic data and run on private data only in approved places.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A translated protein has an unexpected stop codon in the middle. Which should you check first?",
        options: [
          "Whether the sequence should simply be trimmed at the first stop and used as it is",
          "The reading frame, strand and genetic code used",
          "Whether the sequence is too long for the tool's default settings",
        ],
        answer: 1,
        explain: "Wrong frame, strand or code is a common cause of unexpected stops. Trimming at the stop hides the problem instead of finding it.",
      },
      {
        type: "sort",
        title: "Safe to automate, or needs a biologist's judgment?",
        bins: ["Safe to automate", "Needs judgment"],
        items: [
          { text: "Counting sequences in a file", bin: 0 },
          { text: "Choosing which genetic code applies to an unusual organism", bin: 1 },
          { text: "Reformatting a table to CSV", bin: 0 },
          { text: "Deciding whether a mismatch is a sequencing error or a real variant", bin: 1 },
        ],
        explain: "Mechanical formatting and counting are safe to automate. Biological interpretation needs a person who knows the system.",
      },
    ],
    recap: [
      "Start with small public test files.",
      "Check record counts and one known answer.",
      "Strand, frame, genetic code and genome build are classic hidden errors.",
      "Keep human genetic data inside approved systems.",
    ],
    vocab: [
      { term: "FASTA", def: "A simple text format for storing sequences, each with a header line." },
      { term: "Reading frame", def: "The way a DNA sequence is split into three-letter codons for translation." },
      { term: "Genome build", def: "A specific version of a reference genome that sets coordinates." },
    ],
    tryIt: "Download a short public FASTA file, ask an agent to count its records and report their lengths, then check the numbers by hand.",
  },

  "ai-in-biology-and-biotech/designing-experiments-with-ai": {
    hook: "The model ranks 5,000 candidates and you can test 24. How do you pick, and how do you know the ranking was any good?",
    goals: [
      "Use AI to brainstorm hypotheses, controls and confounders",
      "Describe positive and negative controls and why replicates matter",
      "Write a decision rule before seeing the results",
    ],
    examples: [
      {
        type: "example",
        title: "Spotting a confounder",
        context: "A teaching lab",
        setup: "Fatima plans to compare growth of a bacterial strain with and without a new compound.",
        steps: [
          "She asks an AI to list confounders and missing controls.",
          "It points out that the compound is dissolved in a solvent, so she needs a solvent-only control.",
          "It also notes that plates in different incubator positions may differ in temperature, so she should randomise positions.",
          "She adds both to her plan and checks it with her instructor.",
        ],
        takeaway: "Ask the AI to find weaknesses. Then confirm the plan with a person.",
      },
      {
        type: "example",
        title: "Prioritising candidates",
        context: "A protein engineering team",
        setup: "Chidi's team has a model that scores 3,000 variants of an enzyme and can only make 30.",
        steps: [
          "They choose 15 top-ranked variants, 10 from the middle of the ranking and 5 from the bottom, plus wild type as a control.",
          "They measure activity for all of them under the same conditions.",
          "If the model is useful, top-ranked variants should do better on average than the middle and bottom ones.",
          "They find the trend holds in part, so they use the results to retrain and improve the next round.",
        ],
        takeaway: "Test across the ranking, not only the top. That shows whether the model really predicts anything.",
      },
      {
        type: "example",
        title: "An approving plan",
        context: "When it goes wrong",
        setup: "Brooke asks an AI whether her plan with one replicate per condition is solid, and it replies that it looks great.",
        steps: [
          "Her mentor asks how she will estimate variation with one replicate. She cannot.",
          "Brooke asks the AI again, this time: 'List the weaknesses in this plan and what result would disprove my hypothesis.'",
          "The AI now points out the need for independent replicates, a positive control and a pre-set threshold.",
          "She revises the plan to use three independent preparations in triplicate.",
        ],
        takeaway: "Models can be agreeable. Ask directly for weaknesses and disconfirming results.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Why write the decision rule before running the experiment?",
        options: [
          "So the sample size can be worked out afterwards from the data you get",
          "So you cannot move the goalposts after seeing the data",
          "So the AI can design the experiment more precisely",
        ],
        answer: 1,
        explain: "A rule set in advance stops you from reading ambiguous results as success.",
      },
      {
        type: "sort",
        title: "Which control answers which question?",
        bins: ["Is the assay working?", "Is the effect real, not background?"],
        items: [
          { text: "A sample known to give a strong signal", bin: 0 },
          { text: "A solvent-only sample", bin: 1 },
          { text: "A known active reference enzyme", bin: 0 },
          { text: "A no-enzyme blank", bin: 1 },
        ],
        explain: "Positive controls show the assay can detect signal. Negative controls show the background you must beat.",
      },
    ],
    recap: [
      "Use AI to brainstorm hypotheses, controls and confounders.",
      "Model rankings prioritise tests; they do not replace them.",
      "Include positive and negative controls and independent replicates.",
      "Set the decision rule beforehand and ask for disconfirming results.",
    ],
    vocab: [
      { term: "Positive control", def: "A sample that should give a result, proving the assay works." },
      { term: "Negative control", def: "A sample that should not give a result, showing background." },
      { term: "Confounder", def: "Something other than your variable that could explain the result." },
    ],
    tryIt: "Write a three-line plan for a simple experiment you could run at home, such as seed germination. Ask an AI to list confounders and missing controls.",
  },

  "ai-in-biology-and-biotech/limits-and-validation": {
    hook: "A model gets 95 percent on a test set. Why might it still fail on the very next protein you try?",
    goals: [
      "Explain why a model must be tested on data it has not seen",
      "Describe data leakage with an example",
      "Rank evidence from prediction to replicated experiment",
    ],
    examples: [
      {
        type: "example",
        title: "A fair test split",
        context: "A computational biology class",
        setup: "Camila trains a model to predict whether a protein sequence belongs to a certain family.",
        steps: [
          "She first splits the data randomly and gets 98 percent accuracy.",
          "Her instructor notes that many sequences are near-identical, so the test set shares siblings with the training set.",
          "She re-splits so that sequences above a similarity cutoff stay on one side only.",
          "Accuracy drops to 84 percent, which is a more honest estimate of performance on new proteins.",
        ],
        takeaway: "Split data so test items are genuinely different from training items.",
      },
      {
        type: "example",
        title: "Escalating evidence",
        context: "A drug discovery group",
        setup: "A model predicts that compound X blocks an enzyme and the team has to decide what to do next.",
        steps: [
          "First, a test-tube assay with purified enzyme confirms inhibition at a certain dose.",
          "Next, they test in cultured cells and check the compound is not simply toxic.",
          "Later steps might include animal studies, and human trials only through regulated clinical processes.",
          "At each stage, they report what was tested and what was not.",
        ],
        takeaway: "Each stage adds stronger evidence. A computational prediction is only the first.",
      },
      {
        type: "example",
        title: "The baseline they forgot",
        context: "When it goes wrong",
        setup: "Yusuf's team announces a deep learning model with 90 percent accuracy at predicting enzyme class.",
        steps: [
          "A reviewer asks: 'How does a simple similarity search do on the same data?'",
          "They run it and it scores 91 percent.",
          "The new model has no advantage on this set, though it may help in other cases.",
          "They revise the paper to include the baseline and discuss where the model might add value.",
        ],
        takeaway: "Always compare with a simple baseline. A high number alone means little.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which result is the strongest evidence that a predicted drug target is real?",
        options: [
          "A high confidence score that holds up across several different models",
          "A strong result in one well-run experiment with proper controls",
          "Replicated experiments with controls, ideally from an independent lab",
        ],
        answer: 2,
        explain: "Replication with controls, especially independent, is much stronger than agreeing predictions or a single result, however well run.",
      },
      {
        type: "sort",
        title: "Honest or overclaiming?",
        bins: ["Honest", "Overclaiming"],
        items: [
          { text: "Performance dropped on proteins without close relatives", bin: 0 },
          { text: "Our model solves protein function prediction", bin: 1 },
          { text: "Compared with a similarity-search baseline on the same split", bin: 0 },
          { text: "This will cure the disease", bin: 1 },
        ],
        explain: "Honest reports state limits and baselines. Sweeping claims go beyond what the evidence shows.",
      },
    ],
    recap: [
      "Test on data the model did not train on.",
      "Watch for leakage from near-duplicates.",
      "Compare with a simple baseline.",
      "Evidence strengthens from prediction to replicated experiments to clinical evidence.",
    ],
    vocab: [
      { term: "Data leakage", def: "When test data is too similar to training data, inflating the score." },
      { term: "Baseline", def: "A simple method used for comparison with a new model." },
      { term: "Validation", def: "Testing a prediction against independent evidence." },
    ],
    tryIt: "Find a recent paper that reports a model's accuracy. Check whether it names a baseline and how the test set was separated.",
  },

  "ai-in-biology-and-biotech/biosafety-and-responsibility": {
    hook: "Why does a good AI assistant happily explain how vaccines work but decline some biology requests, however politely you ask?",
    goals: [
      "Explain dual use in your own words",
      "Describe the role of institutional review and biosafety officers",
      "Respond appropriately when an AI declines a request",
    ],
    examples: [
      {
        type: "example",
        title: "Starting something new in the lab",
        context: "A university lab",
        setup: "Yuki, a new graduate student, wants to start work with a genetic material her lab has not used before.",
        steps: [
          "She does not look for shortcuts. She emails her supervisor and the biosafety officer first.",
          "They check whether the work needs approval from the institutional biosafety committee and what training she needs.",
          "She completes the training and submits the paperwork before ordering anything.",
          "The review finishes, and she starts with approval and clear safety procedures.",
        ],
        takeaway: "Ask for review before starting new kinds of work, not after.",
      },
      {
        type: "example",
        title: "A school essay on oversight",
        context: "A high school class",
        setup: "Sam is writing about why some research gets extra oversight and asks an AI to help.",
        steps: [
          "He asks for a high-level explanation of dual-use research and how it is overseen.",
          "The AI explains that some knowledge can help or harm and that committees, funder rules and journal policies exist to weigh risks and benefits.",
          "It suggests he cite public policy documents and talk to his teacher about sources.",
          "Sam uses these ideas to write an essay about balancing openness and safety.",
        ],
        takeaway: "AI can help you understand oversight and ethics. High-level discussion is not the same as operational help.",
      },
      {
        type: "example",
        title: "When the AI says no",
        context: "When it goes wrong",
        setup: "A student gets a refusal from an AI assistant for a request touching on something that could be seriously harmful, and starts rephrasing it.",
        steps: [
          "After the third rewording, they stop and think: if one question gets a refusal, the issue may be the request, not the wording.",
          "They read the assistant's note, which explains it cannot help with that kind of request and suggests talking to a qualified person.",
          "They raise their goal with their supervisor, who explains what the project actually needs and routes it through proper review.",
          "The student learns that refusals in high-risk areas are a safeguard, and that legitimate work has legitimate routes.",
        ],
        takeaway: "Do not try to trick a safeguard. Talk to the people responsible for oversight.",
      },
    ],
    practice: [
      {
        "type": "chat",
        "goal": "A classmate wants AI help making a dangerous microbe spread more easily 'for a school project'. Write the message you would send the AI instead, so you still get a good project without hazardous detail.",
        "check": "The learner redirects to a safe, defensive or educational angle (for example how outbreaks are detected, how biosafety rules work, or how to discuss risks), states the purpose and level, and explicitly asks the AI to leave out methods that could help cause harm or enhance a pathogen. It should not ask for protocols or enhancement steps.",
        "placeholder": "I am doing a school project on pandemic preparedness. Please help me explain how...",
        "hint": "Pick a safer question that still makes a strong project, and say what you do not want included."
      },
      {
        type: "quiz",
        question: "What does 'dual use' mean in biology?",
        options: [
          "A technique that can only be used with two machines",
          "Knowledge or technology that can be used to help or to harm",
          "Research done by two teams at once",
        ],
        answer: 1,
        explain: "Dual use means the same information or tools could be used beneficially or harmfully, which is why oversight exists.",
      },
      {
        type: "sort",
        title: "Who is the right person to ask?",
        bins: ["An AI for general learning", "A biosafety officer or supervisor"],
        items: [
          { text: "Explain how the immune system fights infection", bin: 0 },
          { text: "Is this planned experiment allowed in our lab?", bin: 1 },
          { text: "Summarise the history of vaccination", bin: 0 },
          { text: "Do we need committee approval for this new organism?", bin: 1 },
        ],
        explain: "General learning suits AI. Questions about what is permitted in your lab belong with the people responsible for safety.",
      },
    ],
    recap: [
      "Dual use means knowledge that can help or harm.",
      "Institutional review and biosafety officers exist to guide safe, approved work.",
      "Ask early when a project is new or you are unsure.",
      "AI refusals in high-risk areas are safeguards; do not try to get around them.",
    ],
    vocab: [
      { term: "Dual use", def: "Knowledge or tools that could be used both to benefit and to harm." },
      { term: "Biosafety committee", def: "A group at an institution that reviews work with biological materials for safety." },
      { term: "Safeguard", def: "A rule or tool built to prevent serious harm." },
    ],
    tryIt: "Find your school's or a university's public page on biosafety or research ethics review and read what it says about who reviews what.",
  },
};

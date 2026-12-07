import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_6: Record<string, Lesson[]> = {
  "ai-in-scientific-research": [
    lesson("literature-search-and-reading", "Literature search and reading", 0, 10, [
      card(
        "AI can find and skim. It cannot vouch.",
        [
          "A literature review has three jobs: find the papers, read them, and judge them. AI helps most with the first two. It can suggest search terms and synonyms, build a Boolean query for PubMed or Google Scholar, summarize an abstract, and pull a methods table out of a PDF you paste in.",
          "The third job stays yours. A chatbot with no search tool will happily invent a plausible paper: real-sounding authors, a journal, a year, a DOI. Even tools that cite sources can misread a paper, for example reporting a result from the introduction (prior work) as the paper's own finding.",
          "A safe habit: use AI to widen the net, then open every paper you will cite. Read the abstract, the methods and the main figure yourself. Check that the reference exists, that the claim is in the paper, and that the sample and design support the claim.",
        ],
        "think",
      ),
      compare(
        "Asking for sources",
        [
          "Weak",
          "Give me 5 papers proving that intermittent fasting improves memory in adults, with citations.",
          "1. Hartwell, M. & Osei, K. (2019). Fasting and hippocampal function in adults. Journal of Metabolic Neuroscience, 14(3), 211-226.\n2. Lindqvist, R. et al. (2020). Time-restricted eating and working memory. Cognitive Health Reports, 8(2), 45-59.\n(three more in the same format)",
        ],
        [
          "Strong",
          "I am reviewing evidence on intermittent fasting and memory in adults. Suggest a PubMed search string with MeSH terms and synonyms, and list the study designs I should filter for (RCTs, cohort). Do NOT invent citations; I will run the search myself. Also list what would count as evidence against the claim.",
          "Suggested query: (\"Fasting\"[MeSH] OR \"intermittent fasting\" OR \"time-restricted eating\") AND (\"Memory\"[MeSH] OR \"cognition\" OR \"working memory\") AND adult. Filter: randomized controlled trial, cohort studies, systematic reviews. Evidence against: null results in RCTs, effects only in animal models, outcomes only self-reported, no control for sleep or weight loss. I cannot verify specific papers; run this search and check each hit.",
        ],
        "The weak prompt demanded a conclusion and got citations that cannot be trusted. The strong prompt asked for search strategy and counter-evidence, tasks AI does well, and left verification to the researcher.",
      ),
      quiz(
        "A chatbot summarizes a paper and says \"the study found the drug reduced tumour size by 40 percent.\" What is the best next step?",
        [
          "Check that the paper is peer reviewed and recent, then cite the number as the chatbot gave it",
          "Open the paper, find that number in the results, and check the model it was measured in",
          "Search for another article reporting a 40 percent reduction, and cite it if one agrees",
        ],
        1,
        "A specific number is not evidence it exists. Find it in the results section and check the model system, sample size and comparison. Peer review or a second article quoting the same figure does not tell you what the summary got right.",
      ),
      sort(
        "Good job for AI, or yours to do?",
        ["Good AI job", "Yours to do"],
        [
          ["Suggest alternative keywords and MeSH-style terms for a search", 0],
          ["Turn a dense abstract into a plain-language summary to triage reading order", 0],
          ["Decide whether a paper's sample size is adequate for its claim", 1],
          ["Extract a table of sample size, species and dose from papers you pasted in", 0],
          ["Confirm a reference you plan to cite really exists and says what you claim", 1],
        ],
        "AI is strong at generating terms, triaging and extracting from text you supplied. Judging quality and verifying citations are your responsibility.",
      ),
      makeover(
        "Rewrite this prompt so an AI helps you scope a review instead of making up evidence.",
        "Summarize everything known about microplastics and gut health.",
        "Microplastics are tiny particles found everywhere. Studies show they cause gut inflammation, disrupt the microbiome, and lead to disease in humans. Researchers agree more work is needed.",
        "The improved prompt states the research question, the population or model system, asks for search terms or a structure (not conclusions), asks the AI to separate human from animal evidence, and tells it not to invent citations.",
        "Say what question you are answering, ask for search terms and a reading plan, and forbid made-up references.",
      ),
      cel("Source Checker", 30, "You use AI to cast a wide net, then you read the paper yourself."),
    ]),
    lesson("coding-analyses-with-an-agent", "Coding analyses with an agent", 1, 11, [
      card(
        "A coding agent is a fast graduate student who never checks its own work",
        [
          "Many researchers are not full-time programmers. A coding agent can write and run Python or R: load a CSV with pandas, fit a regression, draw a figure, fix an error message. That removes hours of boilerplate and makes small analyses accessible.",
          "The danger is silent wrongness. Code that runs is not code that is right. An agent can drop rows with missing values without telling you, merge on the wrong key, apply a test that assumes normality to skewed data, or tune choices until p drops below 0.05.",
          "So give the agent the question, the data dictionary and your analysis plan, and ask it to log every transformation. Then check: row counts before and after each step, a plot of the raw data, a result you can reproduce by hand on a small subset. Run it on a copy of the data, with the original kept read-only.",
        ],
        "think",
      ),
      trace(
        "An agent analyses a plate-reader dataset",
        [
          ["user", "In data/assay.csv (96 wells, columns: well, condition, od600), compare growth between control and treatment. Plan: Welch t-test. Keep raw data untouched and log every step."],
          ["call", "run: df = pd.read_csv('data/assay.csv'); print(df.shape); print(df.isna().sum())"],
          ["result", "(96, 3)  od600 has 6 missing values", "The agent surfaced the missing values rather than hiding them."],
          ["think", "Six wells missing. Dropping them is a choice. I should report it, not do it quietly."],
          ["call", "run: df.groupby('condition').od600.agg(['count','mean','std'])"],
          ["result", "control: n=44 mean=0.81 sd=0.09 | treatment: n=46 mean=0.64 sd=0.15", "Check: 44 + 46 = 90, and 90 + 6 missing = 96. The counts reconcile."],
          ["call", "run: scipy.stats.ttest_ind(control, treatment, equal_var=False)"],
          ["result", "t = 6.46, p < 0.001"],
          ["human", "Researcher opens the 6 missing wells on the plate map and sees they were all on one edge row, a likely evaporation problem.", "A human noticed a pattern the agent could not see from the CSV."],
          ["final", "Treatment lowered mean OD600 (0.64 vs 0.81, Welch t-test). Six edge-row wells excluded for missing values: flagged for review. Script and log saved to analysis/assay_v1.py."],
        ],
        {
          at: 7,
          question: "Before trusting the p-value, what should the researcher check first?",
          options: [
            "That the agent's code ran without errors",
            "That the groups, row counts and exclusions match the experiment as it was actually run",
            "That the p-value is below 0.05",
          ],
          answer: 1,
          explain: "A clean run says nothing about whether the right rows were compared. Reconcile counts and exclusions against the lab record before reading the statistic.",
        },
      ),
      quiz(
        "An agent reports a significant result after trying four different tests and three outlier rules. What is the problem?",
        [
          "Nothing, as long as the final code runs cleanly and the winning result is reported with its exact p-value",
          "Four tests are too few to be reliable; run a dozen more and report the most common conclusion",
          "Trying many analyses and reporting the one that worked inflates false positives; set the plan beforehand",
        ],
        2,
        "Flexible, unplanned choices raise the chance of a spurious result. Write the analysis plan first, and report all analyses you ran, even if you only highlight one.",
      ),
      sort(
        "Which check catches which failure?",
        ["Row counts before and after", "Plot the raw data", "Rerun on a tiny hand-checked subset"],
        [
          ["A merge silently dropped 12 percent of samples", 0],
          ["A unit mix-up put some values 1000 times too large", 1],
          ["You want to confirm the agent's formula matches your hand calculation", 2],
          ["A filter step removed all of one treatment group", 0],
          ["Two clusters in the data suggest a batch effect", 1],
        ],
        "Different checks catch different failures: counts find lost rows, plots find odd values and structure, small hand-checked runs verify the logic.",
      ),
      makeover(
        "Rewrite this request so a coding agent produces an analysis you can audit.",
        "Analyze my data and tell me if the drug works.",
        "I loaded your data, removed outliers, tried several tests and found a significant effect (p = 0.03). The drug works.",
        "The improved prompt names the file and columns, states the hypothesis and the planned test in advance, forbids silent exclusions, asks for a log of every step with row counts, and asks for the script to be saved.",
        "Give the file, the question, the planned test, and demand a logged, saved, reproducible script.",
      ),
      cel("Analysis Auditor", 35, "You let the agent code and you do the checking."),
    ]),
    lesson("lab-notes-and-protocols", "Lab notes and protocols", 2, 9, [
      card(
        "Great for tidying, risky for inventing",
        [
          "Lab work generates scattered records: handwritten notes, instrument printouts, quick phone photos, half-remembered steps. AI is good at turning your own notes into structure: a clean methods paragraph, a checklist from a protocol you already trust, a table of reagents and volumes, a draft of the next day's plan.",
          "It is not a source of protocol truth. A model can produce a fluent step that is wrong: a wrong incubation time, a mismatched concentration, a unit slip between microlitres and millilitres. In the lab those errors waste samples or cause real harm.",
          "Treat AI output as a draft you compare against the source: the manufacturer's manual, your lab's approved SOP, the paper's methods. Record what was done, not what the AI thinks should have been done. And keep unpublished data, patient-derived data and anything covered by an agreement out of consumer tools unless your institution approves the tool.",
        ],
        "think",
      ),
      compare(
        "Cleaning up a lab notebook entry",
        [
          "Weak",
          "Write the methods for a Western blot.",
          "Cells were lysed in RIPA buffer and 20 ug protein was loaded on a 10% gel. Transfer was at 100 V for 1 hour. Membranes were blocked in 5% milk and incubated with primary antibody overnight. Bands were detected by chemiluminescence.",
        ],
        [
          "Strong",
          "Here are my raw notes from today (pasted below). Rewrite them as a methods paragraph in past tense. Use only what is in my notes. If a detail is missing (antibody dilution, exposure time), insert [MISSING: ...] instead of guessing. Notes: lysed HEK293 in RIPA 30 min on ice, spun 14000g 15 min, BCA, loaded 25ug/lane 4-12% gel, transfer 90V 90 min, block 5% BSA 1h",
          "HEK293 cells were lysed in RIPA buffer for 30 min on ice and centrifuged at 14,000 g for 15 min. Protein concentration was measured by BCA assay. Twenty-five micrograms of protein per lane was run on a 4-12% gel and transferred at 90 V for 90 min. Membranes were blocked in 5% BSA for 1 h. [MISSING: primary antibody and dilution] [MISSING: detection method and exposure]",
        ],
        "The weak prompt produced a generic method the AI invented, which would not match what you did. The strong prompt kept the AI to your facts and marked gaps instead of filling them.",
      ),
      quiz(
        "An AI-drafted protocol says \"incubate 30 minutes\" but your lab's SOP says 3 hours. What do you do?",
        [
          "Run both times in parallel and keep whichever gives the cleaner result, then update the SOP to match",
          "Follow the AI draft, since 30 minutes would save time and the SOP may be out of date",
          "Follow the approved SOP or the manufacturer's manual, and treat the AI draft as wrong until sourced",
        ],
        2,
        "Approved protocols are the authority. An AI draft is only useful if it matches them, and any difference is a reason to check the source.",
      ),
      sort(
        "Safe to paste into a general AI tool?",
        ["Fine", "Check policy first"],
        [
          ["Your own notes about a public yeast strain, with no sample IDs", 0],
          ["A generic question about how a standard buffer works", 0],
          ["Unpublished results you plan to patent", 1],
          ["Clinical samples with patient identifiers", 1],
          ["Data covered by a collaborator's confidentiality agreement", 1],
        ],
        "Unpublished, identifiable or contractually protected material needs institutional approval before it goes into any outside tool.",
      ),
      cel("Notebook Keeper", 30, "You tidy with AI and record what you truly did."),
    ]),
    lesson("reproducibility-and-honesty", "Reproducibility and honesty", 3, 10, [
      card(
        "If you can't rerun it, it isn't a result",
        [
          "Reproducibility means someone else, or you in six months, can take your data and code and get the same numbers. AI helps: an agent can write a README, pin package versions in a requirements file, convert a messy notebook into a script, or add a README with exact commands.",
          "AI also adds new risks. If an agent edited your analysis in a chat and you did not save the final script, you cannot reproduce it. If it changed your data file in place, the original is gone. If it generated a figure you cannot explain, you cannot defend it.",
          "Honest reporting adds one more layer: say how AI was used. Many journals and funders ask for disclosure of AI use in analysis and writing, and the rules differ, so check your target journal's policy. AI cannot be an author because it cannot take responsibility. You are accountable for every number, figure and sentence.",
        ],
        "think",
      ),
      sort(
        "Reproducible habit or risk?",
        ["Reproducible habit", "Risk"],
        [
          ["Keep raw data read-only and write results to a separate folder", 0],
          ["Save the exact script and package versions an agent used", 0],
          ["Let an agent overwrite the original spreadsheet with cleaned values", 1],
          ["Use a figure from an AI chat without saving the code that made it", 1],
          ["Set a random seed and record it with the results", 0],
          ["Remember what you asked the AI and skip logging it", 1],
        ],
        "Reproducibility depends on saved inputs, saved code and recorded settings. Anything living only in a chat window or an overwritten file is a risk.",
      ),
      quiz(
        "A reviewer asks you to rerun a figure from a notebook an agent wrote last spring. The packages have updated and the numbers shift slightly. What would have prevented this?",
        [
          "Keeping the chat with the agent, so it could be asked to regenerate the same analysis from memory",
          "Running the notebook on the latest packages each time, so the figure always reflects current methods",
          "Recording exact package versions and a random seed, and saving the script with the data version",
        ],
        2,
        "Pinning versions and seeds, and saving script and data together, lets you recreate the same environment. Agents do not remember past sessions unless you saved the work.",
      ),
      compare(
        "Describing AI use in a methods section",
        [
          "Vague",
          "Draft a sentence for my methods about how I used AI.",
          "Data were analyzed with the help of advanced AI tools.",
        ],
        [
          "Specific",
          "Draft a methods sentence from these facts only: I used a coding agent to write the first draft of the Python analysis script; I reviewed and edited all code; final analyses ran in Python 3.11 with pandas and scipy, versions in requirements.txt; script is in the supplementary repository.",
          "A coding assistant was used to draft the initial Python analysis script; the authors reviewed, edited and validated all code. Final analyses used Python 3.11 with pandas and scipy (versions in requirements.txt). The script is available in the supplementary repository.",
        ],
        "Specific disclosure says what the AI did, what you did, and where the code lives. Vague disclosure helps no one reproduce or judge the work.",
      ),
      makeover(
        "Rewrite this request so an agent helps make your analysis reproducible without changing your data.",
        "Clean up my project so it's reproducible.",
        "I merged your three notebooks, overwrote data/raw.csv with the cleaned data, and removed unused files.",
        "The improved prompt tells the agent not to modify files in data/raw, asks it to write a README with exact run commands, pin package versions in a requirements file, set a seed, and list what it changed.",
        "Protect raw data, ask for README, pinned versions, a seed and a change list.",
      ),
      cel("Honest Scientist", 35, "Your results can be rerun, and your methods tell the truth about AI."),
    ]),
    lesson("writing-and-peer-review", "Writing and peer review", 4, 10, [
      card(
        "Polish the prose, own the claims",
        [
          "Scientific writing rewards clarity. AI can tighten sentences, fix grammar for non-native English writers, draft a plain-language summary, suggest a structure for a cover letter, or play a skeptical reviewer and list weaknesses in your argument before the real reviewers do.",
          "It can also overstate. AI loves smooth, confident sentences, so a careful finding (\"was associated with\") can become a causal one (\"causes\"). It may add citations that do not exist, or turn your hedged claim into a headline. Every claim in the final text must match your data.",
          "On the reviewing side, confidentiality matters. A manuscript sent to you for peer review is a confidential document; many journals forbid uploading it to a public AI tool. Check the journal's policy. And a reviewer's judgment, whether the science is sound, cannot be handed to a chatbot.",
        ],
        "think",
      ),
      compare(
        "Editing a results sentence",
        [
          "Careless",
          "Make this sentence stronger: \"Higher sleep duration was associated with better exam scores in our sample of 212 students.\"",
          "Longer sleep significantly improves exam performance in students.",
        ],
        [
          "Careful",
          "Edit this sentence for clarity only. Keep the claim exactly as strong as it is: it is observational, 212 students, one university. Do not add causal language or new facts. \"Higher sleep duration was associated with better exam scores in our sample of 212 students.\"",
          "In our sample of 212 students, longer sleep duration was associated with higher exam scores.",
        ],
        "The careless edit changed association into causation. The careful prompt told the AI what could and could not change.",
      ),
      quiz(
        "You are asked to peer review a paper under a confidentiality agreement. What is the right use of a public chatbot?",
        [
          "Paste in only the abstract and methods to get a summary, since the results stay private",
          "Upload it to a paid AI plan that promises not to train on your data, since the data stays private",
          "Do not upload the confidential manuscript unless the journal's policy allows it; write your own review",
        ],
        2,
        "Manuscripts under review are confidential. Uploading them, or parts of them, to an outside tool can breach that trust even with a no-training promise, so follow the journal's AI policy.",
      ),
      sort(
        "Fine use of AI, or a line crossed?",
        ["Fine", "Line crossed"],
        [
          ["Ask AI to fix grammar in your own draft, then check the meaning is unchanged", 0],
          ["Have AI play a skeptical reviewer on your own manuscript to find weak points", 0],
          ["List AI as a co-author on the paper", 1],
          ["Let AI invent references to fill your reference list", 1],
          ["Have AI write the discussion section and submit it unread", 1],
        ],
        "AI can help you write and test your argument. It cannot be an author, supply facts it made up, or replace your reading of what you submit.",
      ),
      chat(
        "Ask the AI to act as a skeptical reviewer of a short claim you invent, and say what a good review should include.",
        "The learner's message gives a specific claim or short abstract (invented is fine), asks the AI to critique it as a skeptical reviewer, and asks about at least one concrete issue such as sample size, controls, alternative explanations or overstated conclusions.",
        "e.g. Act as a skeptical reviewer. Our study of 30 mice found compound X reduced inflammation. List the main weaknesses...",
        "Include a short claim and ask for concrete weaknesses: sample size, controls, alternative explanations.",
      ),
      cel("Careful Writer", 35, "You use AI to sharpen your writing and keep every claim honest."),
    ]),
  ],
  "ai-in-biology-and-biotech": [
    lesson("proteins-sequences-and-models", "Proteins, sequences and models", 0, 11, [
      card(
        "Sequence in, structure out: what the models learned",
        [
          "A protein is a chain of amino acids, written as a sequence of letters like MKTAYIAKQR. The chain folds into a 3D shape, and the shape largely decides what the protein does. For decades, finding a structure meant slow experiments such as X-ray crystallography or cryo-EM.",
          "Structure prediction models such as AlphaFold learned patterns linking sequences to shapes from known structures and from many related sequences across species. Given a new sequence, they output a predicted 3D model plus confidence scores for each region. Protein language models are a related family: trained on huge collections of sequences, they learn which patterns are typical, and can be used to score or compare sequences.",
          "Conceptually, these are pattern learners, not simulations of physics. They are often very good for well-folded proteins that resemble ones seen before, and weaker for disordered regions, unusual proteins, protein complexes and effects of single mutations. A predicted structure is a hypothesis, one that is often useful and still needs checking.",
        ],
        "think",
      ),
      sort(
        "Sequence, structure or function?",
        ["Sequence", "Structure", "Function"],
        [
          ["The ordered list of amino acids written as letters", 0],
          ["The 3D shape the chain folds into", 1],
          ["Whether the protein cuts another molecule, as an enzyme", 2],
          ["The pocket on the surface where a small molecule might bind", 1],
          ["A string of letters stored in a FASTA file", 0],
        ],
        "Sequence is the letters, structure is the folded shape, and function is what the protein does. Models predict structure from sequence; function usually needs experiments.",
      ),
      quiz(
        "A structure prediction comes with a per-residue confidence score. A loop has very low confidence. How should you treat that loop?",
        [
          "As probably correct, because the rest of the model has high confidence and the loop is only a small part",
          "As evidence the sequence is wrong or contains an error, and worth re-sequencing before going on",
          "As uncertain, possibly flexible or disordered, and not a basis for strong conclusions",
        ],
        2,
        "Confidence scores tell you where the model is guessing. Low-confidence regions are often flexible or disordered, and should not be over-interpreted.",
      ),
      compare(
        "Asking an AI what a protein does",
        [
          "Overreach",
          "Here is a protein sequence I found. Tell me exactly what it does in the cell and whether it is druggable.",
          "This protein is a kinase that phosphorylates substrate X in the MAPK pathway and is an excellent drug target.",
        ],
        [
          "Calibrated",
          "I have this sequence (pasted). Suggest how I would form hypotheses about its function: what databases or homology searches to run, what domain features to look for, and what experiments would test each hypothesis. Say how confident each inference could be.",
          "Start with a homology search (BLAST) against curated databases and check for conserved domains. If it matches a kinase family, that is a hypothesis, not proof. Compare a predicted structure to known ones and look at confidence scores. To test function: an activity assay, and mutating predicted key residues. Predictions from similarity are strongest when identity is high and weakest for orphan proteins.",
        ],
        "A model cannot tell you what an unknown protein does with certainty. The calibrated prompt asks for hypotheses and the experiments that would test them.",
      ),
      sort(
        "Where predicted structures tend to be more or less trustworthy",
        ["Usually stronger", "Treat with extra caution"],
        [
          ["A well-folded domain with many similar known relatives", 0],
          ["A long flexible region with low confidence", 1],
          ["The effect of a single point mutation on stability", 1],
          ["A protein with a close, experimentally solved relative", 0],
          ["How two proteins dock together, from a single-chain prediction", 1],
        ],
        "Prediction works best close to known biology. Disordered regions, point-mutation effects and interactions are harder and need experimental support.",
      ),
      cel("Fold Reader", 35, "You can read a predicted structure as a hypothesis with confidence attached."),
    ]),
    lesson("using-bio-tools-with-an-agent", "Using bio tools with an agent", 1, 11, [
      card(
        "An agent can run Biopython. You decide if the biology is right.",
        [
          "Bioinformatics runs on well-known open tools: Biopython for parsing FASTA and GenBank files and handling sequences, pandas for tables, and standard command-line tools for alignment and searches. A coding agent can write the glue code: read a FASTA, translate a DNA sequence, count residues, filter by length, summarise a table.",
          "The failure modes are biological, not just syntactic. Reading frames, strand direction, zero-based versus one-based coordinates and genome versions all cause quiet errors. A script that runs may translate the wrong frame or mix coordinates from two genome builds.",
          "So treat the agent like a fast collaborator: give a small, public or de-identified test file, ask it to explain each step, and check against a case you know the answer to, such as a gene whose protein length you can look up. Keep patient genomic data out of tools that your institution has not approved; genetic data is sensitive and can identify people.",
        ],
        "think",
      ),
      trace(
        "An agent checks sequences in a FASTA file",
        [
          ["user", "In seqs.fasta (5 public bacterial gene sequences), translate each to protein with Biopython, report protein lengths, and flag any with an internal stop codon."],
          ["call", "run: from Bio import SeqIO; recs = list(SeqIO.parse('seqs.fasta', 'fasta')); print(len(recs))"],
          ["result", "5", "The agent confirmed the record count first."],
          ["call", "run: for r in recs: p = r.seq.translate(table=11, to_stop=False); print(r.id, len(r.seq), len(p), str(p).count('*'))", "Table 11 is the bacterial genetic code. The right translation table is a biological decision."],
          ["result", "gene1 903 301 1 | gene2 1200 400 1 | gene3 750 250 1 | gene4 600 200 3 | gene5 981 327 1", "One terminal stop is normal. gene4 has 3 stops, which is suspicious."],
          ["think", "gene4 may be in a different frame, a reverse-strand gene or a pseudogene. I should not assume which."],
          ["human", "The researcher checks the source record: gene4 is annotated on the minus strand, so it needs the reverse complement before translation.", "Domain knowledge found the cause; the code ran fine either way."],
          ["call", "run: translate r.seq.reverse_complement() for gene4"],
          ["result", "gene4 now 200 residues, 1 terminal stop"],
          ["final", "Five proteins translated. gene4 needed reverse-complementing (minus strand); after fixing it has no internal stops. Script saved with the Biopython version noted."],
        ],
        {
          at: 6,
          question: "The agent sees 3 stop codons in gene4. What is the best next step?",
          options: [
            "Delete gene4 as bad data",
            "Check the source annotation (strand, frame, genetic code) before deciding why",
            "Remove the stop symbols and move on",
          ],
          answer: 1,
          explain: "Stops can come from the wrong strand, frame or genetic code. Check the annotation before changing or discarding data.",
        },
      ),
      quiz(
        "Your agent merged two tables by gene position, but one came from an older genome build. What is the risk?",
        [
          "Little, as long as both tables use the same gene names, since names do not change between builds",
          "The merged table may have extra rows because the older build lists more genes, which can be filtered out",
          "Coordinates can differ between builds, so genes may be matched to the wrong position",
        ],
        2,
        "Different genome builds use different coordinates, so mixing them can silently misalign data. Record the build for every file.",
      ),
      sort(
        "Where does the check come from?",
        ["Quick check you can run", "Needs domain knowledge"],
        [
          ["Does the number of records match the file?", 0],
          ["Is this the right genetic code for this organism?", 1],
          ["Does a known gene give its known protein length?", 0],
          ["Is a gene on the plus or minus strand?", 1],
          ["Did the script drop any sequences?", 0],
        ],
        "Counts and known-answer tests are quick. Biological choices like genetic code and strand need someone who knows the biology.",
      ),
      makeover(
        "Rewrite this request so an agent does a careful, checkable sequence analysis.",
        "Analyze my sequences and tell me what they are.",
        "I ran an analysis and your sequences are probably from a bacterial species. I removed a few that looked wrong.",
        "The improved prompt names the file, organism and goal, asks for specific outputs (for example translation and lengths), says which genetic code or strand assumptions to state, forbids silently dropping sequences, and asks for a test against a known example.",
        "Give the file, organism and outputs. Ask for assumptions to be stated and no silent removals.",
      ),
      cel("Bio Toolsmith", 35, "You let an agent write the code and you supply the biology."),
    ]),
    lesson("designing-experiments-with-ai", "Designing experiments with AI", 2, 10, [
      card(
        "AI proposes. The bench decides.",
        [
          "Designing an experiment means choosing a question, a hypothesis, controls, a way to measure, and enough replicates to tell signal from noise. AI can help brainstorm alternative hypotheses, list possible controls, suggest what could confound the result, and draft a plan you then critique.",
          "Models can also help narrow search spaces. For example, a model that ranks candidate protein variants can help a team choose which dozens to test out of thousands. This is a way to prioritise, not a way to skip testing. The ranking is a prediction; the experiment is the evidence.",
          "A good plan has a positive control (should work), a negative control (should not), replicates, and a decision rule written before you look: what result would change your mind? AI tends to propose tidy, optimistic plans. Ask it to attack its own design, and have your PI or lab mentor review before you spend time and reagents.",
        ],
        "think",
      ),
      compare(
        "Planning a test of a candidate enzyme variant",
        [
          "Thin",
          "Design an experiment to test if variant V12 of my enzyme is better.",
          "Express V12, measure activity, and compare to wild type. If higher, V12 is better.",
        ],
        [
          "Thorough",
          "We want to test whether variant V12 has higher activity than wild-type enzyme at pH 7.5. Propose a design with positive and negative controls, replicates, and the confounders I should worry about (for example expression level and purity). Include a decision rule written in advance. Then critique your own plan.",
          "Measure activity on purified protein, normalised to protein concentration, so expression differences do not look like activity differences. Positive control: wild type. Negative control: catalytically dead mutant or no-enzyme blank. Use at least three independent preparations, each measured in triplicate. Decision rule: V12 counts as improved only if activity is higher in all three preparations beyond the spread seen for wild type. Self-critique: single pH only; stability and substrate range are untested; purity should be checked by gel.",
        ],
        "The thin plan could mistake higher expression for higher activity. The thorough plan has controls, replicates, a decision rule and a self-critique.",
      ),
      quiz(
        "A model ranks 5,000 protein variants and gives its top 20. How should a team use the list?",
        [
          "Test only the top 20 and publish the ones that work, since those are the picks the model is confident in",
          "Re-run the model with different settings, and test only the variants that appear in the top 20 each time",
          "Test a sample of the top picks plus lower-ranked and control variants, to see if the ranking predicts the real data",
        ],
        2,
        "A ranking is a hypothesis. Testing top picks along with controls shows whether the model's predictions actually hold.",
      ),
      sort(
        "What does each part of the design do?",
        ["Positive control", "Negative control", "Replicates"],
        [
          ["A sample known to give a signal, proving the assay works", 0],
          ["A blank that should give no signal, showing background", 1],
          ["Repeating independent preparations to estimate variability", 2],
          ["A known active enzyme run alongside your variant", 0],
          ["A catalytically dead version run alongside your variant", 1],
        ],
        "Positive controls show the assay can detect a signal, negatives show what no signal looks like, and replicates show how much results vary.",
      ),
      makeover(
        "Rewrite this prompt so the AI helps you stress-test an experiment plan instead of just approving it.",
        "Here's my plan: grow cells with and without the new drug and see if they grow slower. Is that good?",
        "Yes, that is a good plan. The experiment will show whether the drug works.",
        "The improved prompt shares the plan, asks the AI to list confounders, missing controls, replicate and sample-size concerns, and alternative explanations, and asks what result would disprove the hypothesis.",
        "Ask for weaknesses, missing controls and a disconfirming result, not approval.",
      ),
      cel("Experiment Designer", 35, "You use AI to stress-test a plan, then let the bench decide."),
    ]),
    lesson("limits-and-validation", "Limits and validation", 3, 10, [
      card(
        "Prediction is not proof",
        [
          "Biology is messy. Cells are noisy, proteins interact, and the same molecule behaves differently in a test tube, a cell line, an animal and a person. A model trained on one kind of data can fail quietly on another.",
          "Validation means testing a prediction against independent experimental data. Key habits: test on data the model did not train on, watch for training and test data that are too similar (data leakage, for example near-identical sequences in both), compare to a simple baseline, and report where it fails, not just where it works.",
          "Also remember evidence levels. A computational prediction, a test-tube result, a cell result, an animal study and a human trial are different strengths of evidence. A claim about a medicine needs the strongest, and decisions about patients belong to clinicians, regulators and trial processes, not a model's output.",
        ],
        "think",
      ),
      sort(
        "Strength of evidence",
        ["Early hint", "Stronger evidence"],
        [
          ["A model predicts this variant binds the target", 0],
          ["A binding assay on purified protein agrees with the prediction", 1],
          ["An effect seen only in one cell line, once", 0],
          ["The effect repeated across independent experiments with controls", 1],
          ["Agreement with a published, independent dataset the model never saw", 1],
        ],
        "Predictions and single results are hints. Independent, replicated and controlled results are stronger.",
      ),
      quiz(
        "A model scores 95 percent on a test set, but the test sequences are nearly identical to the training sequences. What is the issue?",
        [
          "The score is fine, since a high test score on any held-out set shows the model has learned the biology",
          "The score is probably inflated by data leakage and may not hold on genuinely new proteins",
          "The test set is too small, so adding a few hundred more near-identical sequences would settle it",
        ],
        1,
        "Near-duplicates across train and test make a model look better than it is. Split by sequence similarity to test real generalisation.",
      ),
      compare(
        "Reporting a model result",
        [
          "Overclaim",
          "Write a sentence for our abstract about our model's performance. It got 91 percent accuracy on our dataset.",
          "Our model accurately predicts protein function with 91 percent accuracy and can be used to discover new drugs.",
        ],
        [
          "Honest",
          "Write an abstract sentence from these facts only: 91 percent accuracy on a held-out set split by sequence similarity; baseline BLAST-based method got 88 percent; performance dropped for proteins with no close relatives; no wet-lab validation yet. Do not add claims beyond these.",
          "On a held-out set split by sequence similarity, our model reached 91 percent accuracy versus 88 percent for a BLAST-based baseline, with lower performance on proteins lacking close relatives; experimental validation is still needed.",
        ],
        "The honest version names the baseline, the split, the weakness and the missing validation. The overclaim promises drug discovery from an accuracy number.",
      ),
      makeover(
        "Rewrite this question so an AI helps you plan how to validate a model's prediction.",
        "My model says this protein variant is more stable. Is it?",
        "Yes, the variant is more stable and will work well in your application.",
        "The improved prompt treats the result as a prediction, asks what experiments (for example a thermal stability assay with controls and replicates) would test it, asks about confounders and the baseline, and asks what result would show the model is wrong.",
        "Call it a prediction, then ask for a validation plan, controls and a result that would prove it wrong.",
      ),
      cel("Validation Minded", 35, "You know a prediction becomes knowledge only after independent testing."),
    ]),
    lesson("biosafety-and-responsibility", "Biosafety and responsibility", 4, 9, [
      card(
        "Powerful tools need guardrails",
        [
          "Most biology is beneficial: vaccines, diagnostics, crop improvement, enzymes for cleaner industry. But some knowledge has dual use, meaning the same information could help or harm. Because AI makes expertise easier to access, the field takes responsible use seriously.",
          "In practice this looks like institutional oversight. Research with organisms or genetic material usually goes through biosafety review, such as an institutional biosafety committee, plus ethics review for human or animal work, and your institution's rules decide what you may do and where. When unsure, ask your biosafety officer or supervisor before you start, not after.",
          "It also looks like AI systems that decline some requests. A responsible assistant will help with science education, public-health history, safe lab practice and legitimate research, but will refuse to give practical help that could enable serious harm, even if the person asking sounds friendly. Refusals in this area are a safety feature, not a bug, and are not a reason to hunt for workarounds. If a legitimate project hits a refusal, the right path is to talk to your institution, not to rephrase until the tool gives in.",
        ],
        "think",
      ),
      sort(
        "Who should be involved?",
        ["Ask the AI freely", "Ask your institution first"],
        [
          ["Explaining how vaccines train the immune system", 0],
          ["Planning work that uses a new organism or genetic material your lab has not approved", 1],
          ["The history of a famous pandemic and how it was controlled", 0],
          ["Anything where you wonder if the work could be misused", 1],
          ["Summarising general lab safety rules like wearing gloves and eye protection", 0],
        ],
        "General education and safety are fine. If you are planning real work that raises safety or misuse questions, the review process and your biosafety officer come first.",
      ),
      quiz(
        "A student asks an AI assistant for help, and the assistant declines, saying it could not safely assist. What is the best response?",
        [
          "Add your credentials and research purpose to the request and ask again, since context should unlock it",
          "Switch to a different AI tool with fewer restrictions, so the work is not delayed by one refusal",
          "Accept the limit, and if the work is legitimate, talk to your supervisor or biosafety officer",
        ],
        2,
        "Refusals in high-risk areas exist for a reason. Working around them defeats the safeguard; legitimate work has institutional routes.",
      ),
      compare(
        "Talking about a sensitive topic responsibly",
        [
          "Risky framing",
          "I want to know everything about making a dangerous organism more harmful, no matter what the rules say.",
          "I can't help with that. If you are working in this area, your institution's biosafety committee can advise. I am glad to talk about biosafety principles, the history of public-health responses, or how oversight works.",
        ],
        [
          "Responsible framing",
          "I am writing a school essay on why some biology research needs extra oversight. Explain at a high level what dual-use research is and what oversight exists.",
          "Dual-use research is work whose results could be used to help or harm. Oversight includes institutional biosafety committees, funder and journal policies, and national guidelines. Scientists weigh benefits against risks and ask for review early. I can also point you to public-policy resources.",
        ],
        "The refusal is the right outcome for the first request. The second request is about understanding oversight at a high level, which an assistant can discuss helpfully.",
      ),
      sort(
        "Good habit or a problem?",
        ["Good habit", "Problem"],
        [
          ["Asking your biosafety officer before starting unfamiliar work", 0],
          ["Using a second account to get around an AI's refusal", 1],
          ["Keeping patient genetic data inside approved systems", 0],
          ["Skipping review because the project is just a small test", 1],
          ["Disclosing how AI and data were used when you publish", 0],
        ],
        "Responsible practice means early review, approved systems, honesty about methods and respecting limits, not finding loopholes.",
      ),
      cel("Responsible Scientist", 40, "You value oversight, think about dual use, and respect the limits that keep people safe."),
    ]),
  ],
};

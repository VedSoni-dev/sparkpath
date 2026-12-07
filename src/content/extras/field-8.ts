import type { LessonExtra } from "@/lib/types";

export const EXTRAS_FIELD_8: Record<string, LessonExtra> = {
  "ai-in-journalism-and-media/research-and-interviews": {
    hook: "You have two hours before a big interview and a topic you barely know. How do you get smart fast without trusting a chatbot as a source?",
    goals: [
      "Use AI to build background before reporting a story",
      "Prepare interview questions tied to real documents",
      "Check transcripts and quotes against the original recording",
    ],
    examples: [
      {
        type: "example",
        title: "Learning a beat in an afternoon",
        context: "Local news desk",
        setup: "Dana is a new reporter assigned to cover the county's property-tax appeals, a topic she has never covered.",
        steps: [
          "She asks AI: \"Explain how property-tax appeals work in plain language, list the key terms, and tell me who decides at each step.\"",
          "The answer gives her words like assessed value, board of review and exemption. She treats them as search terms, not facts.",
          "She calls the county assessor's office and confirms the real process and deadlines, then reads the official appeals page herself.",
          "In her story she cites the assessor and the county page. The AI appears nowhere.",
        ],
        takeaway: "AI gets you oriented quickly. Your sources are the people and documents you then confirm.",
      },
      {
        type: "example",
        title: "Questions from a budget memo",
        context: "Before a city hall interview",
        setup: "Imran has a 12-page transit budget memo and a 20-minute interview with the transit director tomorrow.",
        steps: [
          "He pastes the memo and asks: \"List 6 hard questions, each tied to a specific number or statement in the memo, and note which assumptions I must verify.\"",
          "One question asks why fare revenue is projected to rise 15% while ridership is flat. It cites page 4.",
          "Imran checks page 4 himself and confirms the memo says that. He adds a follow-up he thought of on his own.",
          "In the interview, the director cannot easily dodge a question that points to her own memo.",
        ],
        takeaway: "Give AI your real documents and ask it to tie each question to a page. Then check the page.",
      },
      {
        type: "example",
        title: "The flipped quote",
        context: "When it goes wrong",
        setup: "Sofia used an AI transcription tool on a council member's phone interview and is about to quote him.",
        steps: [
          "The transcript says: \"I did support the contract.\" That is a strong line for her story.",
          "Something nags her, so she plays the audio at that timestamp.",
          "The recording says: \"I did not support the contract.\" The tool dropped a short word.",
          "She fixes the quote, and adds a rule for herself: any quote that carries the story gets checked against audio.",
        ],
        takeaway: "Transcription tools slip on short words, names and numbers. A flipped negative can change the whole story.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You asked AI for background on a state law and it listed three court cases. What is the right next step?",
        options: [
          "Cite them, since the AI named real-sounding courts and years",
          "Look each one up in a court database or ask a legal expert; treat them as leads",
          "Ask the AI to give the full citation for each case, then cite those",
          "Drop the cases and keep only the law summary, since AI cannot be trusted on legal topics",
        ],
        answer: 1,
        explain: "AI can invent case names, and a fuller citation from the same tool can be invented too. Confirm in a primary source before you rely on any of them.",
      },
    ],
    recap: [
      "AI is a research assistant for background and prep, never a source you cite.",
      "Give it your real documents and notes so questions tie to facts.",
      "Protect sources: never paste identifying details into a public tool.",
      "Check key quotes and numbers against the original recording or document.",
    ],
    vocab: [
      { term: "Primary source", def: "The original record or person: a document, dataset, recording or firsthand witness." },
      { term: "Background", def: "General knowledge that helps you understand a topic before you report it." },
      { term: "Attribution", def: "Telling readers exactly where a fact or quote came from." },
    ],
    tryIt: "Pick a local topic you do not know well. Ask an AI for a plain-language explainer and 5 questions, then find one real document or person that confirms or corrects it.",
  },

  "ai-in-journalism-and-media/verifying-what-you-find": {
    hook: "An AI hands you a perfect statistic with a link. The link is dead. What now?",
    goals: [
      "Trace a claim back to a primary source",
      "Use AI to list what needs checking without letting it judge truth",
      "Spot signs that a citation may be invented",
    ],
    examples: [
      {
        type: "example",
        title: "Tracking a statistic to its source",
        context: "Student newspaper",
        setup: "Leila is writing about campus housing and an AI summary says \"rents rose 22% in five years.\"",
        steps: [
          "She asks herself: who first said this and how do they know? The AI gave no source.",
          "She searches for the number and finds it in a city housing report, but the report says 22% for one zip code, not the whole city.",
          "She rewrites the sentence to match the report exactly and cites the report.",
          "She tells her editor where the number really came from.",
        ],
        takeaway: "A claim can be half-right. The original source shows the exact scope.",
      },
      {
        type: "example",
        title: "A fact-check checklist",
        context: "Magazine fact-check desk",
        setup: "Tomas has a 1,200-word feature to fact-check before it goes to print this evening.",
        steps: [
          "He pastes the draft and asks: \"List every checkable claim (numbers, dates, names, quotes, causal claims) in a table with the type of source that would confirm each. Do not say whether any claim is true.\"",
          "He gets 41 rows. That would have taken him an hour to build by hand.",
          "He works down the list, opening the original for each and marking it confirmed.",
          "Four items fail, including a date that was off by a year. He fixes them before print.",
        ],
        takeaway: "AI is good at finding what needs checking. You do the checking.",
      },
      {
        type: "example",
        title: "Two chatbots agree, and both are wrong",
        context: "When it goes wrong",
        setup: "Grace asks two different chatbots who won a regional award in 2018, and both give the same name.",
        steps: [
          "She feels relieved: two tools agree.",
          "But both models learned from similar text, and they can make the same mistake.",
          "She looks up the award organisation's own winners page and finds a different name.",
          "She uses the official page. Agreement between tools never replaces the original record.",
        ],
        takeaway: "Two tools agreeing is not verification. Only the primary record is.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Verified or still a tip?",
        bins: ["Verified", "Still a tip"],
        items: [
          { text: "A figure you read in the agency's own published report", bin: 0 },
          { text: "A quote an AI says a mayor gave last year", bin: 1 },
          { text: "A court date you confirmed with the clerk's office", bin: 0 },
          { text: "A study the AI named that you cannot find", bin: 1 },
        ],
        explain: "Only things you have seen in the original or confirmed with the person responsible count as verified.",
      },
    ],
    recap: [
      "AI text can be fluent and false, so nothing goes into a story until a human traces it.",
      "Ask: who first said this, how do they know, can I see it myself?",
      "Use AI to extract claims to check, not to judge them.",
      "Dead links and unfindable studies are red flags for invented citations.",
    ],
    vocab: [
      { term: "Verification", def: "Confirming a claim against an original source before publishing it." },
      { term: "Hallucination", def: "When an AI states something false or made up in a confident tone." },
      { term: "Provenance", def: "The history of where a piece of information or file came from." },
    ],
    tryIt: "Take a short article you like. Ask an AI to list every checkable claim, then verify three of them in primary sources.",
  },

  "ai-in-journalism-and-media/drafting-and-editing": {
    hook: "A model can turn your notes into a paragraph in seconds. How do you stop it from adding things you never reported?",
    goals: [
      "Limit an AI draft to your verified notes",
      "Use AI for headlines, summaries and tightening, with human review",
      "Catch invented attributions and framing slips",
    ],
    examples: [
      {
        type: "example",
        title: "Headline options",
        context: "Regional newsroom",
        setup: "Priya finished a story about a school bus route cut and needs a headline by 5 p.m.",
        steps: [
          "She pastes her finished story and asks for 8 headline options under 70 characters, factual and without clickbait.",
          "She picks the two most accurate and rewrites one in her own style.",
          "She checks that the headline matches the story: it says 'cut', not 'eliminated', because only two routes were cut.",
          "Her editor approves it.",
        ],
        takeaway: "AI is a good brainstorming partner for options. A person checks the headline against the story.",
      },
      {
        type: "example",
        title: "Plain language from agency jargon",
        context: "Newsletter",
        setup: "Kwame has a dense health department notice and wants a three-sentence summary for readers.",
        steps: [
          "He pastes the notice and asks for a 3-sentence summary at a middle-school reading level, using only the notice.",
          "The summary reads well but says the rule 'takes effect immediately.' The notice says March 1.",
          "He fixes the date and re-reads each sentence against the notice.",
          "He publishes the corrected summary with a link to the full notice.",
        ],
        takeaway: "Even a good summary can slip on a detail. Read every line against the source.",
      },
      {
        type: "example",
        title: "The invented critic",
        context: "When it goes wrong",
        setup: "Marcus asked AI to polish a story on a new parking fee. The result includes: \"Local merchants say the fee will drive away customers.\"",
        steps: [
          "He realises he interviewed no merchants and wrote nothing like that.",
          "The model invented a plausible reaction to make the story feel complete.",
          "He either has to report it, by calling real merchants and quoting them, or cut it.",
          "He calls two shops, gets real quotes, and now the sentence is true and attributed.",
        ],
        takeaway: "Watch for 'critics say' and 'residents worry' lines you did not report. Report them or remove them.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt is safest for tightening your own paragraph?",
        options: [
          "\"Tighten this paragraph so it reads smoothly, keeps the original meaning and sounds like me.\"",
          "\"Cut it to 60 words and make the opening punchier so readers keep going.\"",
          "\"Shorten to 60 words, keep every fact, number and quote as written, and list your changes.\"",
          "\"Shorten to 60 words and fix any facts that look out of date.\"",
        ],
        answer: 2,
        explain: "State what must not change and ask for a change list. 'Reads smoothly', 'punchier' and 'fix facts' all invite the model to alter or invent.",
      },
    ],
    recap: [
      "Use AI around the story: options, summaries, tightening, jargon to plain language.",
      "Feed it verified notes and tell it to use only those.",
      "Review every line against your notes, since models invent quotes and reactions.",
      "Judgments about fairness and harm are editorial decisions that stay human.",
    ],
    vocab: [
      { term: "Attribution", def: "Naming who said a thing, so readers can judge it." },
      { term: "Style guide", def: "A newsroom's rules for wording, formatting and tone." },
      { term: "Editorial judgment", def: "Deciding what to publish and how, using ethics and news sense." },
    ],
    tryIt: "Write three sentences of verified notes about something you know well. Ask AI to write a 50-word brief using only those notes, then check that nothing was added.",
  },

  "ai-in-journalism-and-media/spotting-synthetic-media": {
    hook: "A video of a storm hitting your city is spreading fast. It looks real. Does that matter?",
    goals: [
      "Explain why how something looks is weak evidence of authenticity",
      "Use provenance steps to check a photo, video or audio clip",
      "Treat AI detectors as a weak hint, not a verdict",
    ],
    examples: [
      {
        type: "example",
        title: "A viral flood photo",
        context: "Breaking news",
        setup: "Chen sees a dramatic flood photo labelled with his town's name on social media.",
        steps: [
          "He runs a reverse image search and finds the same picture posted two years ago, captioned as another country.",
          "He contacts the account that posted it and gets no answer, so he cannot confirm an original.",
          "He checks landmarks and finds street signs in a language not used in his town.",
          "He does not publish it, and he posts a short note to readers that the image is old and from elsewhere.",
        ],
        takeaway: "Trace the earliest appearance and cross-check details. The first caption is just a claim.",
      },
      {
        type: "example",
        title: "A suspicious voicemail",
        context: "Election week",
        setup: "A newsroom receives audio of a candidate seeming to admit wrongdoing, the night before voting.",
        steps: [
          "The voice sounds right, but voice cloning can copy a voice from a few seconds of speech.",
          "The reporter asks who sent it and how they got it, and contacts the campaign for a response.",
          "The desk asks an audio forensics expert to examine it, and looks for any independent evidence of the claim.",
          "Until it is confirmed, they publish nothing, and they prepare a story on the attempted fake instead.",
        ],
        takeaway: "When timing helps someone, slow down. Sounding right proves nothing.",
      },
      {
        type: "example",
        title: "A detector says 'fake'",
        context: "When it goes wrong",
        setup: "A student reporter feeds a real protest photo to an AI detector, which says 90% likely AI.",
        steps: [
          "She nearly drops the photo from her story.",
          "She remembers detectors can be wrong, so she asks the photographer for the original file and a second photo from the same moment.",
          "The photographer sends the raw file with camera data, and two other people photographed the same scene.",
          "She publishes the photo with the photographer credited.",
        ],
        takeaway: "A detector score is a hint. Original files and independent angles settle it.",
      },
    ],
    practice: [
      {
        "type": "chat",
        "goal": "A video is spreading that appears to show a local mayor admitting to taking bribes. Ask the AI to help you plan how to check it before anyone reports it.",
        "check": "The learner asks for a verification plan (finding the earliest source, reverse image or video search, checking context such as date and place, looking for the original longer clip, seeking corroboration or comment from the person), and does not ask the AI to declare real or fake just from how it looks. It may ask what would raise or lower confidence.",
        "placeholder": "A clip is going around of our mayor saying she took money from a developer. I need to verify it before we cover it. What should I check first...",
        "hint": "Ask for steps you can carry out and sources you can reach, not a verdict from the AI."
      },
      {
        type: "quiz",
        question: "An image has no visible glitches and no one knows where it came from. What does that tell you?",
        options: [
          "It is probably real",
          "Nothing yet; you still need to trace its origin",
          "It is certainly AI-made",
          "It is safe to publish with a caption saying 'appears real'",
        ],
        answer: 1,
        explain: "Absence of glitches proves little. Provenance and corroboration decide.",
      },
      {
        type: "sort",
        title: "Strong step or weak step?",
        bins: ["Strong", "Weak"],
        items: [
          { text: "Ask the first poster for the original file", bin: 0 },
          { text: "Decide it is fake because the hand looks strange", bin: 1 },
          { text: "Compare the scene to street-level imagery of the location", bin: 0 },
          { text: "Trust it because it has thousands of shares", bin: 1 },
        ],
        explain: "Shares and visual hunches are weak. Origin and independent confirmation are strong.",
      },
    ],
    recap: [
      "A photo, clip or voice is a claim to be checked, not proof.",
      "Trace the earliest posting and the original source.",
      "Cross-check place, time and details with independent evidence.",
      "AI detectors are unreliable; use them as a weak hint only.",
    ],
    vocab: [
      { term: "Synthetic media", def: "Images, audio or video made or altered by AI." },
      { term: "Reverse image search", def: "A search that takes a picture and finds where else it has appeared." },
      { term: "Geolocation", def: "Working out where a photo or video was taken from visible details." },
    ],
    tryIt: "Pick a viral image from a news story and run a reverse image search. Write down the earliest date you can find.",
  },

  "ai-in-journalism-and-media/disclosure-and-trust": {
    hook: "If a reader discovered AI helped write a story, would they feel informed or tricked? What decides that?",
    goals: [
      "Write a specific, plain disclosure line",
      "Name material that must not go into a public AI tool",
      "Describe how to handle an AI-related error openly",
    ],
    examples: [
      {
        type: "example",
        title: "A clear disclosure line",
        context: "Daily newsroom",
        setup: "A business desk uses AI to turn earnings tables into short summaries for a newsletter, and editors review each one.",
        steps: [
          "Vague wording like 'AI may have been used' leaves readers wondering what that means.",
          "The desk writes: \"Summaries of earnings tables were generated with AI and reviewed by an editor.\"",
          "That line says what the tool did and that a person checked.",
          "The policy also says who to contact with questions.",
        ],
        takeaway: "Good disclosure is specific: what AI did and who is accountable.",
      },
      {
        type: "example",
        title: "A leaked document",
        context: "Investigative team",
        setup: "Aisha has a leaked contract that names a whistleblower, and she wants help summarising it.",
        steps: [
          "She considers pasting it into a public chatbot and stops.",
          "The text could be stored or reviewed under that tool's terms, which would risk exposing the source.",
          "She checks her newsroom's policy, which allows only an approved, private tool for sensitive files.",
          "She reads the document herself, and uses the approved tool only on a version with identifying details removed.",
        ],
        takeaway: "Source protection comes first. Use only approved tools for confidential material.",
      },
      {
        type: "example",
        title: "An AI mistake goes live",
        context: "When it goes wrong",
        setup: "A published story said a court 'dismissed' a case. An AI summary had misread the ruling, which sent it back to a lower court.",
        steps: [
          "A reader emails the correction. The editor checks the ruling and confirms the error.",
          "The desk fixes the sentence and adds a visible note saying what changed.",
          "They tell the reporter, without blame, to check AI summaries of rulings against the full text.",
          "They add this check to the newsroom's AI policy.",
        ],
        takeaway: "Correct errors openly and improve the process so the same mistake is caught earlier.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which choice best protects reader trust?",
        options: [
          "Not mentioning AI use at all, since editors reviewed everything before it went out",
          "Putting a general 'AI may be used in our work' notice in the site footer",
          "Following the newsroom's written policy and disclosing when AI materially shaped the content",
          "Labelling every story with the AI tool's name, even when it only fixed spelling",
        ],
        answer: 2,
        explain: "Specific disclosure tied to a policy builds trust. Silence, blanket footers and over-labelling all blur what readers need to know.",
      },
    ],
    recap: [
      "Trust is the newsroom's product, and AI policy exists to protect it.",
      "Disclose what AI did and who reviewed it, in plain language.",
      "Keep confidential material out of public tools.",
      "A human byline means a human is accountable for every word.",
    ],
    vocab: [
      { term: "Disclosure", def: "Telling readers when and how AI helped produce content." },
      { term: "Correction", def: "A public fix that says what was wrong and what is right." },
      { term: "Accountability", def: "Having a named person responsible for the work and its mistakes." },
    ],
    tryIt: "Read a news organisation's published AI policy, or write a three-line one for a school newspaper: what is allowed, what is banned, what must be disclosed.",
  },

  "ai-in-hr-and-recruiting/job-posts-that-attract-the-right-people": {
    hook: "A job post gets 400 applicants and none fit. What did it say, or fail to say?",
    goals: [
      "Give AI the real facts it needs to draft a useful post",
      "Spot inflated requirements and exclusionary wording",
      "Separate true must-haves from nice-to-haves",
    ],
    examples: [
      {
        type: "example",
        title: "Drafting from real facts",
        context: "A small retail shop",
        setup: "Rosa runs a 12-person plant shop and needs a part-time sales associate for weekends.",
        steps: [
          "She writes down the real details: Saturday and Sunday 9-5, $17/hour plus tips, watering and customer help, no experience needed.",
          "She asks AI to draft a post under 200 words using those facts in plain language, and to flag anything missing.",
          "The draft is friendly and short. It flags that she did not say whether lifting 30-pound pots is required.",
          "She adds the lifting detail and the post goes up.",
        ],
        takeaway: "Real facts in, plain language out. Ask the AI what is missing.",
      },
      {
        type: "example",
        title: "Trimming inflated requirements",
        context: "Tech startup HR",
        setup: "Ben at a startup gets an AI draft for a junior support role that asks for 5 years experience and a degree.",
        steps: [
          "He asks the hiring manager what the person must be able to do on day one.",
          "The answer: write clearly and learn the product. The last three hires had no degree.",
          "He edits the post to list clear writing and patience as must-haves, and degree and experience as 'nice to have' or removed.",
          "The applicant pool broadens with people who can do the job.",
        ],
        takeaway: "Requirements should match the job, not a generic template. Ask what is truly needed.",
      },
      {
        type: "example",
        title: "Wording that quietly excludes",
        context: "When it goes wrong",
        setup: "An AI draft for a warehouse post says \"young, energetic team players\" and \"native English speakers only.\"",
        steps: [
          "\"Young\" hints at age preference, which is illegal to prefer in many places.",
          "\"Native speaker\" can screen out qualified people. The real need may be reading safety labels in English.",
          "The HR coordinator rewrites: \"Able to read and follow written safety instructions in English.\"",
          "She sends the final post to HR leadership, who confirm it against local rules.",
        ],
        takeaway: "AI can echo biased phrases from its training text. Replace them with the real skill needed and have HR confirm compliance.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Keep or rewrite?",
        bins: ["Keep", "Rewrite"],
        items: [
          { text: "Pay range of $22-26/hour", bin: 0 },
          { text: "Looking for a digital native", bin: 1 },
          { text: "Must be able to work Tuesdays and Thursdays", bin: 0 },
          { text: "Seeking a hungry go-getter who thrives on chaos", bin: 1 },
        ],
        explain: "Concrete, true details help. Coded or vague phrases can discourage or exclude good applicants.",
      },
    ],
    recap: [
      "A good post gives duties, schedule, pay, and what training you provide.",
      "Give the AI real facts; do not let it invent requirements.",
      "Separate must-haves from nice-to-haves.",
      "Remove biased or inflated wording, and have HR check local rules.",
    ],
    vocab: [
      { term: "Must-have", def: "A requirement the person truly needs to do the job from the start." },
      { term: "Gendered or coded language", def: "Words that quietly appeal to or discourage certain groups." },
      { term: "Job description", def: "A written summary of a role's duties and requirements." },
    ],
    tryIt: "Pick a job at a place you know, like a cafe. Write 5 true facts about it and ask AI to draft a 150-word post, then check for inflated or coded wording.",
  },

  "ai-in-hr-and-recruiting/screening-without-bias": {
    hook: "A tool can sort 500 resumes in a minute. Can anyone explain why it picked who it did?",
    goals: [
      "Choose job-related criteria before screening",
      "Use AI to organise evidence without ranking or rejecting people",
      "Explain why human review and local rules matter",
    ],
    examples: [
      {
        type: "example",
        title: "Criteria first",
        context: "Hospital recruiting team",
        setup: "Nadia must screen 120 applications for a medical billing specialist.",
        steps: [
          "Before any tool, she and the manager write three criteria: billing certification, 2+ years in claims, and experience with an electronic health record system.",
          "She uses AI to extract, for each resume, a short quote that shows each criterion or the words 'not shown'.",
          "She reviews the table herself, including resumes marked 'not shown', since resumes can be phrased differently.",
          "She invites candidates who show the criteria, and keeps the table as a record.",
        ],
        takeaway: "Write the criteria first. Use AI to organise evidence and let people decide.",
      },
      {
        type: "example",
        title: "Cutting a risky signal",
        context: "Retail chain HR",
        setup: "A manager asks to have AI penalise resumes with employment gaps longer than a year.",
        steps: [
          "The HR partner asks: is a gap related to doing the job?",
          "Gaps can come from caregiving, illness, study or relocation, and screening on them can unfairly affect some groups.",
          "They drop the gap rule and screen on skills and required licences.",
          "They let candidates explain their experience in interview.",
        ],
        takeaway: "Ask whether each signal predicts job performance. Gaps usually do not and can create unfair outcomes.",
      },
      {
        type: "example",
        title: "The opaque auto-reject",
        context: "When it goes wrong",
        setup: "A vendor's tool auto-rejects 70% of applicants and cannot say why. Ravi in HR notices the rejected group skews older.",
        steps: [
          "Ravi pauses auto-rejection so every rejected candidate gets human review.",
          "He asks the vendor for its validation data and bias testing, and asks his company's counsel which local rules apply.",
          "He compares outcomes by group to look for large differences, with legal guidance.",
          "The company holds the tool until it can show it is job-related and fairly tested.",
        ],
        takeaway: "If no one can explain a screening outcome, it is a legal and fairness risk. Keep humans in the loop.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt is the safest way to use AI on resumes?",
        options: [
          "\"Score each resume 1 to 10 against our job description and list the top 10.\"",
          "\"Drop any resume with gaps or short stints, and summarize the rest in two lines each.\"",
          "\"Find the resumes most similar to the people we hired and kept for three years or more.\"",
          "\"For each resume, quote evidence for our three written criteria or say 'not shown'. Do not rank.\"",
        ],
        answer: 3,
        explain: "Evidence against written criteria is auditable. Scores, 'gap' rules and 'like our past hires' reproduce past bias.",
      },
    ],
    recap: [
      "Write job-related criteria first, in plain words.",
      "Use AI to extract evidence, not to rank or reject people.",
      "A trained human reviews anyone who might be rejected.",
      "Check local rules on automated hiring tools with HR and legal.",
    ],
    vocab: [
      { term: "Bias", def: "A pattern that treats some groups unfairly, often learned from past data." },
      { term: "Protected characteristic", def: "A trait, such as age or disability, that law says must not be used to discriminate." },
      { term: "Proxy", def: "A detail that stands in for a protected trait, like a graduation year standing in for age." },
    ],
    tryIt: "Pick any job posting. Write 3 job-related criteria, then list 3 signals on a resume that would NOT be job-related.",
  },

  "ai-in-hr-and-recruiting/interview-kits": {
    hook: "Two candidates, two interviewers, two different sets of questions. How can you compare them fairly?",
    goals: [
      "Build a structured interview kit with a scoring rubric",
      "Write behavioural and situational questions for a role",
      "Remove questions that stray into protected topics",
    ],
    examples: [
      {
        type: "example",
        title: "A kit for a customer role",
        context: "Local bank branch",
        setup: "Alicia hires tellers and wants every candidate asked the same core questions.",
        steps: [
          "She lists the competencies: accuracy, customer service and handling pressure.",
          "She asks AI for one behavioural and one situational question for each, plus a 1-5 rubric with anchors.",
          "One question reads: \"Tell me about a time you caught an error before it reached a customer.\" The rubric says what a strong answer includes.",
          "She edits the wording to fit her branch and prints the kit for all interviewers.",
        ],
        takeaway: "Competencies, matching questions and a rubric turn interviews into comparable evidence.",
      },
      {
        type: "example",
        title: "Scoring before talking",
        context: "Tech company panel",
        setup: "A three-person panel just interviewed a candidate for a product designer role.",
        steps: [
          "Before the debrief, each person scores each competency on the 1-5 rubric and writes one evidence note.",
          "They share scores. Two people gave 4 on collaboration and one gave 2, so they compare the evidence.",
          "The 2 came from a missed follow-up question, and the group decides to ask the candidate a probe by email.",
          "The decision rests on notes, not on who talked loudest.",
        ],
        takeaway: "Score independently first. It reduces first-impression bias and loud voices.",
      },
      {
        type: "example",
        title: "The friendly question that crosses a line",
        context: "When it goes wrong",
        setup: "An AI-suggested ice-breaker for a retail interview asks, \"Do you have kids who will need you home in the evenings?\"",
        steps: [
          "Marcus in HR spots the question and sees it asks about family status.",
          "Family plans can feed discrimination in many places and have nothing to do with whether someone can do the job.",
          "He replaces it with: \"This role includes evening shifts until 9 p.m. Can you meet that schedule?\"",
          "He adds a line to the kit: \"Ask about the work, not the person's personal life.\"",
        ],
        takeaway: "Review AI-written questions for protected topics. Ask whether they can meet job requirements instead.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Ask or avoid?",
        bins: ["Ask", "Avoid"],
        items: [
          { text: "Describe how you prioritised when three tasks were urgent", bin: 0 },
          { text: "Are you married?", bin: 1 },
          { text: "This job involves standing for 6 hours. Can you do that with or without accommodation?", bin: 0 },
          { text: "What religion do you practise?", bin: 1 },
          { text: "How did you handle a disagreement with a coworker?", bin: 0 },
        ],
        explain: "Stay with job requirements and past work. Marriage and religion are personal topics many places prohibit asking about.",
      },
    ],
    recap: [
      "Ask every candidate for a role the same core questions.",
      "A rubric with anchors defines what strong, mixed and weak answers look like.",
      "Score separately before group discussion.",
      "Review AI questions for protected topics, and have HR sign off.",
    ],
    vocab: [
      { term: "Structured interview", def: "An interview with the same planned questions and scoring for each candidate." },
      { term: "Behavioural question", def: "A question asking about a real past situation, such as 'Tell me about a time...'" },
      { term: "Rubric", def: "A scoring guide describing what each score level looks like." },
    ],
    tryIt: "Choose a job you know. Write one behavioural question and a 3-level rubric (weak, solid, strong) for it.",
  },

  "ai-in-hr-and-recruiting/onboarding-and-policies": {
    hook: "A new hire spends the first week searching for passwords and policies. What could have been ready on day one?",
    goals: [
      "Draft an onboarding plan and welcome materials with AI",
      "Keep policy text accurate by grounding AI in approved documents",
      "Decide which questions an HR assistant should hand to a person",
    ],
    examples: [
      {
        type: "example",
        title: "A 30-60-90 plan",
        context: "Accounting firm",
        setup: "Hana is hiring a junior bookkeeper and wants a clear first three months.",
        steps: [
          "She asks AI for a 30-60-90 day plan for a junior bookkeeper at a 20-person firm, with training, check-ins and goals.",
          "The draft includes learning the accounting software in month one and handling two clients in month two.",
          "She edits it with the senior accountant so the goals match how the firm really works.",
          "The new hire gets the plan on day one, with weekly check-ins on the calendar.",
        ],
        takeaway: "AI makes the first draft quickly. The team that knows the job makes it true.",
      },
      {
        type: "example",
        title: "A plain-language policy guide",
        context: "School district office",
        setup: "Tyrone has a 12-page expense policy that new staff find confusing.",
        steps: [
          "He pastes the approved policy and asks for a one-page guide in plain language, using only that text.",
          "The guide lists what is reimbursable, receipt rules and deadlines.",
          "He compares each line to the original and fixes one deadline the AI rounded off.",
          "HR approves it and links it next to the full policy.",
        ],
        takeaway: "Simplify the real policy, compare line by line, and get approval. The full policy remains the authority.",
      },
      {
        type: "example",
        title: "The chatbot that guessed",
        context: "When it goes wrong",
        setup: "An early HR chatbot told an employee, \"Most companies give 10 sick days, so you likely have 10.\" Her company gives 6.",
        steps: [
          "She planned time off based on the answer and was short on leave.",
          "The bot had no handbook to draw from and answered from general knowledge.",
          "HR reconfigured it to answer only from approved handbook sections, name the section it used, and say 'I don't know, contact HR' otherwise.",
          "They also routed topics like medical leave and complaints to a human.",
        ],
        takeaway: "Ground policy assistants in approved documents and make them admit gaps. Sensitive cases go to people.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "An employee asks the HR assistant about filing a harassment complaint. What should it do?",
        options: [
          "Summarise the general legal process for harassment complaints from public sources",
          "Say whether the behaviour described counts as harassment, so they know if it is worth reporting",
          "Explain the official procedure from approved documents and direct them to a named HR contact",
          "Ask the employee to describe what happened so it can log the case and route it",
        ],
        answer: 2,
        explain: "Sensitive matters go to trained people, with the official procedure and contact. The assistant should not judge, collect details or improvise a process.",
      },
    ],
    recap: [
      "AI is great for plans, checklists, welcome emails and plain-language guides.",
      "Policies have legal weight: use the approved text, compare changes line by line, and get HR or legal sign-off.",
      "Ground any HR assistant in approved documents.",
      "Route sensitive topics to humans.",
    ],
    vocab: [
      { term: "Onboarding", def: "The process of helping a new hire get set up and productive." },
      { term: "30-60-90 plan", def: "A plan of goals for a person's first 30, 60 and 90 days." },
      { term: "Grounding", def: "Making an AI answer from supplied documents instead of general memory." },
    ],
    tryIt: "Pick a policy, like a school's phone rule. Ask AI to rewrite it as a one-page plain-language guide, then compare it line by line with the original.",
  },

  "ai-in-hr-and-recruiting/employee-data-and-fairness": {
    hook: "HR knows salaries, health notes and complaints. What happens if some of that lands in the wrong chatbot?",
    goals: [
      "Decide what employee information may go into an AI tool",
      "Remove identifying details from a prompt while keeping it useful",
      "Describe safeguards for AI that affects pay, promotion or discipline",
    ],
    examples: [
      {
        type: "example",
        title: "Anonymising a prompt",
        context: "Manager writing reviews",
        setup: "Jordan wants help turning rough notes into a fair performance review for an employee.",
        steps: [
          "He sees his notes include the employee's name, salary and a note about a medical appointment.",
          "He removes the name, pay and health detail and replaces the name with 'the employee'.",
          "He asks AI to organise feedback by the company's review criteria and suggest clear wording.",
          "He reads the result, adds specifics from his own knowledge, and shares it only through the approved HR system.",
        ],
        takeaway: "Strip identifiers and sensitive details first. Use only approved tools.",
      },
      {
        type: "example",
        title: "Aggregated survey results",
        context: "Nonprofit HR",
        setup: "Keisha has results from an anonymous staff survey with 80 responses.",
        steps: [
          "The raw comments could identify people in small teams, so she checks the privacy settings and her organisation's policy.",
          "She combines scores by department only where at least 10 people responded, then summarises the themes.",
          "She uses the approved AI tool to group the comments into themes like workload and communication.",
          "She shares themes with leadership and does not share individual comments.",
        ],
        takeaway: "Aggregate and anonymise before analysis, and protect small groups from being identified.",
      },
      {
        type: "example",
        title: "The unexplained score",
        context: "When it goes wrong",
        setup: "A company adds a tool that scores employees as likely to quit, and managers start passing over 'red' people for projects.",
        steps: [
          "Employees were never told the scores exist, and nobody can explain what drives them.",
          "An HR leader notices complaints and asks legal and privacy teams to review the tool.",
          "They stop using scores for any individual decision, tell staff what data is collected, and use only team-level trends.",
          "They add a rule: any tool affecting people needs a human who can explain and a way to appeal.",
        ],
        takeaway: "Tools that affect individuals need transparency, human review and limits. 'The model said so' is not a reason.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to paste into an approved tool?",
        bins: ["Reasonable", "Do not paste"],
        items: [
          { text: "A job description with no employee details", bin: 0 },
          { text: "A named employee's disability accommodation request", bin: 1 },
          { text: "A policy that is already public on your website", bin: 0 },
          { text: "A payroll export with names and bank details", bin: 1 },
        ],
        explain: "Public or generic material is far lower risk. Named personal, medical and financial data stays out.",
      },
      {
        type: "quiz",
        question: "A tool recommends who to lay off. What is the most responsible use?",
        options: [
          "Follow its list, since a model removes personal bias from a painful decision and is consistent",
          "Use it for the final ranking and keep its role out of the paperwork to avoid disputes",
          "Let managers adjust scores where they know the person's work, and keep the changes informal",
          "Use it as one input only, with HR and legal review, clear criteria and a human who can explain each decision",
        ],
        answer: 3,
        explain: "Decisions with serious effects need accountable humans, clear criteria, records and the ability to explain and appeal.",
      },
    ],
    recap: [
      "Employee data is highly sensitive: use only approved tools, with the minimum needed.",
      "Remove names, pay and health details from prompts.",
      "Decisions about pay, promotion and discipline need human review and explanation.",
      "Test tools for unfair patterns, and involve legal and privacy teams.",
    ],
    vocab: [
      { term: "Personal data", def: "Information that identifies or relates to a specific person." },
      { term: "Anonymise", def: "Remove details so a person cannot reasonably be identified." },
      { term: "Human in the loop", def: "A person who reviews and is accountable for a decision a tool supports." },
    ],
    tryIt: "Take a made-up manager note about an employee. Rewrite it so it has no name, pay or health detail but is still useful to ask an AI about.",
  },
};

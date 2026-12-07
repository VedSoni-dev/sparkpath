import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, cel, lesson } from "./_helpers";

export const FIELD_8: Record<string, Lesson[]> = {
  "ai-in-journalism-and-media": [
    lesson("research-and-interviews", "Research and interviews", 0, 10, [
      card(
        "AI as a research assistant, not a source",
        [
          "Reporters use AI to get oriented fast: a plain-language explainer on a school-funding formula, a list of questions a city council budget raises, or a timeline built from documents you paste in. That is background, and background is where AI is strongest.",
          "It is never a source. A chatbot has no phone number, no record you can cite and no accountability. Anything it tells you is a lead to confirm with a named person, a document or data, and you cite that, never the AI.",
          "Interviews are where the work gets human. AI can help you prepare (likely positions of each side, follow-ups for each answer) and help afterward (a transcript, a rough summary). But the questions that matter come from listening, and your quotes must come from the recording, not from a summary.",
        ],
        "think",
      ),
      compare(
        "Prepping for an interview",
        [
          "Vague",
          "Give me questions for the mayor.",
          "1. What are your priorities?\n2. How is the city doing?\n3. What are you proud of?\n4. What challenges do you face?\n\nThese are generic and the mayor has answered every one of them in a hundred speeches.",
        ],
        [
          "Specific",
          "I am a local reporter. Tomorrow I interview the mayor about the proposed 9% water rate increase. Here are my notes: the utility's budget memo (pasted below) shows the reserve fund fell from $14M to $6M in two years, and the council vote is Thursday. Draft 8 questions that are hard to dodge, each tied to a fact in my notes, and mark any question that rests on something I must still verify.",
          "1. The memo shows reserves fell from $14M to $6M in two years. What was the money spent on?\n2. Would the 9% increase restore reserves, or cover current costs? (Verify: the memo's split of capital vs. operating costs.)\n3. Thursday's vote: have you counted the votes?\n...\n\nFlagged for verification: the reserve figures come from one memo; confirm with the utility's audited statements.",
        ],
        "Give AI your real material and your angle, then ask it to tie each question to a fact. Generic prompts give questions every politician has rehearsed.",
      ),
      sort(
        "Fair use or a line crossed?",
        ["Fine as background", "Never do this"],
        [
          ["Ask AI to explain how a zoning variance works before you call the planning office", 0],
          ["Paste an anonymous source's name and details into a public chatbot", 1],
          ["Use an AI-written summary of an interview as your direct quote", 1],
          ["Ask AI to suggest follow-up questions after you read your own notes", 0],
          ["Cite 'according to an AI tool' for a statistic", 1],
          ["Have AI transcribe your recording, then check key quotes against the audio", 0],
        ],
        "AI can orient and prepare you. Source protection and exact quotes are non-negotiable, and an AI is never a citation.",
      ),
      makeover(
        "Rewrite this prompt so AI builds you useful background on a story you are about to report.",
        "Tell me about the school board.",
        "School boards are elected bodies that oversee public schools. They set policy, approve budgets, and hire superintendents. They meet regularly...",
        "The rewrite states the role (reporter), the specific story and place, what background is needed (e.g. how a bond vote works, who decides, key terms), asks for questions to ask and for what to verify, and asks the AI to flag where it is unsure.",
        "Name the story, say what you already know, ask for terms and questions, and ask it to separate facts from things to check.",
      ),
      quiz(
        "Your recorder transcribed an interview with an AI tool. A key quote reads: 'We never approved that payment.' What do you do before publishing?",
        [
          "Read the full transcript around it and check the quote makes sense in context before publishing",
          "Listen to the audio at that moment and confirm the exact words, and context, yourself",
          "Run the audio through a second transcription tool and publish if both transcripts match",
        ],
        1,
        "Transcription tools mishear names, numbers and negatives. A flipped 'never' changes everything, so check key quotes against the recording.",
      ),
      cel("Sharp Researcher", 30, "You use AI to prepare and orient, and your sources stay real people."),
    ]),
    lesson("verifying-what-you-find", "Verifying what you find", 1, 11, [
      card(
        "Models write plausible text, which is not the same as true text",
        [
          "AI models can invent facts, quotes, studies and URLs, and they do it in a confident tone. The rule for a newsroom is simple: nothing from AI goes into a story until a human has traced it to an original source.",
          "Verification means going back to the primary record: the court filing, the dataset, the press release, the person who said it. For each claim ask: who first said this, how do they know, and can I see it myself? If an AI gave you a quote, a figure or a link, you treat it as an unconfirmed tip.",
          "AI can help you check: compare two documents for differences, list every number in a draft so you can verify each one, or search a long file for a name. But the final check is yours, and a second tool agreeing with the first is not verification, since both can be wrong the same way.",
        ],
        "think",
      ),
      sort(
        "Where does this claim stand?",
        ["Verified", "Unconfirmed"],
        [
          ["A budget figure you read yourself in the council's published PDF", 0],
          ["A statistic an AI gave you with no link", 1],
          ["A quote an AI attributed to a state senator", 1],
          ["A date confirmed by the court clerk's docket you opened", 0],
          ["A study title and author the AI cited, which you have not found", 1],
          ["A claim two chatbots agree on", 1],
        ],
        "Agreement between tools is not evidence. Only the original record, or a person who knows firsthand, moves a claim to verified.",
      ),
      chat(
        "Ask the AI to help you check one claim, and see how it handles uncertainty. Try: 'A city's population grew 40% in ten years. How would I verify that and what source would I cite?'",
        "The learner asks the AI how to verify a specific factual claim (population growth or another figure) and the AI should point to primary sources such as census or official statistics rather than asserting the number as fact. Any message that asks for a verification method counts.",
        "Ask how to verify a claim, and where the original data lives...",
        "Ask for the primary source type, not just for the answer. Then think about how you would open that source yourself.",
      ),
      compare(
        "Checking a draft",
        [
          "Asking for a verdict",
          "Is my article accurate?",
          "Your article looks accurate and well written. The facts you presented are consistent and the sources seem credible.",
        ],
        [
          "Asking for a checklist",
          "Here is my 600-word draft. List every checkable claim in it (numbers, dates, names, titles, quotes, causal claims) in a table with a column for what primary source would confirm each one. Do not say whether any claim is true.",
          "| Claim | Type | Primary source to check |\n| 'Unemployment fell to 4.1%' | number | the statistics agency's release for that month |\n| 'Mayor Reyes said the plan 'will pay for itself'' | quote | recording or transcript of the meeting |\n| 'Passed in 2019' | date | the legislature's bill history page |",
        ],
        "AI is good at extracting what needs checking and bad at judging truth. Ask for the checklist, then do the checking.",
      ),
      quiz(
        "An AI gives you a quote from a 2021 report, with a link. The link returns a 404 error. What is the most likely situation?",
        [
          "The report moved, so the quote is probably fine; add 'as quoted by AI' and update the link later",
          "The site is blocking automated access, so the quote is fine and only the link needs fixing later",
          "The link, and possibly the quote, may be invented; find the real report before using anything",
        ],
        2,
        "Models can fabricate plausible-looking citations. A dead link is a warning sign. Locate the real document yourself or drop the claim.",
      ),
      cel("Verification Hawk", 35, "You trace every claim back to something real."),
    ]),
    lesson("drafting-and-editing", "Drafting and editing", 2, 10, [
      card(
        "Where AI helps with the writing, and where it must not",
        [
          "Newsrooms use AI for work around the story: headline options, a plain-English rewrite of agency jargon, a short summary for a newsletter, SEO descriptions, or a tighter version of a long paragraph you wrote. The reporting and the judgment stay with the journalist.",
          "Treat an AI draft the way an editor treats a stranger's copy: every fact is unchecked, the voice is generic, and the framing may lean without you noticing. Models often smooth over nuance and can state a contested claim as settled.",
          "Keep your own reporting in charge. Paste in your verified notes and tell the model to use only those. That cuts down invented details, though you still read every line against your notes before it goes anywhere.",
        ],
        "think",
      ),
      compare(
        "Writing a short news brief",
        [
          "Open-ended",
          "Write a news article about the library's new hours.",
          "Local Library Expands Hours to Better Serve the Community\n\nIn a move praised by residents, the Maple Street Library announced extended hours on Monday. Library director Karen Webb said the change reflects 'a commitment to access for all.'",
        ],
        [
          "Notes-only",
          "Using ONLY the verified notes below, write a 90-word news brief in plain AP-style prose. Do not add quotes, adjectives about reaction, or facts not in the notes. Notes: Maple Street Library opens Sundays 1-5 p.m. starting Jan 12. Funded by a $38,000 county grant approved Nov 4. Hours Mon-Sat unchanged. Source: library notice posted on the door and county minutes.",
          "Maple Street Library will open Sundays from 1 to 5 p.m. starting Jan. 12, the library announced. A $38,000 county grant, approved Nov. 4, pays for the added hours. Monday-through-Saturday hours are unchanged.",
        ],
        "The open prompt invented a director, a quote and 'praise.' Limiting the model to your notes removes the invention.",
      ),
      makeover(
        "Rewrite this prompt so AI tightens your paragraph without changing facts, quotes or meaning.",
        "Make this better: [paragraph]",
        "The city's decision-makers proceeded to implement an overhaul of a number of aspects of the zoning ordinance, which was widely hailed as a victory by supporters...",
        "The rewrite asks to shorten or clarify only, says to keep all facts, numbers, names and quotes unchanged, asks for a list of every change made, and states a style or length target.",
        "Say what to change (length, clarity), what must not change (facts, quotes), and ask for a change list.",
      ),
      sort(
        "Who should do this step?",
        ["Fine to hand to AI", "Journalist must do it"],
        [
          ["Propose five headline options for a story you wrote", 0],
          ["Decide whether to name a suspect who has not been charged", 1],
          ["Draft a 40-word newsletter blurb from the published story", 0],
          ["Choose which of two conflicting accounts to believe", 1],
          ["Check every name spelling against official records", 1],
          ["Turn a dense press release into plain-language bullet points to read first", 0],
        ],
        "AI can generate options and rewrite. Judgments about fairness, harm and truth are editorial decisions that stay with people.",
      ),
      quiz(
        "An AI-written paragraph says 'critics say the plan will hurt small businesses.' You never interviewed any critics. What do you do?",
        [
          "Attribute it to 'business groups' and keep it, since small-business worries are well known",
          "Soften it to 'some critics say' and keep it, since it is a fair summary of the debate",
          "Cut it, or report it: find and quote actual critics who said it",
        ],
        2,
        "'Critics say' with no named critic is a classic invented attribution. Either report it with real people or remove it. 'Some say' hides the same problem.",
      ),
      cel("Clean Copy", 30, "You use AI for options and polish while the reporting stays yours."),
    ]),
    lesson("spotting-synthetic-media", "Spotting synthetic media", 3, 11, [
      card(
        "A photo, a clip or a voice is a claim, not proof",
        [
          "AI can now generate realistic images, video and cloned voices. Newsrooms get fakes during elections, disasters and breaking news, when speed pressure is highest. Visual glitches like odd hands or garbled text can be a clue, but they are getting rarer, so do not rely on them.",
          "Verification works like it always did, only more carefully. Trace the file to its earliest appearance (reverse image search), find the original uploader, check whether the place and time fit (weather, signs, shadows, landmarks), and look for independent confirmation such as other angles, eyewitnesses or officials.",
          "AI detectors exist, but they are unreliable and can be wrong in both directions. Treat their output as a weak hint at most, never as the reason you run or kill a story. Provenance (where it came from) beats pixels (what it looks like).",
        ],
        "think",
      ),
      sort(
        "Useful clue or weak clue?",
        ["Strong verification step", "Weak or risky clue"],
        [
          ["Reverse image search to find the earliest posting", 0],
          ["An AI-image detector says '92% fake', so you drop it", 1],
          ["Contact the account that first posted it and ask for the original file", 0],
          ["Check whether the street signs and weather match that city on that date", 0],
          ["'The hands look odd, so it must be AI'", 1],
          ["Confirm with a second eyewitness or another independent angle", 0],
        ],
        "Detectors and visual glitches are weak. Provenance, geolocation and independent confirmation are the durable methods.",
      ),
      quiz(
        "A voicemail of a candidate 'admitting to bribes' lands in your inbox the night before an election. What is the best first move?",
        [
          "Publish with a clear 'unverified' label, so readers can judge it while you keep reporting",
          "Ask two colleagues who know the candidate's voice well, and publish if both say it is clearly him",
          "Treat it as unverified: trace the source, ask the campaign, and get an audio forensics expert before any publication",
        ],
        2,
        "Voice cloning is convincing. Sounding right proves nothing. Source tracing, a response from the subject and expert analysis come first, especially when the timing helps someone.",
      ),
      compare(
        "Checking a viral disaster photo",
        [
          "Gut check",
          "Does this flood photo look real? [image]",
          "It looks realistic. The water, lighting and buildings seem consistent, so it is probably authentic.",
        ],
        [
          "Provenance check",
          "I need to verify a viral flood photo. I can't tell you where it came from. Give me a checklist: what to search, who to contact, what details in the image to cross-check against known facts (landmarks, signage, weather reports), and what would make me say 'unverified'.",
          "1. Reverse image search on 2-3 engines; note the earliest date.\n2. Find the first poster; ask for the original file with metadata.\n3. Cross-check landmarks, signs and shop names with street-level imagery.\n4. Compare with weather and official flood reports for that date.\n5. Look for other photos from different people.\nIf you cannot reach the first uploader and no independent photo exists, label it 'unverified' and do not publish as fact.",
        ],
        "Never ask a chatbot whether an image 'looks real.' Ask it for a verification process, then do the legwork.",
      ),
      quiz(
        "A newsroom adds a 'real or fake?' AI detector to its workflow. Which use is safest?",
        [
          "Auto-reject anything flagged, since a false rejection costs less than a false publication",
          "Use it as one weak signal alongside source tracing, and never as the final word",
          "Trust a flag but not a pass: flagged items are rejected, and unflagged items are published as is",
        ],
        1,
        "Detectors produce false positives and false negatives. A human-led verification process decides; the tool may only prompt more questions.",
      ),
      cel("Fake Spotter", 35, "You verify where media came from instead of trusting how it looks."),
    ]),
    lesson("disclosure-and-trust", "Disclosure and trust", 4, 10, [
      card(
        "Readers trust you for what you check and what you tell them",
        [
          "Trust is the product. Many newsrooms publish AI policies that cover what staff may use AI for, what is banned (such as publishing unreviewed AI text or AI-generated images presented as photographs), and when readers must be told. Your editor's policy comes first; learn it before you use any tool.",
          "Good disclosure is specific and plain: what the tool did, and that a person reviewed it. 'Summary generated with AI and reviewed by an editor' says more than a vague 'AI was used.' Disclose when AI materially shaped what the reader sees, and never present synthetic images as real events.",
          "Protect confidential material. Do not paste unpublished stories, source names, leaked documents or private data into a public AI tool unless your organisation has approved it and its data terms allow it. And the byline carries accountability: a human is responsible for every published word, whoever or whatever drafted it.",
        ],
        "think",
      ),
      sort(
        "Disclose, ban or just do?",
        ["Disclose to readers", "Not allowed", "No disclosure needed"],
        [
          ["A chart caption summary drafted by AI and edited by a person", 0],
          ["An AI-generated picture presented as a photo of a real protest", 1],
          ["Spell-check and grammar suggestions on your own draft", 2],
          ["Pasting a leaked source document into a public chatbot", 1],
          ["An AI-translated article, reviewed by a bilingual editor", 0],
          ["Using AI to brainstorm interview questions you rewrite yourself", 2],
        ],
        "Disclose when AI materially shaped published content, never pass synthetic images off as real, and protect confidential material. Follow your own newsroom's written policy.",
      ),
      makeover(
        "Rewrite this vague AI disclosure so a reader knows exactly what was done and who is accountable.",
        "This article may have used AI.",
        "A footer reading: 'This article may have used AI.' Readers wonder what that means, and whether to trust the whole piece.",
        "The rewrite says specifically which part AI helped with (e.g. summary, translation, data sorting), states that a named or titled human reviewed or wrote the rest, and is short and in plain language.",
        "Name the task AI did, and say who checked it.",
      ),
      quiz(
        "A freelancer submits a story with an AI-drafted section and does not mention it. The desk's policy requires disclosure. What is the right response?",
        [
          "Run it as is, then remind the freelancer about the policy afterwards so it does not happen again",
          "Rewrite the AI section yourself and publish with no disclosure, since it is now your own writing",
          "Ask the freelancer, verify the facts in that section, and follow the policy, including a disclosure line",
        ],
        2,
        "Transparency with your editor and readers is the point. Verify the content, apply the policy openly and have a clear talk about expectations.",
      ),
      compare(
        "Correcting an AI-related error",
        [
          "Quiet fix",
          "An AI summary of a court ruling in a published story said the case was 'dismissed.' It was actually sent back to a lower court. The desk silently edits the sentence.",
          "No note appears. Readers who saw the first version keep believing the wrong outcome, and the paper looks careless if screenshots surface.",
        ],
        [
          "Open correction",
          "The desk fixes the sentence and adds a correction note: 'An earlier version said the case was dismissed. The ruling sent it back to the lower court.' Staff add a rule: AI summaries of rulings must be checked against the ruling's text.",
          "Readers see the error, the fix and the date. Trust holds, and the process improves so the same mistake is caught earlier next time.",
        ],
        "Own mistakes openly and fix the process. Trust grows from corrections that are visible and specific.",
      ),
      cel("Trusted Byline", 40, "You can say what AI did, and stand behind every word."),
    ]),
  ],

  "ai-in-hr-and-recruiting": [
    lesson("job-posts-that-attract-the-right-people", "Job posts that attract the right people", 0, 10, [
      card(
        "A job post is a promise and a filter",
        [
          "A good job post tells a real person what they will do, what you need on day one versus what they can learn, what it pays, and what the first months look like. AI is a fast drafting partner: give it a role brief and it produces a clean first version.",
          "The danger is the stock answer. Models love inflated requirement lists ('10+ years' for a junior role), buzzwords and masculine-coded phrasing like 'rockstar' or 'ninja', which can quietly discourage some applicants. Over-long must-have lists also discourage people who would do the job well.",
          "Your job is to supply the truth (real duties, real pay range where required or customary, real must-haves) and to review the draft. Check that every requirement is genuinely needed, that the language is plain and inclusive, and that nothing breaks local employment rules. A qualified HR or legal professional decides what is compliant.",
        ],
        "think",
      ),
      compare(
        "Drafting a job post",
        [
          "Generic",
          "Write a job post for a customer support rep.",
          "We are seeking a rockstar Customer Support Ninja with 8+ years of experience to join our dynamic, fast-paced team. Must be a self-starter who thrives under pressure and can wear many hats...",
        ],
        [
          "Grounded",
          "Draft a job post for a Customer Support Representative at a 30-person company selling scheduling software. Facts: remote in US time zones, 25 tickets a day by email and chat, we train on the product in the first 3 weeks, pay $22-26/hour, health benefits after 60 days. Must-haves: clear writing and patience with customers. Nice-to-haves: any support or retail experience. Use plain language, no jargon like 'rockstar', and keep it under 250 words. Flag anything you were unsure about.",
          "Customer Support Representative (Remote, US time zones)\n\nHelp small-business owners get their schedules working. You will answer about 25 email and chat tickets a day and get paid to learn the product: we train you in your first three weeks.\n\nYou'll need: clear writing and patience.\nNice to have: any customer-facing experience.\nPay: $22-26/hour. Health benefits start after 60 days.\n\nNote: I did not state the team size you will report to; add it if relevant.",
        ],
        "Real facts in, plain language out. The generic prompt gets buzzwords and inflated requirements.",
      ),
      sort(
        "Keep, trim or rewrite?",
        ["Keep", "Trim or rewrite"],
        [
          ["Clear salary range and where the work is done", 0],
          ["'Rockstar' or 'ninja' used as a job title", 1],
          ["'Must have 7 years of experience' for an entry-level role", 1],
          ["A short list of 4-5 true must-haves", 0],
          ["'Native English speaker' when you only need strong written English", 1],
          ["A plain description of the first 90 days", 0],
        ],
        "Cut inflated and exclusionary wording. 'Native speaker' can be unlawful in some places; ask for the actual skill needed. Always confirm local rules with HR or counsel.",
      ),
      makeover(
        "Rewrite this prompt so AI drafts a post you could actually publish after review.",
        "Write a job ad for a warehouse worker.",
        "Join our exciting team as a Warehouse Associate! The ideal candidate is a high-energy, detail-oriented team player who can lift heavy items...",
        "The rewrite gives real details (shift, location, duties, lift requirements as a genuine job requirement, pay range, benefits), separates must-haves from nice-to-haves, asks for plain inclusive language and for the AI to flag uncertainty.",
        "Give shifts, location, pay, true physical requirements, and ask for must-have vs nice-to-have.",
      ),
      quiz(
        "AI wrote 'must have a degree' into a post for a role you have filled before with non-degree hires. What do you do?",
        [
          "Keep it, since a degree requirement screens for baseline ability and keeps the pile of applicants manageable",
          "Change it to 'degree preferred', which keeps the signal but lets non-degree candidates apply",
          "Ask whether the degree is truly required; if not, replace it with the skills the job needs",
        ],
        2,
        "Requirements should reflect the job. Unneeded filters shrink and skew your pool. Keep what is truly necessary and describe it as skills.",
      ),
      cel("Clear Posting", 30, "You write posts that say what the job really is."),
    ]),
    lesson("screening-without-bias", "Screening without bias", 1, 11, [
      card(
        "Speed is easy; fairness takes work",
        [
          "AI can summarise resumes, rank candidates or match them to a role. Those uses carry real risk. A model trained on past hiring or on text from the internet can pick up patterns that disadvantage people by gender, race, age, disability or background, and it can do so without announcing it.",
          "Some places regulate automated hiring tools: they may require notice to candidates, bias audits, or a human alternative. Rules differ by country, state and city, so check with your HR or legal team before using any tool to screen or rank people. Do not assume a vendor has done the compliance for you.",
          "A safer pattern: decide the job-related criteria first, in writing. Use AI to help structure information against those criteria, never to make the decision. A trained human reviews every candidate who might be rejected, and you keep records so you can explain each outcome.",
        ],
        "think",
      ),
      sort(
        "Job-related criterion or risky signal?",
        ["Job-related", "Risky or irrelevant"],
        [
          ["Has used SQL to build reports (for a data analyst role)", 0],
          ["Name that suggests ethnicity or gender", 1],
          ["Employment gap of two years", 1],
          ["Holds a required professional license", 0],
          ["Graduation year used to infer age", 1],
          ["Can show examples of customer-facing writing", 0],
        ],
        "Screen on skills and requirements tied to the job. Names, gaps and graduation years are proxies for protected traits or irrelevant to performance, and using them invites unfair outcomes.",
      ),
      compare(
        "Using AI on resumes",
        [
          "Ranking by gut feel",
          "Here are 200 resumes. Rank the top 10 best candidates for our sales manager role.",
          "Top 10: 1. Ethan Brooks, 2. Charlotte Weston... (The model gives no reasons, favours familiar-sounding names and elite schools, and you cannot explain why anyone was left out.)",
        ],
        [
          "Criteria-first",
          "Our written criteria for Sales Manager: (1) 3+ years managing a sales team, (2) quota ownership with numbers shown, (3) CRM experience. For each resume below, extract evidence for each criterion with a short quote from the resume, or write 'not shown'. Do NOT rank, score, or comment on name, age, schooling prestige or gaps. A human recruiter will decide.",
          "Resume 14: (1) 'Led 6 reps' -> shown. (2) 'Hit 112% of quota' -> shown. (3) not shown.\n...",
        ],
        "Extract evidence against job-related criteria and leave the decision to people. A bare ranking hides bias and cannot be explained.",
      ),
      quiz(
        "A tool rejects 70% of applicants automatically and your team cannot say why. What is the right move?",
        [
          "Keep it running but audit a sample of rejections every quarter, since 70% is normal for a busy role",
          "Trust it for now, since the vendor says it is job-related, and revisit if candidates complain",
          "Pause, require human review of rejected candidates, and ask for the tool's validation and bias testing",
        ],
        2,
        "Opaque auto-rejection is a legal and fairness risk. You need explainability, human review and evidence the tool is job-related and tested. Involve HR and legal.",
      ),
      makeover(
        "Rewrite this screening prompt so it checks job-related evidence and avoids protected traits.",
        "Pick the best candidates from these resumes.",
        "Based on the resumes, the best candidates appear to be those from well-known universities with continuous work history and polished profiles...",
        "The rewrite lists written job-related criteria, asks for evidence or quotes per criterion, forbids using names, age, gender, schools' prestige or gaps, says not to rank or reject, and says a human decides.",
        "List your criteria, ask for evidence per criterion, name what must be ignored, and leave the decision to a human.",
      ),
      cel("Fair Screener", 35, "You use AI to organise evidence, not to judge people."),
    ]),
    lesson("interview-kits", "Interview kits", 2, 10, [
      card(
        "Structured interviews are fairer and predict better",
        [
          "A structured interview asks every candidate for the same role the same core questions, scored on the same scale. This is widely considered fairer and more consistent than free-form chats, and AI is excellent at drafting the kit: questions tied to the competencies, follow-up probes and a scoring guide.",
          "A solid kit has behavioural questions ('Tell me about a time you handled an angry customer'), situational ones ('What would you do if...'), a rubric describing what a strong, mixed and weak answer looks like, and a list of questions to avoid.",
          "Review the draft for legality and relevance. Questions about age, family plans, health, religion, nationality or similar personal matters are off limits in many places. AI may suggest friendly small talk that wanders into them. Remove those, and have HR sign off.",
        ],
        "think",
      ),
      sort(
        "Safe to ask or steer away?",
        ["Job-related, fine to ask", "Avoid asking"],
        [
          ["Tell me about a time you met a tight deadline", 0],
          ["Are you planning to have children soon?", 1],
          ["This role needs lifting 40 lb. Can you do that, with or without accommodation?", 0],
          ["How old are you?", 1],
          ["Where is your family from originally?", 1],
          ["Walk me through how you would prioritise three urgent tickets", 0],
        ],
        "Ask about the work. Do not ask about family plans, age, origin or health. Your HR or legal team can confirm local rules.",
      ),
      compare(
        "Building an interview kit",
        [
          "Loose",
          "Give me interview questions for a nurse manager.",
          "1. Tell me about yourself.\n2. What is your biggest weakness?\n3. Where do you see yourself in five years?\n4. Do you have a family?",
        ],
        [
          "Structured",
          "Create a structured interview kit for a Nurse Manager (30-bed med-surg unit). Competencies: staffing and scheduling, conflict resolution, patient-safety culture. For each, give 1 behavioural question, 1 situational question, and a 1-5 rubric with anchors for weak, solid and strong answers. Exclude any question about protected characteristics. Add 2 follow-up probes per question.",
          "Competency: Staffing and scheduling\nQ (behavioural): Describe a time you covered an unexpected gap in a shift schedule. What did you do?\nProbe: How did you decide who to ask?\nRubric: 1 = no plan; 3 = reasonable approach, some trade-offs; 5 = clear steps, communication, follow-up to prevent recurrence.\n...",
        ],
        "Competencies, scoring anchors and exclusions make the kit usable. 'Tell me about yourself' and a family question do neither job well.",
      ),
      makeover(
        "Rewrite this prompt to produce a structured interview kit with a scoring rubric.",
        "Write interview questions for an accountant.",
        "1. Why do you want to work here? 2. What are your strengths? 3. Tell me about a challenge you've faced...",
        "The rewrite names the role and level, lists 3-4 job competencies, asks for behavioural and situational questions with probes, requests a 1-5 scoring rubric with anchors, and excludes questions about protected characteristics.",
        "Name the competencies, ask for a rubric with anchors, and say what to exclude.",
      ),
      quiz(
        "Two interviewers finish a candidate and want to 'go with their gut.' How does a good kit help?",
        [
          "It lets the group talk through impressions first so scores reflect a shared understanding of the candidate",
          "It lets the most senior interviewer's gut call stand, with the scores used only to record the result",
          "Each interviewer scores every competency on the rubric before discussing, so the decision rests on evidence",
        ],
        2,
        "Independent scoring against a rubric before group discussion cuts the pull of first impressions and the loudest voice.",
      ),
      cel("Kit Builder", 30, "Your interviews ask the same fair questions of everyone."),
    ]),
    lesson("onboarding-and-policies", "Onboarding and policies", 3, 10, [
      card(
        "Make the first weeks clear, and keep the rules accurate",
        [
          "AI shines at the document work of onboarding: a 30-60-90 day plan, a welcome email, a checklist of accounts and training, or a plain-language version of a long handbook section. New hires then spend time learning, not hunting.",
          "Policies are different. A leave policy, a harassment procedure or a pay rule has legal effects, and rules vary by place and change over time. AI can summarise or simplify your actual policy text, but it must not invent policy. Paste in the real policy and have HR or counsel approve any change.",
          "An internal HR chatbot is useful for questions like 'How do I request time off?' provided it answers from approved documents and says when it does not know. For sensitive matters (a complaint, a medical situation, a pay dispute) it should route people to a human, not guess.",
        ],
        "think",
      ),
      sort(
        "Good AI task or HR must decide?",
        ["Good for AI draft", "HR or legal decides"],
        [
          ["Draft a welcome email and first-week schedule", 0],
          ["Decide whether an employee qualifies for leave under local law", 1],
          ["Turn the 12-page expense policy into a one-page plain-language guide", 0],
          ["Write the final text of a harassment complaint procedure", 1],
          ["Build a checklist of accounts and equipment to set up for a new hire", 0],
          ["Decide the outcome of a disciplinary case", 1],
        ],
        "AI can draft and simplify. Eligibility, procedures with legal weight and decisions about individuals need a qualified HR or legal professional.",
      ),
      chat(
        "Ask the AI to build a 30-60-90 day onboarding plan. Give it a role (like 'junior bookkeeper at a 20-person firm') and what you want in it.",
        "The learner asks the AI for a 30-60-90 day onboarding plan for a specific role, and specifies at least one detail such as goals, training, check-ins or the team. Any reasonably specific request for an onboarding plan counts.",
        "Ask for a 30-60-90 day plan for a role you pick...",
        "Name the role, the company size and what a successful first 90 days looks like.",
      ),
      compare(
        "An HR assistant answering a policy question",
        [
          "Guessing",
          "Employee asks: 'How many sick days do I get?' The assistant answers from general knowledge.",
          "Most companies give about 5 to 10 sick days a year, so you probably have around 8. (The model has no idea what this company's actual policy is, and it may be wrong.)",
        ],
        [
          "Grounded",
          "The assistant is told: answer ONLY from the attached handbook sections. If the answer is not there, say so and give the HR contact. Employee asks: 'How many sick days do I get?'",
          "According to the Leave Policy (section 4.2), full-time employees accrue 1 hour of sick leave per 30 hours worked. I can't confirm your exact balance; check the HR portal or contact hr@yourcompany.example. For a medical leave question, please talk to HR directly.",
        ],
        "Ground the assistant in approved documents, make it admit gaps and route sensitive questions to a person.",
      ),
      quiz(
        "AI rewrote your remote-work policy and added a rule: 'Employees must be reachable 24/7.' Nobody asked for that. What do you do?",
        [
          "Read the new rule for tone, and keep it if it fits the company's culture, since AI usually follows the original",
          "Ask the AI which lines it changed and why, and publish once it has listed every change it made",
          "Compare the draft with the original line by line, remove anything not approved, and get HR or legal sign-off",
        ],
        2,
        "Models can add plausible rules that change obligations. Diff against the original and get approval before anything is published.",
      ),
      cel("Smooth Start", 30, "New hires get clarity, and your policies stay accurate."),
    ]),
    lesson("employee-data-and-fairness", "Employee data and fairness", 4, 11, [
      card(
        "People data is some of the most sensitive data a company holds",
        [
          "HR holds addresses, pay, performance reviews, medical notes, immigration status and complaint files. Pasting those into a public AI tool can expose them, and many regions have privacy rules covering employee data. Use only tools your company has approved, with a data agreement, and share the minimum needed.",
          "Fairness matters for tools that touch performance, pay, promotion or termination. Decisions with serious effects on people need human review, a way for the person to ask questions or appeal, and records of why. 'The model said so' is not a reason.",
          "Test your tools. If AI summarises performance reviews, compare how it describes people in different groups. If it flags 'flight risk' or 'low performer', ask what it was trained on and whether the label can be explained. Involve legal, privacy and employee representatives where your workplace has them.",
        ],
        "think",
      ),
      sort(
        "What goes into an AI tool?",
        ["OK with an approved tool", "Do not paste"],
        [
          ["A generic job description with no personal details", 0],
          ["A named employee's medical leave note", 1],
          ["An anonymised, aggregated survey summary (no individuals identifiable)", 0],
          ["A spreadsheet of names, salaries and addresses", 1],
          ["A public company policy you want simplified", 0],
          ["A harassment complaint file with names", 1],
        ],
        "Keep personal and sensitive data out of unapproved tools. Aggregated, anonymised or public material is much safer, and even then use the approved tool.",
      ),
      makeover(
        "Rewrite this prompt so it protects employee privacy while still getting useful help writing a feedback summary.",
        "Here is Maria Lopez's review, salary $84,200, and her sick-leave record for last year. Write a summary and decide if she should be promoted.",
        "Maria Lopez appears to be a strong performer, though her sick leave may affect her promotion readiness...",
        "The rewrite removes name, pay and health details, uses a role label or placeholder, asks only for help organising feedback against stated promotion criteria, states that a manager and HR decide, and does not ask the AI to decide or use sick leave.",
        "Strip identifying and health details, give the criteria, and ask only for structure, not a decision.",
      ),
      compare(
        "A 'flight risk' score",
        [
          "Black box",
          "A vendor tool scores each employee's 'flight risk' from emails, badge swipes and calendar data. Managers see a red/yellow/green label.",
          "Managers quietly pass over 'red' employees for projects. Nobody can explain the score, and employees were never told it exists. Trust and legal exposure rise.",
        ],
        [
          "Careful use",
          "The company reviews the tool with legal and privacy, tells employees what is collected and why, uses only aggregated team-level trends, and never uses scores for individual pay, promotion or discipline decisions.",
          "Leaders see where teams might need support. Employees know the rules, and no individual is judged by an unexplained label.",
        ],
        "The more a tool affects a person, the more it needs transparency, explanation, human review and limits on use.",
      ),
      quiz(
        "A manager wants AI to write termination reasons for an employee based on productivity numbers from a monitoring tool. What is the most responsible step?",
        [
          "Let AI draft it but have the manager read it first, since the productivity numbers are objective evidence",
          "Use only the numbers that are easy to explain, and let AI draft the neutral wording and the letter",
          "Involve HR and legal, verify the facts and process, and make sure a human makes and can explain the decision",
        ],
        2,
        "Serious employment decisions need accurate facts, due process and accountable humans. AI may help with wording after the decision, never as the reasoning behind it.",
      ),
      cel("People First", 40, "You protect employee data and keep humans accountable for decisions about people."),
    ]),
  ],
};

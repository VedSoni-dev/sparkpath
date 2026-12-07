import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_5: Record<string, Lesson[]> = {
  "ai-in-law": [
    lesson("what-ai-can-and-cant-do-in-law", "What AI can and can't do in law", 0, 10, [
      card(
        "A fast first draft, never the final word",
        [
          "Legal work is mostly reading, writing and judgment. AI is good at the first two: summarizing a long document, drafting a first version of a letter, extracting dates and parties from a contract, listing questions to ask a client. It is weak at the third. It does not know your jurisdiction's current rules unless you give them, it cannot be held accountable, and it is built to sound fluent whether or not it is right.",
          "The most important failure in law is the invented authority. A language model predicts plausible text, and a case name, a court and a quotation are all easy to make plausible. Courts in several places have sanctioned lawyers who filed briefs citing cases that did not exist. The rule that follows is simple: a citation from AI is a lead to look up, never a source to cite.",
          "A lawyer stays responsible for everything that goes out under their name, and decides what the law says and what to advise. AI can save time on the work around that decision. The rest of this course is about where that line sits, and how to keep client information safe while you use these tools.",
        ],
        "think",
      ),
      sort(
        "AI helps, or a lawyer must decide?",
        ["AI can draft or speed up", "A qualified lawyer must decide"],
        [
          ["Summarizing a 40-page deposition transcript into a timeline for the lawyer to check", 0],
          ["Deciding whether a client should accept a settlement offer", 1],
          ["Pulling party names, dates and notice periods out of ten leases into a table", 0],
          ["Certifying that a case cited in a court filing says what the brief claims", 1],
          ["Drafting a list of follow-up questions for a client intake call", 0],
          ["Advising a particular person what their rights are in their situation", 1],
        ],
        "AI speeds up reading and first drafts. Judgment, advice to a real client and anything certified to a court stay with a lawyer.",
      ),
      compare(
        "Asking for issue spotting",
        [
          "Weak: asks for the answer",
          "Does my client have a good case against the landlord?",
          "Yes, your client likely has a strong claim for breach of the implied warranty of habitability and may be entitled to damages. Courts have consistently ruled in tenants' favor in similar situations.",
        ],
        [
          "Strong: asks for a map to check",
          "I'm a paralegal supporting a lawyer. Facts (made up): a tenant reports no heat for three weeks in winter and the landlord ignored two written requests. List the legal issues a lawyer might analyze, the facts we still need, and what kinds of sources to check. Do not state conclusions about outcomes or cite specific cases.",
          "Possible issues: whether the lease or local housing rules require heat, notice and opportunity to repair, rent withholding or repair-and-deduct options, retaliation concerns. Missing facts: dates of each request, lease terms, local code. Source types to check: the governing statute or housing code, the lease, local court rules, and recent decisions in this jurisdiction. A lawyer should confirm each point.",
        ],
        "The weak prompt invites a confident prediction with no sources. The strong one gets an issues list, missing facts and where to look, which is what saves a lawyer time.",
      ),
      quiz(
        "An AI assistant drafts a paragraph for a brief and includes a case name, a court and a quote. What is the right next step?",
        [
            "Keep it, since a real-looking name, court and quote are rarely all invented",
            "Ask the AI to give the full citation and page, and keep it if they are consistent",
            "Find the case in a trusted legal database and read the actual opinion first",
        ],
        2,
        "Fluent and realistic is exactly how fake citations look. Only the real opinion can confirm the case exists and says what the draft claims. Asking the AI to vouch for itself is not verification.",
      ),
      quiz(
        "Which task is the weakest fit for AI in a law office?",
        [
          "Turning meeting notes into a clean agenda for the team",
          "Deciding which legal argument to make in the filing and certifying it is accurate",
          "Sorting incoming documents into folders by type for a human to review",
        ],
        1,
        "Choosing the argument and signing off on accuracy is professional judgment and responsibility. Agendas and sorting are low-stakes, easy-to-check tasks.",
      ),
      cel("Law Realist", 30, "You know what to hand AI and what a lawyer must own."),
    ]),
    lesson("research-without-fake-citations", "Research without fake citations", 1, 11, [
      card(
        "Treat AI output as leads, then verify at the source",
        [
          "Safe legal research with AI has a fixed shape. Use AI to brainstorm search terms, explain a concept in plain words, or suggest what kinds of authority might exist. Then do the real research in an official or trusted legal database and read the primary source yourself: the statute text, the full opinion, the current version of the rule.",
          "Check every citation against four things. Does the case exist? Is it in the court and year claimed? Does the quote appear in the opinion word for word? Is it still good law, meaning not overturned or limited? A tool that links to real documents (a research product built on a legal database) lowers the risk, but you still read the source, because summaries can misstate holdings.",
          "Fake citations rarely look fake. They have realistic party names, plausible reporter numbers and confident explanations. Be most suspicious when an answer is exactly the case you wished existed. When a case cannot be found, treat it as invented until proven otherwise.",
        ],
        "oops",
      ),
      trace(
        "A research session with a built-in check",
        [
          ["user", "Task for the AI: what factors do courts weigh when deciding if a non-compete clause is reasonable? Jurisdiction: (made-up) the state of Eastland.", "Always state the jurisdiction. Law differs by place."],
          ["think", "I should explain general factors and suggest what to look up, not invent specific cases."],
          ["result", "Draft answer: Courts often consider duration, geographic scope, the employer's legitimate interest and hardship to the employee. It also cites Hartley v. Brightwater Logistics (invented for this lesson) as holding that a 3-year restriction is unreasonable.", "The factors are generic and plausible. The named case is the part you cannot trust yet."],
          ["call", "Paralegal searches the official database for Hartley v. Brightwater Logistics in Eastland courts.", "Verification uses a trusted source, not the AI's memory."],
          ["result", "No matching case found. A similar name exists in a different state with unrelated facts.", "A near miss is not a match. The AI blended a plausible name."],
          ["guard", "Rule in the firm's checklist: any authority not located and read in a database is removed from the draft.", "The process is the safeguard, not the model's confidence."],
          ["human", "The lawyer reads the real Eastland statute and two actual opinions found in the database, then decides what to cite.", "The lawyer decides. The AI only helped with search terms."],
          ["final", "Final memo cites only authorities that were found and read. The invented case was discarded."],
        ],
        {
          at: 4,
          question: "The database shows no case with that name in Eastland. What does that most likely mean?",
          options: [
            "The database is incomplete, so the case is probably real and can stay",
            "The AI invented or distorted the citation, so it must not be used until a real source is found",
            "The case is real but too new, so it can be cited without checking",
          ],
          answer: 1,
          explain: "When a trusted search cannot find an authority, the safe assumption is that it does not exist as described. Rarely a database gap explains it, and then a human confirms through another route before citing.",
        },
        "Follow a research session where the AI mixes useful general points with one invented authority.",
      ),
      makeover(
        "Rewrite this research prompt so it gets leads you can verify instead of confident-sounding citations.",
        "Give me cases that say a 3 year non-compete is unenforceable.",
        "Here are three cases: Hartley v. Brightwater Logistics, Dunmore v. Pacific Staffing and Weller v. Ardent Partners. Each held that a three-year non-compete was unreasonable. (None of these can be confirmed.)",
        "The improved prompt names the jurisdiction, asks for factors or search terms rather than specific cases, asks the AI to flag anything it is unsure of and not to invent authorities, and says the user will verify in a legal database.",
        "Add the jurisdiction, ask for issues and search terms, and say 'do not invent case names; I will verify everything'.",
      ),
      quiz(
        "A colleague says: 'The AI gave a quote from the opinion with a page number, so it must be real.' What is wrong with that?",
        [
            "Nothing, since a page number is hard to invent and shows it came from a real text",
            "Quotes and page numbers can be invented too; check them against the actual opinion",
            "The quote may be real but the page number wrong, so only the page needs checking",
        ],
        1,
        "Anything text-shaped can be fabricated, including quotes, pin cites and holdings. Only the primary source confirms them.",
      ),
      quiz(
        "Which research habit is safest?",
        [
            "Spot-check a couple of the AI's cases and cite the rest if those hold up",
            "Use AI to explain the concept, then read the controlling authority and check it is current",
            "Ask two different AI tools and cite only the cases that both of them agree on and format correctly",
        ],
        1,
        "Two models can agree on the same invented case. Agreement is not verification. Reading the real source and checking its current status is.",
      ),
      cel("Citation Checker", 35, "You verify at the source, every single time."),
    ]),
    lesson("contract-review-and-redlines", "Contract review and redlines", 2, 11, [
      card(
        "Review against a playbook, not against vibes",
        [
          "Contract review is a good AI fit because it is structured. Many teams keep a playbook: for each clause type, what is standard, what is acceptable with approval, and what is a deal-breaker. Give the AI the clause and the playbook position, and ask it to compare. That beats asking 'is this contract okay?', which has no standard to check against.",
          "Useful jobs: extract key terms (parties, term, renewal, notice period, payment terms, termination rights) into a table; flag clauses that differ from the playbook; suggest alternative wording for a lawyer to consider; compare two versions and describe what changed. Ask it to quote the exact clause text next to each finding so a human can verify in seconds.",
          "Known weak spots: missed clauses in long documents, confusing defined terms, and cross-references (section 9 depends on section 2.3). AI does not know the commercial context or the client's risk appetite. A lawyer reviews the output, and the final redline is a lawyer's decision, not the tool's.",
        ],
        "think",
      ),
      compare(
        "Vague review vs playbook review",
        [
          "Weak",
          "Review this vendor agreement and tell me if it is fine.",
          "Overall this agreement looks fairly standard and balanced. There are a few areas you might want to look at, but nothing stands out as unusual.",
        ],
        [
          "Strong",
          "Act as a review assistant for a lawyer. Playbook (made up): liability should be capped at 12 months of fees; either party can terminate for convenience with 30 days notice; auto-renewal needs 60 days notice. For the attached clauses, list each playbook item, quote the matching clause text, and mark Matches / Differs / Not found. Do not give a final recommendation.",
          "Liability cap: Differs. Clause 11.2: 'Vendor's liability shall not exceed fees paid in the preceding 3 months.' Playbook says 12 months. Termination for convenience: Not found in the text provided. Auto-renewal: Differs. Clause 4.1: 'renews for successive one-year terms unless notice is given 30 days before expiry.' Playbook wants 60. Flagged for lawyer review.",
        ],
        "The strong prompt supplies a standard and demands quotes, so a human can check each finding in seconds and see what the AI could not find.",
      ),
      sort(
        "Who should handle this part of a review?",
        ["Good AI first pass", "Needs a lawyer's judgment"],
        [
          ["Extracting renewal dates and notice periods from 30 contracts into a table", 0],
          ["Comparing version 3 to version 4 and listing changed clauses", 0],
          ["Deciding whether to accept a lower liability cap to win the deal", 1],
          ["Drafting two alternative wordings for a clause for a lawyer to choose from", 0],
          ["Judging how a clause interacts with the client's other agreements", 1],
          ["Approving the final redline sent to the other side", 1],
        ],
        "Extraction, comparison and draft alternatives are checkable first-pass work. Trade-offs, context and the final sign-off belong to a lawyer.",
      ),
      makeover(
        "Rewrite this prompt for contract review so a lawyer can verify each finding.",
        "Check this NDA for problems.",
        "The NDA seems standard. One possible issue is the term, which may be long. Overall it looks acceptable.",
        "The improved prompt states the role and who reviews the output, gives specific checkpoints or a playbook (such as term, definition of confidential information, exclusions, remedies), asks for exact clause quotes with section numbers, asks it to say when something is not found, and avoids asking for a final recommendation.",
        "List what to look for, ask for quoted text and section numbers, and tell it to say 'not found' instead of guessing.",
      ),
      quiz(
        "The AI says a contract has no termination for convenience clause. What is the best next step?",
        [
            "Search the document yourself, since a missed clause is a known AI risk",
            "Trust it, since the AI read the whole document from the first page to the last",
            "Ask the AI to confirm, and accept the answer if it repeats the same result",
        ],
        0,
        "'Not found' can mean absent or simply missed, especially in long documents or under different wording. A person confirms before relying on it.",
      ),
      cel("Redline Ready", 35, "You use a playbook and keep the lawyer in charge of the redline."),
    ]),
    lesson("confidentiality-and-privilege", "Confidentiality and privilege", 3, 10, [
      card(
        "Where does the client's information go?",
        [
          "Lawyers owe clients a duty of confidentiality. Attorney-client privilege protects certain communications between lawyer and client from being forced into the open. Putting client facts into the wrong AI tool can create risk for both: the information may be stored, used for training, seen by the vendor's staff, or shared in ways the client never agreed to.",
          "Before using any AI tool with client material, ask five questions. Who can access what I type? Is it stored, and for how long? Is it used to train models? Is it covered by a contract that fits our confidentiality duties? Does the client's engagement terms or the firm's policy allow it? Many firms use enterprise tools with agreements that limit retention and training, and ban consumer chatbots for client work.",
          "Rules of professional conduct in many places also expect lawyers to understand the technology they use and to supervise it, much like supervising a junior employee. Practical habits: use only firm-approved tools, remove names and identifying details when you can, never paste privileged or sealed material into a tool you have not cleared, and follow the firm's policy. If you are unsure, ask the firm's partner or ethics counsel. Rules differ by jurisdiction, so this is general guidance, not advice for any specific situation.",
        ],
        "oops",
      ),
      sort(
        "Safe to paste into a tool, or stop and check first?",
        ["Likely fine (with approved tool and policy)", "Stop and check policy first"],
        [
          ["A public statute's text, to ask for a plain-language explanation", 0],
          ["A client's full name, health condition and settlement amount in a consumer chatbot", 1],
          ["A fictional practice scenario with invented names, to brainstorm questions", 0],
          ["A sealed court document the firm has been ordered to keep confidential", 1],
          ["A draft email to a client containing their privileged strategy discussion", 1],
          ["A template NDA with no client information filled in", 0],
        ],
        "Public text and invented scenarios carry little risk. Anything with client facts or privileged material needs an approved tool and policy first.",
      ),
      quiz(
        "A junior associate wants to paste a client's case notes into a free consumer chatbot to save time. What is the best response?",
        [
            "Fine, as long as they delete the chat afterwards and switch off chat history in the settings first",
            "Fine, if they remove the client's name and identifying details like the address",
            "Stop: use only a firm-approved tool with a suitable agreement, and ask the supervising lawyer",
        ],
        2,
        "Deleting a chat does not undo disclosure, and removing one name rarely anonymizes a case. The firm's approved tools and policies decide, with the supervising lawyer's guidance.",
      ),
      quiz(
        "Why might enterprise AI tools be treated differently from free consumer ones in a law firm?",
        [
            "They are more accurate, so lawyers need to review their output less closely",
            "They can come with contract terms on retention, access and training that a firm can vet",
            "Any use of a consumer tool automatically waives privilege, enterprise tools do not",
        ],
        1,
        "Contract terms and controls matter. Enterprise tools still make mistakes, and privilege questions depend on the facts and jurisdiction, so the firm decides with its own counsel.",
      ),
      cel("Privilege Protector", 30, "You ask where the data goes before you paste it."),
    ]),
    lesson("plain-language-for-clients", "Plain-language for clients", 4, 10, [
      card(
        "Clear for the client, still accurate for the lawyer",
        [
          "Clients often feel lost in legal writing. Plain language does not mean dumbing things down: it means short sentences, defined terms, the action the client must take, and the deadline. AI is good at drafting this style from a lawyer's approved content.",
          "The risk is meaning drift. A simplified sentence can accidentally change the legal effect, like turning 'may' into 'will' or dropping an exception. So the lawyer supplies the substance and checks the result, and the AI only changes the wording. Keep a line such as 'this is general information; please call us about your situation' where appropriate, and never let the tool predict outcomes or tell a client what to do.",
          "Privacy applies here too. Use placeholders such as [CLIENT] and [MATTER] in drafts when you can, and send the final message through the firm's normal secure channels after the lawyer has approved it.",
        ],
        "happy",
      ),
      makeover(
        "Rewrite this prompt to get a client-friendly explanation that keeps the legal meaning and flags what a lawyer must confirm.",
        "Make this clause easy to understand: 'The Tenant shall indemnify the Landlord against all claims arising from the Tenant's use of the premises, save where caused by the Landlord's negligence.'",
        "You are responsible if anything goes wrong in the apartment, so the landlord does not have to worry about it.",
        "The improved prompt gives a reading level or audience, keeps the exception (landlord negligence), asks for short sentences and a plain example, asks the AI to list anything it simplified or that a lawyer should confirm, and says to avoid predicting outcomes or giving advice.",
        "Say who will read it, tell it to keep every exception, ask for a list of simplifications, and say no advice.",
      ),
      chat(
        "Practice: ask the AI to explain a made-up clause in plain language for a client, while keeping the exception and flagging what a lawyer must confirm.",
        "The learner's message includes a clause or idea to explain, names an audience or reading level, asks it to keep exceptions and meaning, and asks it to flag simplifications or what a lawyer should check, without asking for advice or predictions about the client's case.",
        "e.g. Explain this clause to a small business owner with no legal background...",
        "Include the clause text, the audience, 'keep every exception', and 'list what you simplified for a lawyer to check'.",
      ),
      quiz(
        "A client letter says the 'deadline to respond is 30 days.' The AI's plain-language version says 'you have about a month.' What should the lawyer do?",
        [
            "Restore the exact deadline or date, because approximate wording can affect rights",
            "Accept it, since a month is a clearer way for most clients to understand",
            "Keep it, and add the word 'about' to the letter so the client knows it is approximate",
        ],
        0,
        "Deadlines are precise. Simplifying should never blur a date or condition that has legal effect.",
      ),
      quiz(
        "Which line belongs in an AI-drafted client explainer?",
        [
            "Based on what you told us, you will almost certainly win, so there is no need to worry",
            "You should sign this today, as the other side is unlikely to offer better terms",
            "This is general information about this kind of clause. Contact us about your situation",
        ],
        2,
        "Predictions and instructions to a specific client are legal advice and require a lawyer's judgment. General information with a clear next step is appropriate.",
      ),
      cel("Plain Speaker", 30, "You make the law readable without changing what it means."),
    ]),
  ],
  "ai-in-healthcare": [
    lesson("where-ai-shows-up-in-care", "Where AI shows up in care", 0, 10, [
      card(
        "From the front desk to the scanner",
        [
          "AI is already in many parts of healthcare, in very different roles. Some are administrative: scheduling, reminders, drafting patient letters, summarizing visit notes. Some are clinical support: tools that flag a possible abnormality on an image, estimate risk from the chart, or suggest items for a clinician to consider. Some are research: helping staff search and summarize studies.",
          "These roles carry very different stakes. A wrong word in a reminder text is a nuisance. A missed abnormality or a wrong risk score can harm a patient. That is why healthcare treats clinical AI as decision support: it offers information, and a licensed clinician stays in the loop to interpret it, decide, and take responsibility. Many clinical tools are also regulated as medical devices.",
          "As a learner or a non-clinical worker, your job is to know the role, the stakes and who checks. This course does not give medical advice and does not replace a clinician. Anyone with a health question should talk to a qualified healthcare professional.",
        ],
        "think",
      ),
      sort(
        "What kind of AI use is this?",
        ["Administrative or documentation", "Clinical decision support (clinician decides)"],
        [
          ["Drafting a reminder message for tomorrow's appointments", 0],
          ["A tool that highlights a possible abnormality on an X-ray for the radiologist to review", 1],
          ["Summarizing a long hospital discharge note into a short handover for staff to check", 0],
          ["A risk score that suggests which patients may need closer monitoring", 1],
          ["Turning a clinic's opening-hours policy into a patient-friendly FAQ", 0],
          ["A tool that suggests possible drug interactions for the pharmacist to confirm", 1],
        ],
        "Administrative uses support the workflow. Clinical decision support informs a clinician, who still decides.",
      ),
      quiz(
        "Why do clinical AI tools usually keep a clinician in the loop?",
        [
            "Because the tool can be wrong, patients differ, and a clinician is accountable",
            "Because the tool is too slow to run without someone waiting on each result",
            "Because the tools are only accurate when a clinician re-enters the data by hand",
        ],
        0,
        "The tool may be wrong or may not fit this patient. A clinician weighs the output against the whole picture and carries responsibility for the decision.",
      ),
      quiz(
        "A friend asks you to put their symptoms into a chatbot and tell them what illness they have. What is the best response?",
        [
            "Do it with their age and history added, and treat the answer as a solid starting point to act on",
            "Explain a chatbot cannot diagnose, and urge them to see a clinician, or urgent care if severe",
            "Ask three different chatbots and go with whichever diagnosis most of them agree on",
        ],
        1,
        "A chatbot cannot examine anyone or take responsibility for a diagnosis. A professional, or urgent care for serious symptoms, is the right route.",
      ),
      cel("Care Mapper", 30, "You can tell paperwork AI from decision-support AI, and know who checks each."),
    ]),
    lesson("notes-letters-and-admin", "Notes, letters and admin", 1, 11, [
      card(
        "Reclaiming time from paperwork",
        [
          "Documentation and admin eat a huge share of clinical and clinic-staff time, so many tools target it: drafting visit notes from a clinician's dictation or recorded consult, writing patient-friendly letters, summarizing referrals, drafting insurance or appointment messages. Done well, this gives time back for patients.",
          "The failure modes are specific. A tool can omit something that was said, invent a detail that was not (a symptom, a medication, a dose), attribute a statement to the wrong person, or mishear similar-sounding terms. In a medical record, a small error can be repeated for years. So the rule is: AI drafts, the clinician reviews and signs. Check names, doses, allergies, dates and anything that changes care.",
          "Patient-facing writing needs a second check: reading level, tone, and no new medical claims. Clinics typically use approved tools covered by agreements for patient data, not a free public chatbot. Never put identifiable patient information into a tool your organization has not approved.",
        ],
        "happy",
      ),
      compare(
        "Drafting a visit note",
        [
          "Weak: no limits",
          "Write a note for this visit: patient has a cough and was prescribed something.",
          "Assessment: Acute bronchitis. Plan: Amoxicillin 500 mg three times daily for 7 days. Patient advised to return if fever persists. Follow-up in two weeks.",
        ],
        [
          "Strong: uses only provided facts",
          "Using ONLY the clinician's dictation below (made-up), draft a SOAP-style note. Do not add diagnoses, medications or doses that are not in the dictation. Mark anything unclear as [CLINICIAN TO CONFIRM]. Dictation: 'Three days of dry cough, no fever, lungs clear. Advised rest and fluids. Review if not improving in a week.'",
          "S: Three days of dry cough, no fever reported. O: Lungs clear on exam. A: [CLINICIAN TO CONFIRM diagnosis]. P: Rest and fluids advised. Review if not improving in one week. No medication recorded in dictation.",
        ],
        "The weak prompt let the AI invent a diagnosis and a drug. The strong one restricts it to provided facts and flags gaps, which makes the clinician's check fast and safe.",
      ),
      makeover(
        "Rewrite this prompt for a patient letter that is clear, uses no real patient details, and adds no new medical claims.",
        "Write a letter to the patient about their test results.",
        "Dear patient, your results are fine and there is nothing to worry about. You do not need any further treatment.",
        "The improved prompt uses placeholders instead of real patient details, gives the approved message from the clinician as the only source, sets a reading level and tone, forbids adding medical claims or reassurance not in the source, includes who to contact with questions, and says a clinician will review before sending.",
        "Paste the clinician's approved message, say 'add no new medical claims', use [PATIENT NAME], set a reading level, and say a clinician reviews it.",
      ),
      quiz(
        "An AI note says the patient 'denies chest pain', but the clinician does not remember asking. What now?",
        [
            "Leave it in, since the AI probably heard it in the room and the clinician forgot",
            "Treat it as an error: correct the note from the clinician's memory or the recording before signing",
            "Keep it, but add a line to the note saying the statement was AI generated and has not been verified",
        ],
        1,
        "Tools can invent or misattribute statements. The clinician verifies and corrects each point against the source before signing.",
      ),
      cel("Paperwork Pro", 35, "You let AI draft the paperwork, and a clinician owns the record."),
    ]),
    lesson("reading-research-carefully", "Reading research carefully", 2, 11, [
      card(
        "Not every study answers your question",
        [
          "Clinicians and healthcare staff read studies to decide what to do, and AI can help find and summarize them. The danger is in the summary: models tend to produce a smooth conclusion and can drop caveats, mix up populations, or overstate what a study showed.",
          "Check four things in any study before trusting a summary. Design: was it a randomized trial, an observational study, a case report? Population: who was studied, and do they look like your patients? Outcome: did it measure something that matters to patients, or just a lab number? Size and uncertainty: a small study with wide uncertainty is a hint, not proof. Also remember that association is not causation, and a single study rarely settles a question.",
          "Use AI to translate jargon, extract the design and sample size, and list limitations the authors mention. Then read the paper yourself. Do not trust AI-provided references without finding the real paper, because invented citations happen here too. Decisions about treatment belong to clinicians using professional guidelines, not to a chatbot summary.",
        ],
        "think",
      ),
      sort(
        "Strong evidence or weak hint? (made-up study descriptions)",
        ["Stronger evidence", "Weaker evidence or hint only"],
        [
          ["A large randomized trial with a control group and pre-planned outcomes", 0],
          ["A report describing one patient's experience", 1],
          ["A study that only measured a lab marker, with no patient outcomes", 1],
          ["A review combining several well-designed trials on the same question", 0],
          ["A small survey where people chose to take part and described their own results", 1],
        ],
        "Design, size and relevant outcomes affect how much weight a study can carry. A single case or a surrogate marker is a hint, not a conclusion.",
      ),
      compare(
        "Summarizing a (made-up) abstract",
        [
          "Weak",
          "Summarize this study: 'In a small observational study of 48 adults, those who took Supplement X had lower reported tiredness. Participants chose whether to take it. No control group.'",
          "The study found that Supplement X reduces tiredness in adults.",
        ],
        [
          "Strong",
          "Summarize this abstract (made-up) and list: study design, sample size, who was studied, outcome measured, what the design cannot show, and one question to check in the full paper. Abstract: 'In a small observational study of 48 adults, those who took Supplement X had lower reported tiredness. Participants chose whether to take it. No control group.'",
          "Design: observational, no control group. Sample: 48 adults. Outcome: self-reported tiredness. Limits: participants chose to take it, so other differences may explain the result; cannot show that the supplement caused the change; small sample. Check in the full paper: how tiredness was measured and whether groups differed at the start.",
        ],
        "The weak summary turned a small observational finding into a causal claim. The strong prompt forces design, limits and follow-up questions.",
      ),
      quiz(
        "An AI summary lists a study with authors, journal and year to support a claim. What should you do before using it?",
        [
            "Use it, because a named journal, authors and a year make it very likely to be real",
            "Search the paper's title in a general search engine, and use it if anything comes up",
            "Find the actual paper in a trusted database and check it says what the summary claims",
        ],
        2,
        "Invented references can look complete. Only the real paper confirms it exists and supports the claim.",
      ),
      quiz(
        "A study found that people who drank more coffee had fewer headaches (observational). Which statement is most accurate?",
        [
            "Coffee and fewer headaches were associated here; the study does not show coffee is the cause",
            "Coffee prevents headaches, since the people who drank more coffee had fewer of them in the study",
            "Headaches cause people to drink less coffee, so the true direction is the reverse",
        ],
        0,
        "Observational studies show associations. Other factors, or reverse causes, can explain them, so causal claims need stronger designs.",
      ),
      cel("Evidence Reader", 35, "You read past the smooth summary to the design and the limits."),
    ]),
    lesson("bias-safety-and-the-human-check", "Bias, safety and the human check", 3, 11, [
      card(
        "When the tool is wrong in a patterned way",
        [
          "A clinical AI learns from past data. If the data under-represents some groups, or if past care was unequal, the tool can work worse for those patients. A model tested mostly on one group may miss things in another. These errors are patterned, so they can hide inside good-looking averages.",
          "A second risk is automation bias: people trust a confident tool and stop looking, or ignore their own judgment. The opposite, alert fatigue, happens when a tool raises so many warnings that staff learn to dismiss them all. Both defeat the purpose of the tool.",
          "Safe use needs a system, not just a model. Know what the tool was built and tested for, and where it was not. Check performance in your own patient population. Keep a clinician accountable for the decision. Make it easy to override the tool and to report problems. Monitor outcomes over time, because data and practice change. Escalate when the tool and the clinician disagree.",
        ],
        "oops",
      ),
      trace(
        "A risk alert and a human check (made-up scenario)",
        [
          ["user", "Ward nurse Ana opens the chart of a patient on the morning round. The hospital's risk tool shows: 'Low risk of deterioration.'", "Decision support output only. It is not a diagnosis."],
          ["think", "Ana notices the patient looks pale and is breathing faster than yesterday.", "The nurse's direct observation is information the tool may not have."],
          ["call", "Ana re-checks the vital signs and compares them with the chart's earlier values.", "Checking the source data, not just the score."],
          ["result", "Breathing rate and heart rate are both up since yesterday. The tool's last update was from overnight data.", "The score was based on older data."],
          ["guard", "Hospital policy: clinical concern overrides the score, and staff can escalate at any time regardless of the tool.", "Override is built into the process."],
          ["human", "Ana calls the doctor on duty to review the patient now.", "A human escalates and a clinician decides on assessment and treatment."],
          ["final", "The doctor examines the patient and decides on next steps. The team logs that the tool score and the bedside findings disagreed, for review."],
        ],
        {
          at: 5,
          question: "The tool says low risk, but the nurse sees worrying signs. What is the right move?",
          options: [
            "Follow the tool, because it has more data than one person",
            "Escalate to a clinician based on the bedside findings, and record the disagreement",
            "Wait until the tool updates its score before doing anything",
          ],
          answer: 1,
          explain: "Direct observation counts. A tool supports judgment and can be stale or wrong. Escalating and logging the mismatch protects the patient and helps improve the system.",
        },
        "Follow a nurse who notices something a risk score missed.",
      ),
      sort(
        "Which risk is this?",
        ["Bias / unequal performance", "Automation bias or alert fatigue", "Neither: a sound safeguard"],
        [
          ["A skin-image tool tested mostly on lighter skin misses findings on darker skin", 0],
          ["A busy clinician accepts the tool's suggestion without checking the chart", 1],
          ["Staff stop reading a tool's warnings because most are false alarms", 1],
          ["A clinic checks the tool's accuracy separately for different patient groups before using it", 2],
          ["A tool trained on data from one country is used elsewhere without checking local fit", 0],
        ],
        "Patterned errors across groups are bias. Over-trusting or ignoring alerts is a human factor. Group-by-group testing and local checks are good safeguards.",
      ),
      quiz(
        "A hospital finds its new tool performs well overall but worse for one patient group. What is a sensible response?",
        [
            "Keep using it as is, since the overall average is good and one group is only a small share of patients",
            "Investigate the gap, limit use where it is unsafe, and keep clinicians checking those patients",
            "Stop using it everywhere and never use any AI tool in patient care again",
        ],
        1,
        "A strong average can hide harm to a group. The gap should be investigated and use limited or adjusted, with transparency and clinician oversight.",
      ),
      cel("Safety Minded", 35, "You trust tools to help, and check them like a professional."),
    ]),
    lesson("patient-privacy", "Patient privacy", 4, 10, [
      card(
        "The patient's information is theirs to protect",
        [
          "Health information is among the most sensitive data there is. Many places have health privacy laws, such as HIPAA in the US, that limit how patient information can be used and shared, and healthcare organizations add their own policies. The details depend on where you are and your role, so follow your organization's rules and ask its privacy or compliance team when unsure.",
          "With AI, the key question is where the information goes. Using an unapproved tool with identifiable patient details can mean the data is stored or used outside the organization's control. Approved tools usually come with agreements and settings that limit retention, access and training. A free public chatbot generally has none of that for your clinic.",
          "Practical habits: use only tools your organization has approved for patient data; share the minimum needed; remove identifiers (names, dates of birth, record numbers, addresses, phone numbers, and details that could identify someone) when writing prompts that do not need them; never put patient data in personal accounts. Removing a name is not always enough, because rare conditions or unusual details can still point to one person.",
        ],
        "think",
      ),
      sort(
        "Fine to use, or stop and check first?",
        ["Generally fine", "Stop and check with privacy or compliance"],
        [
          ["Asking a public chatbot to explain what a term like 'hypertension' means in plain words", 0],
          ["Pasting a patient's full chart with name and record number into a free chatbot", 1],
          ["Drafting a letter template with placeholders like [PATIENT NAME]", 0],
          ["Uploading a photo of a patient's wound taken on your own phone to an AI app", 1],
          ["Using the hospital's approved tool, as policy allows, to summarize a note", 0],
          ["Sharing a recorded consult with a transcription tool nobody has vetted", 1],
        ],
        "General questions and templates carry little risk. Identifiable patient data goes only to approved tools, under your organization's rules.",
      ),
      makeover(
        "This prompt contains patient identifiers. Rewrite it so it still gets a useful draft but needs no identifiable information.",
        "Write a follow-up letter for Maria Gomez, born 4 May 1971, record 88231, who had a knee operation at Riverside Hospital on 3 June and lives at 12 Elm Street.",
        "Dear Maria Gomez of 12 Elm Street, following your operation at Riverside Hospital on 3 June...",
        "The improved prompt removes the name, date of birth, record number, address and exact dates and facility, uses placeholders such as [PATIENT NAME] and [DATE], asks for a general post-operative follow-up letter template with approved content supplied separately by the clinician, and notes that a clinician will review and personalize it.",
        "Swap every identifier for a placeholder, keep only what the letter needs, and say a clinician will review before it is sent.",
      ),
      chat(
        "Practice: ask the AI to help you write a short, friendly appointment reminder template for a clinic, using placeholders and no real patient data.",
        "The learner's message asks for a reminder template, uses placeholders (like [PATIENT NAME], [DATE]) or no real data, mentions a friendly or clear tone, and does not include identifiable patient details or ask the AI for medical advice.",
        "e.g. Write a short appointment reminder template for a clinic, with placeholders...",
        "Ask for a template, use [PATIENT NAME] and [DATE] placeholders, and add no real names or medical details.",
      ),
      quiz(
        "A colleague says: 'I removed the patient's name, so it's anonymous.' Why might that not be enough?",
        [
            "Removing a name is enough only if the tool promises it does not store anything",
            "Names are the only identifiers, so it is anonymous once the name is removed",
            "Dates, locations, record numbers or a rare condition can still point to one person",
        ],
        2,
        "Identification can come from combinations of details. Follow your organization's de-identification rules, and use approved tools for anything sensitive.",
      ),
      cel("Privacy Guardian", 30, "You protect patient information before you type, not after."),
    ]),
  ],
};

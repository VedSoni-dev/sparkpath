import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_3: Record<string, Lesson[]> = {
  "ai-in-marketing": [
    lesson("research-before-you-write", "Research before you write", 0, 10, [
      card(
        "AI is a fast reader, not a source of truth about your customers",
        [
          "Good marketing starts with research: who the audience is, what they are trying to get done, what words they use, and what competitors already say. AI is great at the reading part. Give it 200 survey comments, 50 product reviews or a transcript of a customer call and it can cluster themes, pull out repeated phrases and draft personas in minutes.",
          "The catch is what it does when you give it nothing. Ask a bare chatbot 'What do first-time home buyers care about?' and you get a plausible average of the internet, not your customers. It cannot know your market, and it may invent numbers or quotes to sound complete.",
          "The working rule: feed it real material (reviews, support tickets, survey text, sales call notes), ask it to quote the lines behind each theme, and treat anything without a source as a hypothesis to test, not a finding.",
        ],
        "think",
      ),
      compare(
        "Persona from memory vs persona from evidence",
        [
          "No source material",
          "Write a customer persona for our reusable water bottle brand, including what they care about and how often they buy.",
          "Persona: 'Eco Emma', 28-35, urban, cares about sustainability, buys a new bottle every 8 months, 72% say sustainability drives purchases. (The numbers are invented and nothing here comes from your customers.)",
        ],
        [
          "Grounded in 120 real reviews",
          "Below are 120 customer reviews (pasted). Group them into 4-5 themes. For each theme give a one-line description, the number of reviews that mention it, and two verbatim quotes. If a theme has fewer than 5 reviews, say so. Do not add facts that are not in the reviews.",
          "Themes: 1) Keeps drinks cold for a full workday (31 reviews). 'Still icy at 5pm.' 2) Lid leaks in a bag (22). 'Leaked on my laptop.' 3) Dents easily (14)... 4) Colors/gifting (9)... Theme 5 has only 3 reviews: too few to trust.",
        ],
        "Evidence in, quotes out. The second prompt gives you something you can verify against the source, and a leak complaint you can act on.",
      ),
      sort(
        "Where to trust AI in research, and where to verify",
        ["Good use of AI", "Verify before using"],
        [
          ["Clustering 300 pasted survey comments into themes", 0],
          ["Summarizing a competitor's public landing page copy you pasted in", 0],
          ["Drafting interview questions for customer calls", 0],
          ["Stating the size of the market for your product", 1],
          ["Quoting what 'customers say' when you gave it no customer data", 1],
          ["Reporting a competitor's current pricing from memory", 1],
        ],
        "AI is reliable on text you hand it and shaky on facts about the outside world. Anything that will become a claim needs a real source.",
      ),
      makeover(
        "Rewrite this research prompt so the output is usable by a marketing team, not just plausible.",
        "Tell me about our audience and what they want.",
        "Your audience is busy professionals aged 25-45 who value quality, convenience and great service. They want products that make life easier.",
        "The improved prompt supplies real source material (such as reviews, survey text or call notes), says what product or business it is about, asks for themes with counts and verbatim quotes, and tells the AI not to invent facts or to flag thin evidence.",
        "Paste real data, ask for themes plus quotes, and say what to do when evidence is thin.",
      ),
      quiz(
        "Your AI summary says 'customers hate the checkout.' What is the best next step?",
        [
          "Ask the AI for a sentiment score on the checkout and act if it comes back clearly negative",
          "Ask which comments support it, read them, and count how many there are out of the total",
          "Fix the biggest complaint in the summary this week, then see whether the complaints drop",
        ],
        1,
        "A summary is a lead. Check the quotes and the count, so you know whether it is 4 comments or 400 before spending a sprint on it.",
      ),
      cel("Evidence First", 30, "You use AI to read customer evidence faster, not to make it up."),
    ]),

    lesson("briefs-variants-and-testing", "Briefs, variants and testing", 1, 11, [
      card(
        "A brief in, many variants out, then let data choose",
        [
          "A creative brief says who the message is for, the single thing they should do or believe, the proof you have, the tone, and the constraints (character limits, banned claims, legal lines). AI turns a good brief into dozens of headline, subject-line or ad variants in seconds.",
          "Volume is not the win. The win is testing: an A/B test shows two versions to similar groups at the same time and compares a metric, such as click-through rate (CTR) or sign-ups. Variants that differ in one clear idea (price first vs benefit first) teach you something. Thirty near-identical rewordings teach you nothing.",
          "Before you read results, decide the metric and the sample you need. A test with 40 clicks per arm is mostly noise, and a 'winner' picked after peeking is often luck. AI can draft variants and even explain stats, but it cannot make a small sample big.",
        ],
        "think",
      ),
      compare(
        "Variants with a purpose",
        [
          "Vague ask",
          "Write 10 subject lines for our spring sale.",
          "1. Spring Into Savings! 2. Our Spring Sale Is Here 3. Don't Miss Our Spring Sale ... (Ten near-copies, no idea what each one tests.)",
        ],
        [
          "Brief plus test plan",
          "Audience: past customers who bought running shoes. Goal: click through to the sale page. Offer: 20% off, ends Sunday. Tone: friendly, no all-caps, no exclamation marks. Max 45 characters. Write 6 subject lines in 3 pairs; each pair tests one idea: (a) urgency vs benefit, (b) question vs statement, (c) offer-first vs product-first. Label each.",
          "Pair A. Urgency: 'Ends Sunday: 20% off your next pair'. Benefit: 'Fresh shoes for the spring miles'. Pair B... Each pair isolates one idea, so a result tells you what moved opens.",
        ],
        "Each variant should test one idea. Then the result is a lesson about your audience, not just a winner.",
      ),
      trace(
        "Setting up and reading a subject-line test",
        [
          ["user", "Draft two subject lines for Thursday's email and help me decide how to test them."],
          ["think", "List size is 6,000. Two arms of 3,000 each, same send time, random split. One metric chosen up front: click rate, because opens are distorted by mail privacy features."],
          ["call", "generate_variants{brief: 'running-shoe spring sale', pairs: 1, idea: 'urgency vs benefit'}"],
          ["result", "A: 'Ends Sunday: 20% off your next pair'   B: 'Fresh shoes for the spring miles'"],
          ["guard", "Check A and B against the brief: both under 45 characters, no banned claims, offer wording matches the real promo terms.", "A human or checklist verifies the offer terms before anything is sent."],
          ["result", "Day 3 results: A 3,000 sent, 84 clicks. B 3,000 sent, 96 clicks."],
          ["think", "That is 2.8% vs 3.2%, a gap of 12 clicks. With counts this small the difference could easily be chance."],
          ["final", "Not a clear winner. Keep both in rotation, run the same pair on the next send, and only call it if the gap holds up across repeats."],
        ],
        {
          at: 7,
          question: "B got 12 more clicks than A. What should you conclude?",
          options: [
            "B wins, switch everything to B",
            "The gap is small for this sample, so treat it as inconclusive and repeat the test",
            "A is broken, so delete it",
          ],
          answer: 1,
          explain: "Small differences on small counts are often noise. Repeat the test, or run it longer, before changing your strategy.",
        },
      ),
      quiz(
        "Which test design teaches you the most?",
        [
          "Two ads that differ in headline, image, offer and call to action all at once",
          "Two ads identical except for the headline",
          "Ten ads with slightly different punctuation",
        ],
        1,
        "Change one thing at a time so you know what caused the difference. Many changes at once make the result impossible to interpret.",
      ),
      sort(
        "Brief ingredient, or test discipline?",
        ["Belongs in the brief", "Test discipline"],
        [
          ["Who the audience is and what we want them to do", 0],
          ["Claims we are not allowed to make", 0],
          ["Pick the success metric before looking at results", 1],
          ["Split the audience randomly and run both versions at the same time", 1],
          ["Tone, length limits and brand words to avoid", 0],
          ["Do not stop the test the moment one version pulls ahead", 1],
        ],
        "The brief controls what AI writes. Test discipline controls whether you believe the results.",
      ),
      cel("Test Designer", 35, "You turn AI volume into real learning."),
    ]),

    lesson("brand-voice-and-consistency", "Brand voice and consistency", 2, 10, [
      card(
        "Voice is a spec, not a vibe",
        [
          "If three people use AI to write for the same brand with no shared guidance, you get three voices, or worse, the same generic 'unlock your potential' voice everyone else gets. A brand voice document fixes that: a few adjectives with do and don't examples, words you use and words you never use, and 3 to 5 real samples of writing you consider on-brand.",
          "Examples beat adjectives. 'Friendly but professional' means nothing to a model, but 'We say \"Let's fix it\", never \"We apologize for any inconvenience\"' is something it can copy. Paste the voice guide at the start of a session, or save it in a project or custom instruction so everyone starts from the same place.",
          "AI drifts. Over long chats it slides back to bland defaults, and it will cheerfully add superlatives, emojis or claims your brand never makes. Keep a short pre-publish checklist, and have a person read anything customer-facing.",
        ],
        "think",
        [
          { label: "Voice guide excerpt", text: "We sound like a helpful neighbor who knows bikes.\nDo: short sentences, plain words, 'you'.\nDon't: hype ('revolutionary'), jargon, exclamation marks.\nSay: 'Let's get you rolling.'  Never: 'Valued customer'." },
        ],
      ),
      compare(
        "Same task, with and without a voice guide",
        [
          "No guide",
          "Write a product description for our commuter bike helmet.",
          "Elevate your daily ride with our revolutionary commuter helmet! Experience unmatched comfort and style. Don't miss out!",
        ],
        [
          "Voice guide plus sample",
          "Use the voice guide and the two sample descriptions above. Write a 60-word description for the Loop commuter helmet. Facts to use only: 280 g, 14 vents, magnetic buckle, USB-rechargeable rear light. No superlatives, no exclamation marks.",
          "The Loop weighs 280 g, so you'll forget it's on. Fourteen vents keep your head cool on the way in, and the magnetic buckle clicks shut with one hand. The rear light charges over USB. Let's get you rolling.",
        ],
        "Give the model your rules, your real samples and the only facts it may use. It then sounds like you, and does not invent features.",
      ),
      makeover(
        "This prompt keeps producing off-brand copy. Rewrite it so the output matches a specific voice.",
        "Write a friendly email about our new coffee subscription.",
        "Hello valued customer! We are thrilled to announce an amazing new subscription that will revolutionize your mornings!!!",
        "The improved prompt includes specific voice rules or do/don't examples, at least one sample of on-brand writing, the real facts to use (price, delivery, what is included) and a length or format limit.",
        "Add 'say this, never that', paste a sample, and list the facts the AI is allowed to use.",
      ),
      sort(
        "On-brand check: keep it, or fix it?",
        ["Keep", "Fix before publishing"],
        [
          ["Uses the brand's usual short sentences and 'you'", 0],
          ["Includes a feature the product does not have", 1],
          ["Claims 'the best coffee in the world'", 1],
          ["Uses the brand's real prices and delivery terms", 0],
          ["Suddenly uses three emojis and 'Hey fam!' when the brand never does", 1],
          ["Matches the approved tagline exactly", 0],
        ],
        "Voice consistency and factual accuracy are separate checks. Models fail both, and both need a human before anything is published.",
      ),
      quiz(
        "A teammate asks AI for a long set of 20 social posts and the last ones sound generic. What is the best fix?",
        [
          "Ask for 40 posts instead, then keep the 20 that sound most like the brand and drop the rest",
          "Add a line saying 'keep the voice consistent through all 20 posts' and run it again",
          "Generate in smaller batches and restate the voice guide and a sample with each one",
        ],
        2,
        "Voice drifts over long outputs. Shorter batches with the guide restated keep the model anchored.",
      ),
      cel("Voice Keeper", 35, "You can make AI sound like your brand and not like everyone else's."),
    ]),

    lesson("measuring-what-worked", "Measuring what worked", 3, 11, [
      card(
        "Metrics tell you what happened. Judgment tells you why.",
        [
          "Marketing metrics each answer a different question. Click-through rate (CTR) is clicks divided by impressions. Conversion rate is conversions divided by visitors. Cost per acquisition (CPA) is spend divided by customers won. Return on ad spend (ROAS) is revenue divided by ad spend. Customer acquisition cost (CAC) adds the wider costs of winning a customer.",
          "AI can help here: it can write the spreadsheet formulas, explain a dashboard, or summarize a report. But it will also happily explain a random bump with a confident story. 'Sales rose because the new headline resonated' sounds great even when it was payday week. Correlation in a chart is not proof of cause.",
          "To show a campaign really caused results, you need a comparison: an A/B test, a holdout group that did not see the campaign, or a before/after with seasonality in mind. Give AI the raw numbers and ask it to check the math and list other possible explanations, not to declare a winner.",
        ],
        "think",
      ),
      quiz(
        "A campaign spent $2,000 and the ad platform reports $6,000 in attributed revenue. What is the ROAS?",
        [
          "3 (revenue divided by ad spend)",
          "0.33 (spend divided by revenue)",
          "4,000",
        ],
        0,
        "ROAS = revenue / ad spend = 6,000 / 2,000 = 3. Remember it is revenue, not profit, so margins and attribution still matter.",
      ),
      trace(
        "Asking AI to analyze a campaign report",
        [
          ["user", "Here is last month's export: spend and conversions by channel. Which channel should get more budget?"],
          ["call", "read_csv{file: 'march_channels.csv'}"],
          ["result", "Search: spend $3,000, 60 conversions. Social: spend $3,000, 30 conversions. Email: spend $500, 45 conversions."],
          ["think", "CPA: Search $50, Social $100, Email $11.11. Email looks cheapest, but its audience is existing customers, so many would have bought anyway."],
          ["final", "Draft answer: Email has the lowest CPA, so shift budget there.", "A fluent answer. But the model ignored who the email audience was."],
          ["human", "Analyst reply: Email goes to people who already buy from us. Cheap conversions, not necessarily new ones. Can we compare with a holdout group that got no email?"],
          ["think", "Fair challenge. CPA alone cannot separate new customers from ones who would have bought anyway."],
          ["final", "Revised: Search has the better CPA among channels that acquire new customers. Email's number is not comparable. To measure real lift, hold out 10% of the list next send and compare their purchases."],
        ],
        {
          at: 5,
          question: "Why is the 'email has the lowest CPA' conclusion shaky?",
          options: [
            "Email conversions come from existing customers, so some would have happened without the email",
            "Email spend is too small to count",
            "CPA is never a useful metric",
          ],
          answer: 0,
          explain: "Cheap does not mean caused. A holdout group tells you how many would have bought anyway.",
        },
      ),
      sort(
        "What can a report support, and what does it not prove?",
        ["Report can tell you", "Needs a test to prove"],
        [
          ["Which ad had the highest click-through rate this week", 0],
          ["Total spend and conversions by channel", 0],
          ["The new landing page caused the lift in sales", 1],
          ["The email campaign created sales that would not have happened anyway", 1],
          ["Cost per conversion by campaign", 0],
          ["Our brand awareness rose because of the video", 1],
        ],
        "Reports describe what happened. Causation needs a comparison group or a controlled test.",
      ),
      cel("Honest Analyst", 40, "You ask what caused the number, not just what the number was."),
    ]),

    lesson("ethics-disclosure-and-claims", "Ethics: disclosure and claims", 4, 10, [
      card(
        "Faster content makes mistakes travel faster",
        [
          "Three ethics questions come up the moment you use AI in marketing. First, claims: every statement about a product ('lasts 10 years', 'clinically proven', 'lowest price') must be true and provable, whoever or whatever wrote it. AI is fluent, not accurate, and will write convincing claims you cannot back up.",
          "Second, disclosure. In many places the rules say you must be clear when an endorsement or review is paid for or has a material connection. Fake reviews and made-up testimonials are deceptive no matter who generates them. Some platforms and regions also require labelling of AI-generated or altered images and ads, and political ads often have extra rules. Check current rules for your market and platform, and ask your legal or compliance team when unsure.",
          "Third, people and data. Do not paste customer personal data into tools your company has not approved. Be careful with lookalike deepfakes, imitation of real artists or voices, and targeting that exploits vulnerable groups. Accountability stays with the marketer: 'the AI wrote it' is not a defense.",
        ],
        "think",
      ),
      sort(
        "Okay, risky, or not acceptable?",
        ["Fine with review", "Needs approval first", "Do not do it"],
        [
          ["AI drafts product copy from the approved fact sheet; a person checks every claim", 0],
          ["AI-written 'customer testimonials' from people who never bought", 2],
          ["Health benefit claims for a supplement, drafted by AI", 1],
          ["An AI-generated lifestyle image, labelled if the platform or law requires it", 0],
          ["Pasting your full customer email list with names into a free public chatbot", 2],
          ["An AI-made ad with a lookalike of a celebrity, with no permission", 2],
          ["A paid influencer post that AI polished, with a clear 'ad' or 'paid partnership' label", 0],
        ],
        "Review catches honest mistakes. Regulated claims need legal or compliance sign-off. Fake endorsements and misuse of data are off the table.",
      ),
      trace(
        "Catching an unsupported claim before it ships",
        [
          ["user", "Draft a landing page headline and three bullets for our new protein powder."],
          ["call", "write_copy{product: 'Peak protein', fact_sheet: 'approved_facts.pdf'}"],
          ["result", "'The #1 protein for faster muscle growth. Clinically proven. 100% natural.'"],
          ["guard", "Claim check: compare each claim with approved_facts.pdf.", "A claims checklist is a guardrail, not an afterthought."],
          ["result", "Fact sheet says: 22 g protein per serving, 3 flavors, third-party tested for contaminants. No ranking, no clinical study, 'natural' not defined."],
          ["think", "Three claims have no support: '#1', 'clinically proven' and '100% natural'. Supplement claims are also regulated, so compliance needs to look."],
          ["human", "Marketer: Rewrite using only supported facts, and send the draft to compliance."],
          ["final", "'22 g of protein per serving. Three flavors. Third-party tested.' Sent to compliance with a note listing what was removed and why."],
        ],
        {
          at: 3,
          question: "The AI wrote 'clinically proven'. What should the check do first?",
          options: [
            "Keep it, since the AI sounded confident",
            "Match it against a source such as the fact sheet or study, and remove it if none exists",
            "Soften it to 'probably proven'",
          ],
          answer: 1,
          explain: "A claim needs evidence you can point to. Softening a claim you cannot support does not make it honest.",
        },
      ),
      quiz(
        "Your team wants AI to write 50 five-star product reviews to 'seed' a new listing. What is the right answer?",
        [
          "Do it only for the first few weeks, then replace them with real reviews as they come in",
          "Do not. Fake reviews deceive shoppers; ask real customers for reviews instead",
          "Do it, but label the page 'sample reviews' somewhere small so it is technically disclosed",
        ],
        1,
        "Fabricated reviews mislead shoppers and can break advertising rules and platform terms. Ask real buyers, and disclose any incentives.",
      ),
      cel("Trust Builder", 40, "You use AI to move faster without making claims you cannot back up."),
    ]),
  ],

  "ai-in-sales": [
    lesson("account-research-in-minutes", "Account research in minutes", 0, 10, [
      card(
        "Research is where AI saves the most time, and where it can embarrass you",
        [
          "Before a first call a rep wants to know: what the company does, who the buyer and champion might be, what changed recently (new funding, new product, a new executive), and what problem your product could plausibly solve for them. AI can pull this together from material you give it: the company's website text, a recent earnings call, a press release, a job posting, LinkedIn-style bios you paste in.",
          "The danger is the confident guess. Ask a model with no web access about 'Brightwell Logistics' and it may invent a headcount, a funding round or the wrong CEO. A rep who opens with a fact that is false looks careless, and a message based on a made-up trigger is worse than no message.",
          "Habits that work: give it source text and ask for a short brief with a source line for every fact; separate 'confirmed from sources' from 'my guess'; and treat anything personal about an individual as off limits unless it is public and professional. Time saved on reading should be spent on thinking about their problem.",
        ],
        "think",
      ),
      compare(
        "Account brief: guesses vs sourced facts",
        [
          "Name only",
          "Give me a research brief on Brightwell Logistics for a sales call.",
          "Brightwell Logistics is a mid-sized freight company with about 2,000 employees, recently raised a Series C, led by CEO Dana Whitfield. (None of this was provided, so every detail may be invented.)",
        ],
        [
          "Pasted sources",
          "Below are the Brightwell careers page, their latest press release and a product page (pasted). Write a 10-line brief: what they do, two recent changes, likely pain points related to warehouse scheduling, and 3 discovery questions. After each fact, name which pasted source it came from. Put anything not in the sources under 'Unverified guesses'.",
          "What they do: regional freight and warehousing (product page). Recent: opened a second distribution center (press release); hiring 6 dock schedulers (careers page). Possible pain: manual scheduling across two sites. Unverified guess: may be using spreadsheets. Questions: 1) How do you schedule dock slots today?...",
        ],
        "Sources in, source lines out. It is quick to verify, and the guesses are labelled so you do not present them as facts.",
      ),
      sort(
        "Safe to use in outreach, or verify first?",
        ["Safe if from a source", "Verify first", "Leave it alone"],
        [
          ["The company opened a second warehouse, per their own press release", 0],
          ["Headcount a chatbot gave from memory", 1],
          ["The prospect's recent public talk on supply chain topics", 0],
          ["A guess that they use competitor software, based on nothing", 1],
          ["Details about the prospect's family or health pulled from a social profile", 2],
          ["Job posting for a role your product supports", 0],
        ],
        "Use public, professional, sourced facts. Check anything that came from model memory, and skip personal details.",
      ),
      makeover(
        "Rewrite this research prompt so the brief is checkable and useful for a first call.",
        "Research this company for me.",
        "This company is a leader in its industry with a strong reputation for innovation and customer service.",
        "The improved prompt supplies source text or links content, defines the product being sold, asks for a short structured brief with recent changes, likely pain points and discovery questions, requires a source for each fact, and asks for guesses to be labelled.",
        "Paste sources, say what you sell, ask for a source after each fact, and label guesses.",
      ),
      quiz(
        "AI says your target account 'just raised a Series B.' You cannot find it in the sources you pasted. What do you do?",
        [
          "Phrase it softly in the email, such as 'I saw you may have raised', so a wrong guess costs little",
          "Ask the AI to name its source, and use the claim if it gives a specific article or date",
          "Treat it as unverified, check a reliable source, and leave it out if you cannot confirm",
        ],
        2,
        "A source named by the same model is not verification either. Confirm with a real source or drop the claim.",
      ),
      cel("Prepared Rep", 30, "You research fast and bring facts you can stand behind."),
    ]),

    lesson("outreach-that-sounds-like-you", "Outreach that sounds like you", 1, 10, [
      card(
        "Personalization means relevance, not a mail-merge with adjectives",
        [
          "Everyone can spot the AI email: 'I hope this email finds you well. I came across your impressive company...' Buyers receive dozens a week. Outreach that works is short, about them, and specific about why you are writing now and what is in it for them.",
          "Use AI as a drafting partner, not a copy machine. Give it three things: the real reason for reaching out (a trigger from your research), your value in one concrete line, and examples of how you actually write. Ask for two or three short versions, then edit them until they sound like you would say them out loud.",
          "Mind the rules. Bulk cold email has legal requirements that vary by country (commonly an honest sender identity and a way to opt out), and contacting people in the EU or UK involves data protection rules. Your company's policy and legal team decide what is allowed. And never let AI invent a mutual connection, a referral or a past conversation.",
        ],
        "think",
      ),
      compare(
        "Generic AI email vs grounded email",
        [
          "Generic prompt",
          "Write a cold email to a logistics operations manager about our scheduling software.",
          "Hi there, I hope this email finds you well! I came across your impressive company and wanted to reach out. Our cutting-edge platform revolutionizes scheduling. Would you be open to a quick call?",
        ],
        [
          "Trigger, value and my voice",
          "Write 2 versions of a cold email under 80 words to Priya, ops manager at Brightwell. Trigger (from their press release): a second distribution center opened in March. Our value: customers like Harbor Freight Co cut dock wait times by 18% (use only this stat). Ask: a 15-minute call. My style: plain, no exclamation marks, no 'I hope this finds you well'. Sample of my writing: 'Short version: we fix dock scheduling. Worth a look?'",
          "Priya, congrats on the second distribution center. Two sites usually means dock schedules start living in separate spreadsheets. Harbor Freight Co cut dock wait times 18% with us. Worth 15 minutes next week? (Version B is shorter, with a question as the opener.)",
        ],
        "A real trigger, one true proof point and your own voice. The first email could be sent to anyone, the second only to Priya.",
      ),
      makeover(
        "Rewrite this outreach prompt so the draft is specific, short and not obviously AI.",
        "Write a sales email to a prospect.",
        "Dear Sir/Madam, I hope you are doing well. I am reaching out to introduce our innovative, industry-leading solution. Please let me know if you would like to schedule a call.",
        "The improved prompt names the prospect's role or company, includes a specific trigger or reason for writing, one real proof point or benefit, a single clear ask, a word limit and examples or rules for the sender's voice.",
        "Add the why-now, one proof point, one ask, a word limit and how you really write.",
      ),
      sort(
        "Edit it out or keep it in?",
        ["Keep", "Cut or fix"],
        [
          ["A specific trigger from the prospect's own announcement", 0],
          ["'I hope this email finds you well'", 1],
          ["A claim that 'we saved a similar client 40%' with no real client", 1],
          ["One clear question at the end", 0],
          ["'I loved your recent post' when you never read it", 1],
          ["Your name, company and an unsubscribe or opt-out line where required", 0],
        ],
        "Honest, specific and easy to answer wins. Anything invented, flattery you cannot back up, or filler should go.",
      ),
      quiz(
        "Your outbound tool can send 500 AI-personalized emails an hour. Which choice protects your reputation best?",
        [
          "Send all 500 an hour, since the AI personalizes each one and the volume gets you replies faster",
          "Send fewer, spot-check a sample for invented details, and follow your opt-out and consent rules",
          "Skip personalization and send one reviewed template, since that removes the risk of invented details",
        ],
        1,
        "One bad email with a wrong fact costs you a deal. Sampling output and respecting opt-outs keeps trust and legal exposure in check.",
      ),
      cel("Real Voice", 35, "Your outreach sounds like a person who did their homework."),
    ]),

    lesson("call-prep-and-follow-up", "Call prep and follow-up", 2, 11, [
      card(
        "Before the call and after it, AI handles the paperwork",
        [
          "Strong reps prepare a one-page call plan: the goal of the call, 3 discovery questions, likely objections and answers, and the next step to ask for. After the call comes the work most reps dislike: notes, a recap email, CRM updates and an internal handoff. Both are text, which is why AI helps.",
          "Many teams record calls with a note-taking or conversation-intelligence tool that produces a transcript and a summary. Handle consent: recording rules differ by place, and in many places you must tell people and get agreement. Ask your company which tool is approved, and do not paste customer calls into unapproved chatbots.",
          "AI summaries can quietly distort. It may turn 'we might look at this next year' into 'budget approved', credit a decision to the wrong person or invent a next step. Always check the summary against the transcript for the four things that matter: who decides, what the timeline is, what the budget is and what was agreed.",
        ],
        "think",
      ),
      trace(
        "From call transcript to follow-up email",
        [
          ["user", "Here is the transcript of my call with Brightwell. Draft a recap email and list the next steps."],
          ["call", "summarize_call{transcript: 'brightwell_call_0312.txt'}"],
          ["result", "Summary: Priya (Ops) confirmed budget approved and a go-live target of June. Next step: send proposal Friday."],
          ["think", "Cross-check against the transcript. Priya said: 'Finance will look at this next quarter, no budget yet.' And 'We would love a pilot in June, if it gets approved.'", "The summary changed 'if it gets approved' into 'approved'. This is the typical failure."],
          ["guard", "Check four things in the transcript: decision maker, timeline, budget, agreed next step.", "A short checklist catches the distortions that matter."],
          ["result", "Corrected: budget NOT approved; Finance review next quarter. Priya is the champion, not the decision maker. Next step: send a one-page pilot proposal Friday."],
          ["human", "Rep reviews the draft recap email, softens one line, and sends it."],
          ["final", "Recap email sent. CRM updated with 'budget: pending Finance review' instead of 'approved'. Forecast stays honest."],
        ],
        {
          at: 4,
          question: "The summary says 'budget approved' but the transcript says 'if it gets approved'. What should the rep do?",
          options: [
            "Trust the summary, since it is faster",
            "Fix it from the transcript before it goes into the recap or CRM",
            "Delete the summary and skip the recap",
          ],
          answer: 1,
          explain: "A wrong 'approved' flows into the forecast, the manager's plans and the customer email. Check summary claims against the source.",
        },
      ),
      sort(
        "Before the call, or after the call?",
        ["Before the call", "After the call"],
        [
          ["Draft 3 discovery questions from the account brief", 0],
          ["Turn the transcript into a recap email", 1],
          ["Predict likely objections and rehearse replies", 0],
          ["Update the CRM next-step and close date", 1],
          ["Write the internal handoff note for solutions engineering", 1],
          ["Create a one-page call plan with a goal", 0],
        ],
        "Prep makes the call better. Follow-up makes sure what was said gets recorded accurately and acted on.",
      ),
      quiz(
        "Before using a transcription tool on customer calls, what should you confirm first?",
        [
          "That its summaries are accurate on a few of your own calls, since a bad summary is the main risk",
          "That it is company-approved and that the consent rules for everyone on the call are met",
          "That it integrates with your CRM so call notes land in the right account without extra typing",
        ],
        1,
        "Recording laws and customer expectations differ by location. Use approved tools and get the required consent.",
      ),
      cel("Closer's Memory", 35, "You turn calls into accurate follow-up, fast."),
    ]),

    lesson("keeping-the-crm-honest", "Keeping the CRM honest", 3, 10, [
      card(
        "A CRM is only as good as what reps put into it",
        [
          "A CRM (customer relationship management system) holds accounts, contacts, deals, stages, amounts, close dates and notes. The forecast, the manager's coaching and tomorrow's follow-up all depend on that data being true. Reps hate updating it, so the data is often late, empty or optimistic.",
          "AI helps in three ways: drafting notes from calls and emails, suggesting field values (next step, stage), and spotting problems such as a deal with no activity for 45 days, a close date in the past, or an amount that doesn't match the proposal. Many CRMs now ship such assistants, and the underlying idea is the same wherever you meet it.",
          "The risk is automation that writes wrong data at scale. A model that sets stage to 'Negotiation' because the customer said 'thanks' pollutes every report. The rule: AI proposes, the rep confirms, and changes to stage, amount and close date need a human click and a log of what changed.",
        ],
        "think",
      ),
      sort(
        "Let AI do it, propose it, or leave it to the rep?",
        ["AI can do automatically", "AI proposes, rep confirms", "Rep decides"],
        [
          ["Log that an email was sent and when", 0],
          ["Draft the call notes from the transcript", 1],
          ["Move the deal from Discovery to Proposal", 1],
          ["Decide the customer is really going to buy this quarter", 2],
          ["Flag deals with no activity in 30 days", 0],
          ["Change the deal amount after a pricing discussion", 1],
        ],
        "Logging facts is low risk. Judgments about stage, value and likelihood to close need a person's confirmation.",
      ),
      trace(
        "An assistant cleans up a pipeline before the forecast call",
        [
          ["user", "Check my open deals and tell me what needs fixing before Monday's forecast."],
          ["call", "crm.query{owner: 'me', status: 'open', fields: [stage, amount, close_date, last_activity]}"],
          ["result", "14 deals. 3 have close dates in the past. 2 have no activity for 40+ days. 1 deal shows $0 amount in Proposal stage."],
          ["think", "Fixing these means changing close dates and amounts. Those drive the forecast, so I should propose, not write."],
          ["call", "crm.propose_updates{deals: 6}   (drafts only, nothing saved)"],
          ["human", "Rep reviews: moves two close dates, marks one deal 'closed lost' after confirming with the customer, adds the real amount to the $0 deal.", "The rep has context the system lacks, like a champion who left the company."],
          ["call", "crm.apply{approved: 4 changes}   audit log: who, what, old value, new value"],
          ["final", "Pipeline cleaned. 4 changes applied by the rep, 2 deals queued for a call. Forecast now matches reality, which is lower but trustworthy."],
        ],
        {
          at: 4,
          question: "The assistant is about to change close dates and amounts. What is the best design?",
          options: [
            "Save changes automatically to save the rep time",
            "Draft proposals and wait for the rep to approve, and keep a log of the changes",
            "Never touch the CRM with AI",
          ],
          answer: 1,
          explain: "Propose and confirm keeps the speed benefit while a person owns the numbers. The log lets you audit and undo.",
        },
      ),
      quiz(
        "Why is an optimistic CRM worse than an incomplete one?",
        [
          "It makes reps look better than they are, which hurts team trust more than it hurts the forecast",
          "It is not worse; an optimistic pipeline motivates the team, and a gap can be filled in later",
          "It makes the forecast wrong later and drives bad hiring, quota and inventory decisions",
        ],
        2,
        "Decisions across the company rely on the pipeline. Inflated numbers cause real costs when the deals do not close.",
      ),
      compare(
        "Notes that help vs notes that harm",
        [
          "Auto-summary, unchecked",
          "Summarize this call into CRM notes.",
          "Customer very interested. Likely to close this quarter. Competitor not a concern.",
        ],
        [
          "Structured and quoted",
          "From this transcript write CRM notes with: attendees, pain points (quote), decision process, budget status, competitors mentioned, risks, next step with owner and date. If the transcript does not say, write 'not discussed'.",
          "Attendees: Priya (Ops), Marco (IT). Pain: 'Dock slots live in three spreadsheets.' Decision: Finance review next quarter. Budget: not approved. Competitors: not discussed. Risk: champion has no budget authority. Next step: Rep sends pilot proposal Fri 3/15.",
        ],
        "'Not discussed' is honest data. A confident vibe is not a note. Structured fields can be reported on, vibes cannot.",
      ),
      cel("Clean Pipeline", 35, "You let AI do the typing while you own the truth."),
    ]),

    lesson("where-ai-hurts-deals", "Where AI hurts deals", 4, 10, [
      card(
        "The ways AI loses deals are mostly about trust",
        [
          "Buyers decide partly on whether they trust the person selling to them. AI can quietly spend that trust: a hallucinated fact about their company, a fake-personal message, a promise about a feature that does not exist, or a chatbot that cannot hand off to a human.",
          "Common failure patterns: invented case studies and statistics; over-promising on product capabilities or roadmap in a drafted reply; a lookalike-personalized message sent at huge volume that gets your domain flagged as spam; pasting confidential customer or deal details into an unapproved tool; and relying on an AI score to decide who deserves attention, which can bury good buyers the model has no signal on.",
          "The fix is a short policy and a few habits: only claim what's in approved materials, have a human own every message and every promise, keep customer data in approved systems, and tell buyers when they are talking to an automated assistant if your rules or the law require it. Speed is useful; accuracy and honesty close deals.",
        ],
        "think",
      ),
      compare(
        "Answering a security questionnaire",
        [
          "AI answers from memory",
          "Fill in this customer security questionnaire for our product. Question 14: Is data encrypted at rest and in transit? Do you hold SOC 2 certification?",
          "Yes, all data is encrypted at rest and in transit, and we are SOC 2 Type II certified. (The model guessed. Your company may not hold that certification.)",
        ],
        [
          "AI limited to approved answers",
          "Using only the approved security answers document below, draft a response to Question 14. If the document does not clearly answer it, write 'Needs security team review' instead of answering.",
          "Needs security team review. The approved answers cover encryption in transit; they do not state certification status. Routed to the security team to confirm before reply.",
        ],
        "A made-up compliance claim can end a deal and create legal exposure. Restrict AI to approved sources and let it say 'I don't know'.",
      ),
      sort(
        "Fine to automate, or needs a human?",
        ["Fine to automate", "Needs a human"],
        [
          ["Drafting a meeting-confirmation email with the time and link", 0],
          ["Promising a custom feature on a delivery date", 1],
          ["Quoting a discount outside the approved price list", 1],
          ["Summarizing a long RFP into a checklist of requirements", 0],
          ["Replying to a complaint from an upset customer", 1],
          ["Answering legal terms or contract changes", 1],
        ],
        "Anything that makes a promise, quotes money or touches contracts, security or a relationship in trouble needs a person.",
      ),
      chat(
        "Tell the AI about a selling situation where using AI could backfire (for example sending 1,000 personalized emails, or letting a bot answer pricing questions) and ask what safeguards you should add.",
        "The learner describes a concrete sales situation and asks for safeguards or risks. A good answer should mention at least one of: human review, only using approved facts, privacy or consent, or disclosure to the buyer.",
        "Our team wants a chatbot on our website to answer pricing and discount questions. What could go wrong, and what rules should we set?",
        "Name the task, then ask what could go wrong and which checks to add.",
      ),
      quiz(
        "A prospect asks if your product integrates with their billing system. The AI drafts 'Yes, fully supported.' You are not sure. What should you do?",
        [
          "Send it, then ask product to confirm and send a correction if the answer turns out to be no",
          "Soften it to 'Yes, we expect this to work with most billing systems' and send it today",
          "Check with product or solutions engineering and answer from confirmed information",
        ],
        2,
        "An unconfirmed promise becomes a broken commitment. Confirm with the right team before replying.",
      ),
      cel("Trusted Seller", 40, "You use AI to sell faster without spending the trust that wins deals."),
    ]),
  ],
};

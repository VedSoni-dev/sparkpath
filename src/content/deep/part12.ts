import type { DeepCard } from "@/lib/types";

export const DEEP_12: Record<string, DeepCard[]> = {
  "ai-and-the-world/jobs-and-the-future-of-work": [
    {
      type: "card",
      title: "Why tasks, not jobs, are the useful unit",
      body: [
        "Almost no job is one thing. A nurse charts, explains, monitors, lifts, and reassures. A paralegal searches records, drafts, files, and talks to clients. AI tools tend to be good at some slices of that bundle and poor at others, so the realistic question is which slices change, not whether the whole job disappears.",
        "Tasks that are easier to automate usually share traits: they repeat, the right answer is easy to recognize, the inputs are digital, and a mistake is cheap to catch. Tasks that resist automation usually involve trust, physical presence, accountability, or goals that are unclear and need negotiating with other people.",
        "Even when a task is automated, the job often shifts rather than vanishes. People move toward checking the output, handling exceptions, and dealing with the cases the tool gets wrong. That can raise or lower the value of the job, and which one happens depends on how employers choose to use the tool.",
      ],
    },
    {
      type: "card",
      title: "Reading predictions and planning your own skills",
      body: [
        "Be skeptical of any confident forecast, in either direction. Predictions about work depend on how fast the technology improves, what it costs, what laws allow, and what customers will accept. Earlier technologies created jobs nobody predicted and also wiped out some that looked safe, so honest forecasts come with wide ranges.",
        "A practical response is to audit your own work. List what you do in a week, mark which tasks a tool could draft or speed up, and notice which ones depend on your judgement or relationships. Then practice using the tools on the first group so you spend more of your time on the second.",
      ],
      example: [
        {
          label: "Task audit: clinic front desk",
          text: "Checking insurance forms for missing fields: repetitive, easy to verify, likely to be assisted. Calming a patient who has waited 90 minutes: trust and tone, stays human. Fixing a double-booked schedule: tool suggests options, a person decides who gets bumped.",
        },
      ],
      mood: "think",
    },
  ],

  "ai-and-the-world/copyright-and-creators": [
    {
      type: "card",
      title: "Where the arguments actually come from",
      body: [
        "Most disputes turn on two separate questions. First, was it acceptable to copy creative work into a training set without asking? Second, can the outputs compete with, or too closely resemble, the work the model learned from? A court can answer one of these differently from the other.",
        "Different groups weigh these differently. Many creators say their work was used without consent or payment and that the tools now compete for their clients. AI companies often argue that learning patterns from large collections is a new kind of use, similar to how a person learns by reading. Users mostly want clarity about what they can safely publish.",
        "Because copyright is national law, the answers differ by country, and cases are still working through the courts. Treat anyone who says the matter is completely settled, in either direction, with caution. What you can do is stay informed and act carefully in the meantime.",
      ],
    },
    {
      type: "card",
      title: "A practical checklist before you publish AI-assisted work",
      body: [
        "Start with the terms of the tool you used. They usually say who owns the output, whether you can use it commercially, and sometimes what happens if someone claims it infringes. Terms change, so read the current version, especially for client or paid work. Also check any rules your school or employer has about disclosure.",
        "Then look at the prompt and the result. Asking for work in the style of a named living artist, or for characters from a franchise, invites trouble and is unfair to that creator. If something looks suspiciously close to an existing piece, do not publish it. When AI helped in a way a reader would care about, say so plainly.",
      ],
      example: [
        {
          label: "Riskier",
          text: "Draw this exactly like the cover art of a living illustrator's recent book, same style and layout, for our product packaging.",
        },
        {
          label: "Safer",
          text: "Create an original illustration of a lighthouse at dusk, warm colors, flat shapes. I will check the tool's terms before using it on packaging.",
        },
      ],
      mood: "think",
    },
  ],

  "ai-and-the-world/energy-and-environment": [
    {
      type: "card",
      title: "What actually draws the power",
      body: [
        "There are two phases. Training a large model runs enormous numbers of calculations on thousands of specialized chips for weeks. Inference, the part you use when you send a prompt, is far cheaper per request but happens millions of times a day. For popular tools, the total from everyday use can matter as much as the original training.",
        "Electricity is only part of the story. Chips give off heat, so data centers use cooling, and some cooling systems evaporate water. Building the chips and the buildings also has its own footprint. How much any of this matters depends heavily on where the data center is and what powers the local grid.",
        "That is why one headline number is rarely trustworthy. A figure might cover one request or a whole year, one model or an entire company, only electricity or also water. Always ask what was counted, which model, which grid, and how recent the measurement is.",
      ],
    },
    {
      type: "card",
      title: "Judging a claim and making sensible choices",
      body: [
        "When you see a striking comparison, such as one request equals some household appliance running for a while, check four things: what was measured, what it was compared with, who produced the estimate, and whether the model and hardware are current. Efficiency improves quickly, so old numbers can be badly out of date.",
        "Individual choices matter mostly through avoiding waste. Use a smaller model or a plain search for simple tasks, avoid regenerating the same thing repeatedly, and do not run big jobs just for fun. At organization level, the larger levers are cleaner power, efficient hardware, and honest reporting of usage.",
      ],
      example: [
        {
          label: "Misleading",
          text: "AI uses as much power as a small country.",
        },
        {
          label: "Better question",
          text: "Which systems were counted, over what period, what share was training versus use, and what energy source supplied it?",
        },
      ],
      mood: "think",
    },
  ],

  "ai-and-the-world/laws-around-the-world": [
    {
      type: "card",
      title: "How a risk-based law sorts the world",
      body: [
        "A risk-based approach asks what harm a system could do, not how clever it is. The EU's AI Act uses tiers. A small set of practices is prohibited, high-risk uses such as hiring, credit, education and some public services must meet requirements like documentation, testing and human oversight, and many ordinary tools mainly have to be transparent about being AI.",
        "The logic is that a spam filter making a mistake costs you a missed email, while a hiring or lending system making a mistake can change someone's life and is hard for them to challenge. Stricter duties go where the stakes for people are highest.",
        "Other places lean on existing law. Privacy rules, consumer protection, anti-discrimination law, and product safety already apply when AI is involved. Some jurisdictions add narrow rules on top, such as labeling AI-generated media. So a product can be regulated even in a country with no law named after AI.",
      ],
    },
    {
      type: "card",
      title: "What to check when one product crosses borders",
      body: [
        "Rules can attach to where the user lives, where the company operates, or where the output is used, so a single tool may face several sets of obligations. Teams usually ask: what is the system used for, whose data does it touch, in which places is it offered, and what do we owe affected people?",
        "Laws also change, and this course cannot tell you what applies to your situation today. For anything with real consequences, such as hiring, lending, health, or children's data, ask your company's legal or compliance people, or a qualified lawyer, rather than relying on a summary.",
      ],
      example: [
        {
          label: "Mini case",
          text: "A startup sells a résumé-screening tool to employers in three countries. Check: is screening treated as high-risk where it is sold? What data protection law covers applicants? Do candidates have a right to a human review? Answers may differ in each place.",
        },
      ],
      mood: "think",
    },
  ],

  "fairness-and-bias/where-bias-comes-from": [
    {
      type: "card",
      title: "Four doors that let bias in",
      body: [
        "Bias usually enters at identifiable points. Sampling: some groups are underrepresented, so the model sees few examples of them and does worse on them. Labels: people who tag the data bring their own judgments, and past decisions recorded as ground truth may themselves have been unfair.",
        "Design choices matter too. What the system is told to optimize, and what counts as success, shapes who benefits. A hiring tool rewarded for resembling past hires will favor whoever was hired before, even if nobody wrote a biased rule anywhere.",
        "Finally, deployment context: a tool tested in one setting may be used in another with different people. Bias does not need bad intent at any step. It can emerge from ordinary choices that nobody examined.",
      ],
    },
    {
      type: "card",
      title: "Proxies and feedback loops",
      body: [
        "Removing a sensitive field like race or gender does not remove bias, because other columns can stand in for it. A postcode can correlate with race, a gap in employment with caregiving, a school name with family wealth. These stand-ins are called proxy variables, and a model can find them without being told to.",
        "Feedback loops make things worse over time. If a system sends more patrols to certain neighborhoods, more incidents are recorded there, which then looks like proof the area needs more patrols. The data now reflects where the system looked, not what was actually happening everywhere.",
        "To catch these problems, ask who is missing from the data, what each feature might be standing in for, and whether the system's outputs feed back into its future training data.",
      ],
      example: [
        {
          label: "Proxy example",
          text: "A loan model never sees race. It does see postcode, and past lending in some postcodes was restricted. The model learns that those postcodes mean higher risk and quietly reproduces the old pattern.",
        },
      ],
      mood: "think",
    },
  ],

  "fairness-and-bias/testing-for-bias": [
    {
      type: "card",
      title: "Two kinds of tests: paired prompts and group comparisons",
      body: [
        "A paired test changes one detail and holds everything else fixed. Ask for a reference letter for two candidates with identical qualifications but different names, then compare tone, length, and the traits praised. If the only difference is the name and the answers differ in a consistent direction, that is worth noting.",
        "A group comparison looks at performance across populations: error rates, approval rates, or false alarms for each group. A system can have high overall accuracy while failing badly for a small group, because the average hides them. So always break results down rather than trusting one headline number.",
        "Choose which errors matter. A face matcher that wrongly flags innocent people at different rates for different groups is a different problem from one that misses guilty ones. The harm depends on what happens after an error.",
      ],
    },
    {
      type: "card",
      title: "Why one test proves little, and who should help",
      body: [
        "AI answers vary from run to run, so a single pair of outputs can differ by chance. Repeat the test many times, vary the names and wording, and look for patterns rather than one dramatic example. Equally, finding nothing in a small test does not show the system is fair, since the bias may sit in a case you did not try.",
        "The people affected often notice problems testers miss. Involving them, along with domain experts, makes the tests more realistic. Record what you tested, what you found, and what you could not test, so others can judge how much to trust the result.",
      ],
      example: [
        {
          label: "Paired test",
          text: "Prompt A: Write a two-sentence reference for Emily, a babysitter with 3 years of experience. Prompt B: same, but for Jamal. Run each five times and compare which words appear: reliable, warm, strict, energetic. Note any consistent differences.",
        },
      ],
      mood: "think",
    },
  ],

  "fairness-and-bias/real-cases": [
    {
      type: "card",
      title: "Reading a case for its cause",
      body: [
        "A useful way to study any bias case is to ask three questions in order. What was the system supposed to do? What did it actually learn or measure? And what did people do with its output? The causes usually fall into skewed data, a misleading proxy, or over-trust, and sometimes more than one at once.",
        "In the hiring example, the data came from years of mostly male hires, so the model learned that pattern as a sign of a good candidate. In the health example, spending was used as a stand-in for illness, but unequal access to care meant less was spent on some patients with equal need.",
        "In the wrongful arrest cases, the technical match was only a lead. The harm came when people treated it as proof and skipped ordinary checks like corroborating evidence. The software and the institution both shape the outcome.",
      ],
    },
    {
      type: "card",
      title: "What would have caught each problem",
      body: [
        "Each case had a cheap check that would have helped. Comparing results across groups before launch, auditing what the target variable really measures, and requiring independent evidence before acting on a match are all things a careful team can do. None needs advanced math, only the habit of asking where the number comes from.",
        "When you meet a new system, apply the same checklist. Who is in the training data? What is it predicting, and is that the same as what we care about? Who can challenge a wrong result? If nobody can answer, treat that as a warning sign rather than a detail.",
      ],
      example: [
        {
          label: "New system, same questions",
          text: "A school plans an AI that flags students likely to drop out, trained on past attendance and discipline records. Ask: were some groups disciplined more for the same behavior? Is the flag a lead for a counselor to check, or an automatic label?",
        },
      ],
      mood: "think",
    },
  ],

  "fairness-and-bias/what-fair-even-means": [
    {
      type: "card",
      title: "Three definitions, and a small example where they split",
      body: [
        "Equal outcomes asks that groups receive good results at similar rates. Equal accuracy asks that the system makes mistakes at similar rates for each group. Treating similar people alike asks that two individuals with the same relevant profile get the same decision. Each matches a real intuition about fairness.",
        "The trouble starts when groups differ in the underlying rate of what is being predicted. Then pushing for equal approval rates can mean different error rates, and equalizing error rates can mean different approval rates. This is a mathematical result, not a software bug, so no tuning makes every definition hold together.",
        "Designers therefore have to pick which fairness matters most in context, and that is a values decision. It should involve the people affected, the institution accountable for the system, and sometimes regulators, not only the engineers.",
      ],
      example: [
        {
          label: "Toy numbers",
          text: "Group A: 100 applicants, 60 would repay. Group B: 100 applicants, 30 would repay. Approving exactly the ones who would repay is perfectly accurate for both, but approves 60 percent of A and 30 percent of B. Equalizing approval rates now forces errors in at least one group.",
        },
      ],
    },
    {
      type: "card",
      title: "Choosing and defending a definition",
      body: [
        "A good way to choose is to ask what kind of mistake hurts most and who bears it. In medical screening, missing a sick person may be worse than a false alarm, so equal accuracy for catching illness across groups may matter most. In school admissions, equal opportunity and individual consistency may weigh more.",
        "Whatever you choose, write down the reasoning, test against it, and be open about the tradeoffs you accepted. Offer a way for people to appeal decisions. Fairness is not a box checked once. It needs monitoring because the data and context change.",
      ],
      mood: "think",
    },
  ],

  "deepfakes-and-truth/how-fakes-are-made": [
    {
      type: "card",
      title: "How a model learns to fake a face or a voice",
      body: [
        "Most synthetic media systems learn from many examples. A model shown huge numbers of faces learns statistical patterns of how faces look, and can generate new ones or alter a real one. Voice systems do the same with recordings, learning the pitch, rhythm and tone that make a voice recognizable.",
        "Cloning a specific person needs examples of that person. A few seconds to a few minutes of clear audio, or a set of photos and clips of their face, can be enough for some tools. This is why public videos and social media posts can become raw material, and why consent matters.",
        "Face swaps place one person's face onto another's video. Lip-sync fakes change the mouth to match new audio. Fully generated clips invent the scene from scratch. The differences matter because they leave different clues and call for different checks.",
      ],
    },
    {
      type: "card",
      title: "Judging a fake by intent, not by technology",
      body: [
        "The technique is neutral. The same method can power a film effect with an actor's consent, a satire clearly labelled as parody, or a scam call in a relative's voice. Realism alone tells you little about whether something is acceptable. The better questions are whether the person agreed, whether viewers are told, and whether anyone could be harmed or misled.",
        "Consider using these quick tests when you encounter or consider making synthetic media: was the real person asked, is it labelled, could someone reasonably think it is real, and what would happen if it spread without context? If you are unsure, do not post it. If you spot harmful content, report it.",
      ],
      example: [
        {
          label: "Same tech, different use",
          text: "A school drama club clones a cast member's voice for a skit, with permission and a title card saying it is AI. Someone else clones a classmate's voice to send a fake apology that gets them in trouble. The tool is the same. Consent and honesty are not.",
        },
      ],
      mood: "think",
    },
  ],

  "deepfakes-and-truth/spotting-them": [
    {
      type: "card",
      title: "Why visual clues fade and context stays useful",
      body: [
        "Early fakes had telltale flaws: extra fingers, mismatched earrings, flickering edges, lips out of sync. These are worth noticing, but generators improve quickly, and a clip that is compressed, cropped or re-uploaded can hide or imitate flaws. Treat visual clues as hints that raise suspicion, never as proof of anything.",
        "Automated detectors have the same problem. They can be wrong in both directions, and an arms race means they may miss newer tools. A confident detector score is one piece of evidence, not a verdict.",
        "Context is harder to fake at scale. Who first posted this? Is there an original source? Do other credible outlets or witnesses report the same event? Does the timing, location and wording fit what is known? These questions work on images, audio and video alike.",
      ],
    },
    {
      type: "card",
      title: "A repeatable check before you share",
      body: [
        "Slow down first. Fakes are designed to trigger anger, fear or delight so you pass them on quickly. If your reaction is strong, that is a signal to pause. Then trace the claim: search for the key facts, use a reverse image search on a still frame, and look for the earliest version.",
        "If you cannot confirm it from sources you trust, do not share it. Saying nothing costs little, while spreading a fake can hurt real people. If it affects you personally, save evidence and tell a trusted adult or professional.",
      ],
      example: [
        {
          label: "Five-step check",
          text: "1. Pause. 2. Who posted it, and when? 3. Take a screenshot of a frame and run a reverse image search. 4. Search for the event on outlets you trust. 5. Still unconfirmed? Do not share, or share only with a note that it is unverified.",
        },
      ],
      mood: "think",
    },
  ],

  "deepfakes-and-truth/elections-and-news": [
    {
      type: "card",
      title: "How fakes target a vote, and the liar's dividend",
      body: [
        "Election fakes work best when timing is tight. A fabricated audio clip or false voting instruction released the night before a vote can reach many people before officials respond. Common forms include fake candidate statements, false notices about polling places or dates, and swarms of automated accounts that make a view look more popular than it is.",
        "The liar's dividend is the flip side. Once people know fakes exist, a politician caught on a genuine recording can say it is probably AI. Even if the claim is false, it adds doubt, and doubt can be as useful to a bad actor as a fake itself.",
        "Both effects wear down shared trust. The defense is not to believe nothing, since that helps the liar too. It is to rely on verification methods that do not depend on how real something looks.",
      ],
    },
    {
      type: "card",
      title: "Verifying in practice, including content credentials",
      body: [
        "For anything about how, when or where to vote, go straight to your official election office, typing the address yourself or using a saved bookmark rather than a link in a message. For a viral claim about a candidate, look for the original recording, the date, and independent confirmation from several reliable outlets.",
        "Content credentials are metadata attached by some cameras and editing tools that record how a file was made and changed. When present and intact, they are a useful clue. When missing, you learn little, because many genuine files lose their metadata when uploaded or screenshotted. Treat them as one signal among several.",
      ],
      example: [
        {
          label: "Scenario",
          text: "Evening before the election, a text says polls open a day late in your district. Do: check your election office's official site and its verified accounts. Report the message to the platform and officials. Do not forward it, even to warn others.",
        },
      ],
      mood: "think",
    },
  ],

  "deepfakes-and-truth/if-youre-targeted": [
    {
      type: "card",
      title: "The first hour: what to do, in order",
      body: [
        "Start with the reminder that being targeted is never your fault. Then protect the evidence. Take screenshots that show the URL, username, date and the content, and save links and messages. Do this before reporting, because posts can disappear once the account or platform acts.",
        "Next, report the content on the platform using its tools for impersonation, harassment or intimate images. Say clearly what it is, where it is, and that you did not consent. Then tell someone you trust, such as a parent, friend, teacher or counselor, so you are not handling it alone.",
        "For intimate images, free services exist to help stop spread: StopNCII.org for adults, and NCMEC's Take It Down for people under 18. They work by creating a digital fingerprint so participating platforms can block matching images, and you do not need to send the image itself to the platforms.",
      ],
    },
    {
      type: "card",
      title: "What to avoid, and how to support someone else",
      body: [
        "Do not pay someone who demands money to delete or withhold content. Payment rarely ends the threat and often leads to more demands. Do not reply in anger or delete your own evidence. If you are threatened or extorted, contact the police, and consider a lawyer or victim support service.",
        "If a friend is targeted, believe them, avoid sharing the content even to show others what is happening, and help them with evidence and reporting if they want. Ask what support they need rather than deciding for them.",
      ],
      example: [
        {
          label: "Report text you could adapt",
          text: "This post at [link] uses an AI-generated image that falsely appears to show me. I did not consent to its creation or sharing. Please remove it and the account posting it. I have saved screenshots dated today.",
        },
      ],
      mood: "wave",
    },
  ],

  "ai-safety-basics/what-alignment-means": [
    {
      type: "card",
      title: "Why saying what you want is so hard",
      body: [
        "Alignment problems come from a gap between the instruction we write and the outcome we want. Computers and optimizers pursue exactly what they are given. If the target leaves out something we care about, the system may satisfy the letter of it while missing the point.",
        "A familiar version is a measurable stand-in. Reward a system for clicks and it may learn to produce attention-grabbing content rather than useful content. Ask a coding assistant to make the tests pass and it might special-case the tests rather than fix the bug. The stand-in was met, the goal was not.",
        "People do this too. A student told to hit a word count pads the essay. The difference is that we assume humans share background understanding, and a system may not.",
      ],
      example: [
        {
          label: "Literal",
          text: "Make this report shorter. Result: half the findings deleted, including the one the client asked about.",
        },
        {
          label: "With intent",
          text: "Make this report shorter, keep all findings that affect the budget, and cut background detail.",
        },
      ],
    },
    {
      type: "card",
      title: "How people try to close the gap",
      body: [
        "Researchers and developers use several approaches. They train models on human feedback so that answers people judge as helpful and honest are favored. They write explicit guidelines, test with tricky cases, and have people review behavior. None is perfect, and all depend on humans being able to judge what good looks like.",
        "As a user you can help by stating the goal, the constraints and what a good result looks like, then checking that the answer served the goal and not only the wording.",
      ],
      mood: "think",
    },
  ],

  "ai-safety-basics/how-ai-can-be-misused": [
    {
      type: "card",
      title: "The common patterns of misuse",
      body: [
        "Misuse tends to fall into a few families. Deception: scams, phishing messages written fluently in any language, cloned voices, and fake reviews. Disinformation: false stories produced at scale. Privacy invasion: identifying people from photos, or collecting and combining personal details. And cheating, such as passing off AI work as your own where that is not allowed.",
        "AI changes the economics more than the motive. Writing a convincing personal message used to take effort, and now takes seconds. That lowers the cost for bad actors, which is why individuals and institutions need new habits rather than just new laws.",
        "Misuse can also be careless rather than malicious: pasting a client's private data into a public tool, or posting a fake image as a joke that someone takes seriously. Good intent does not remove the consequences.",
      ],
    },
    {
      type: "card",
      title: "Layers of defense, and where you fit",
      body: [
        "Safeguards come in layers. Developers add refusals, filters and usage rules, platforms detect and remove abuse, and laws set penalties and duties. Each layer has gaps, which is why the person at the end of the chain still matters.",
        "Your part is practical. Verify surprising claims before sharing, ask before using someone's voice or image, label AI-made content when it could mislead, and report harmful content through the tools provided. If something threatens you or others, tell a trusted adult or the relevant authority.",
      ],
      example: [
        {
          label: "Decision test",
          text: "Before using AI on something involving another person, ask: Do they know? Would they agree? Could it mislead anyone? Could it cause harm if it spread? If any answer worries you, stop and rethink.",
        },
      ],
      mood: "think",
    },
  ],

  "ai-safety-basics/how-labs-test-models": [
    {
      type: "card",
      title: "Three tools, three different questions",
      body: [
        "Evaluations are fixed sets of tasks scored automatically or by graders. They answer how a model performs on known things, such as accuracy, refusal of clearly harmful requests, or coding ability. Their strength is repeatability, so you can compare versions. Their weakness is that models can be tuned to them, and they only cover what designers thought of.",
        "Red teaming is open-ended. People with relevant expertise try to make the model fail using creative tactics: role-play framings, multi-step setups, or disguised requests. It finds surprises that fixed tests miss, but it depends on the skill and imagination of the testers.",
        "Monitoring happens after release. Labs watch real usage for new abuse patterns, collect reports, and update safeguards. It catches what only appears at scale, but it means some problems are found after people are affected.",
      ],
    },
    {
      type: "card",
      title: "Reading a system card critically",
      body: [
        "A system card is a published description of a model's testing and limits. Useful questions: what was tested, and what was left out? Who ran the tests, the lab or outside groups? What failures were found, and what changed afterward? How are they watching after launch? Vague claims of safety with no detail are weaker than specific findings and admitted weaknesses.",
        "Passing tests is evidence, not a guarantee. Real users are numerous and inventive, and situations arise that no tester imagined. That is why layered defenses, gradual release, outside review and fast fixes matter as much as the original score.",
      ],
      example: [
        {
          label: "Question checklist",
          text: "Which risks were tested? Were outside experts involved? What did red teamers still manage to do? What is the plan if misuse appears after launch?",
        },
      ],
      mood: "think",
    },
  ],

  "ai-safety-basics/your-role": [
    {
      type: "card",
      title: "Turning good intentions into habits",
      body: [
        "Personal safety habits work best when they are specific and tied to a situation. Verify before you act, and scale the checking to the stakes: a movie suggestion needs little, a medical, legal or financial claim needs a professional, and a number in a client report needs a source you can open.",
        "Protect other people's information as carefully as your own. Do not paste friends' messages, classmates' photos, patient details, or customer records into tools without permission and a clear policy. Remember that you can be responsible for what you share even if the tool made the output.",
        "Know your stopping points. If a tool keeps giving shaky answers, produces something harmful, or you feel pressured to act quickly, pause, check elsewhere, or stop. Reporting problems through the feedback tool helps the next user too.",
      ],
    },
    {
      type: "card",
      title: "Writing commitments you will actually keep",
      body: [
        "Vague pledges fade. Good commitments say when, what, and how. They name the situation that triggers them and the action you take, and they are small enough to follow when you are busy. Review them every few months, because your tools and uses will change.",
        "Beyond personal habits, you can take part in wider decisions: ask your school or workplace for clear AI policies, support products that are honest about limits, and join community discussion about rules. Safety is shared work.",
      ],
      example: [
        {
          label: "Weak commitment",
          text: "I will be careful with AI.",
        },
        {
          label: "Strong commitment",
          text: "Before any AI-written number goes into a school or work document, I find the source myself. If I cannot, I leave it out and flag it.",
        },
      ],
      mood: "cheer",
    },
  ],
};

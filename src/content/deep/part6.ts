import type { DeepCard } from "@/lib/types";

export const DEEP_6: Record<string, DeepCard[]> = {
  "writing-with-ai/brainstorm-without-losing-your-voice": [
    {
      type: "card",
      title: "Why AI ideas come out average, and how to bend them",
      body: [
        "A language model predicts the most likely next words given what you typed. Ask for 'story ideas' and the likeliest ideas win: a hero saves the world, a mystery in a small town. They are likely because thousands of people have written them. That is why raw AI brainstorming feels familiar even when each idea is technically new to you.",
        "You steer it away from the middle with constraints. Every detail you add (genre, reader, setting, tone, a rule like 'no chosen ones') shrinks the pool of likely answers and pushes it toward less common ones. You can also ask directly for strange: 'give me five obvious ideas, then five that most writers would never think of.' Putting the obvious ones on the page first clears them out of the way.",
        "Brainstorming has two phases, and AI is only good at the first. Phase one is widening: lots of options, quickly, no judging. Phase two is choosing and twisting, and that needs your taste. The model has no stake in your project, so it cannot tell which idea is right for you.",
      ],
      example: [
        { label: "Vague", text: "give me story ideas" },
        { label: "Constrained", text: "Give me 8 story ideas for a 1,500-word school magazine piece. Realistic fiction, narrator is a 15-year-old, set during a power cut, funny but with one sad moment. Avoid anything with a ghost twist." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The pick, twist, combine habit",
      body: [
        "Once you have a list, never take an idea whole. Pick the one that makes you feel something, even mild annoyance. Then twist it: change who tells it, move it to a place you actually know, flip the ending. Then combine it with a second idea, or with something from your own life. The final result should contain at least one detail an AI could not have supplied, like your cousin's terrible laugh or the smell of your school gym.",
        "A quick test for whether the idea is still yours: could someone else have typed the same prompt and got this exact thing? If yes, keep twisting. Another check is to read the first line aloud. If it sounds like a brochure instead of like you talking, rewrite it in your own words before you do anything else.",
        "You can also use the AI as a sparring partner on your own idea. Tell it your concept and ask for three ways it could go wrong or feel clichéd. That keeps the thinking yours while the machine does the poking.",
      ],
      example: [
        { label: "Pick", text: "Idea 4: a kid hides that their family's restaurant is closing." },
        { label: "Twist", text: "Make it a night shift at a laundromat instead, narrated by the younger sister, with her brother's old soccer trophies as props." },
      ],
    },
  ],
  "writing-with-ai/outlines-and-drafts": [
    {
      type: "card",
      title: "What makes an outline useful instead of a template",
      body: [
        "The weak outline 'Introduction, Body, Conclusion' fits every essay ever written, which means it helps with none of them. A useful outline is a chain of claims: each section states what you will argue and what evidence goes there. If you can read only the section headings and follow the argument, the outline works.",
        "To get that from AI, give it the thing a real outline depends on: your point. Tell it the topic, the reader, the length, and what you think. Then ask for two or three different structures, such as chronological, problem then solution, or strongest point first, so you can see the options. Choosing between structures is a real writing decision, and it is yours to make.",
        "Push back on the outline before you write anything. Ask which section is weakest, what a skeptical reader would object to, and what evidence you would need for each part. Fixing a structure costs a minute. Fixing it after 1,200 words costs an evening.",
      ],
      example: [
        { label: "Prompt", text: "I'm writing a 900-word persuasive essay for my history teacher arguing that the printing press mattered more for ordinary people than for kings. Give me two different outlines, section by section, each with a one-sentence claim and the kind of evidence I need." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "From generic draft to your draft",
      body: [
        "AI drafts are fluent and flat. They use safe phrasing, balanced sentences and examples that apply to everyone. Readers feel the lack of a person behind them even if they cannot say why. So treat an AI draft as raw material, a stand-in for the part you have not written yet.",
        "A practical way to rework it is a three-layer pass. First replace every general example with a specific one from your own experience, reading or research: a name, a number, a place. Second, add one opinion per section that a reasonable person could disagree with, since a draft with no opinions has no voice. Third, cut anything that sounds like it could be said by anyone, such as 'in today's world' or 'it is important to note'.",
        "Check your work against the outline. Does each section still do its job, or did the draft wander? If you wrote the section yourself and asked AI only to suggest a cleaner version of one paragraph, you stayed in charge. If you pasted whole sections in untouched, the essay is no longer really yours.",
      ],
      example: [
        { label: "Generic", text: "The printing press helped spread knowledge to many people across Europe." },
        { label: "Yours", text: "By 1500, a printed Bible cost about what a skilled worker earned in a few weeks, so a village could finally own one. (Check the real figure in your source before you use it.)" },
      ],
    },
  ],
  "writing-with-ai/editing-passes": [
    {
      type: "card",
      title: "Why the order of passes matters",
      body: [
        "Editors work from big to small because small fixes get wasted on big problems. If you polish a sentence and then cut the whole paragraph, the polish is lost. So a structure pass comes first: is the order right, is anything missing, does any section repeat another? Then a line edit: clarity, wordiness, rhythm. Last comes proofreading: spelling, punctuation, typos. Doing it in reverse is like painting a wall before you knock it down.",
        "AI makes the temptation worse, because 'make it better' lets it do all three at once and hand you a smooth new paragraph. You lose two things. You lose your voice, since the model pushes toward its default polished tone. And you lose track of what changed, so you cannot judge whether each change is an improvement.",
        "The fix is to name a single pass and set limits. Say which pass, what must stay the same, and how to report: 'line edit only, keep my jokes and meaning, show before and after for each change.' Now you can accept, reject or tweak each edit like a real editor's suggestion.",
      ],
      example: [
        { label: "Pass request", text: "Proofread only. Don't change wording or style. List each error as: original, fix, reason. If a sentence is correct, leave it alone." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Checking that the edit kept your meaning",
      body: [
        "Models sometimes change meaning while 'tightening'. A hedge like 'usually' gets dropped, a number shifts, or a sentence that was deliberately odd becomes ordinary. After any AI edit, compare it to the original rather than just reading the new version, because the new one always reads smoothly.",
        "A fast method: use your word processor's compare or track changes feature if you have one, or ask the AI for the change list and check each item against your original. Look for three things: facts that moved, tone that flattened, and jokes or images that vanished. Reject any change you cannot justify in a few words.",
        "Keep the passes small. Run a structure pass on the whole piece, but run line edits one section at a time so the model has less room to drift. And if you disagree with a suggestion, say why and ask for another option. That conversation is the useful part, because you are learning what your own writing does.",
      ],
      example: [
        { label: "Original", text: "It was kind of a disaster, honestly, but a funny one." },
        { label: "Over-edit", text: "The event proved challenging yet entertaining." },
      ],
    },
  ],
  "writing-with-ai/feedback-like-an-editor": [
    {
      type: "card",
      title: "Why chatbots flatter, and how to get past it",
      body: [
        "Many chat models lean toward agreeable, encouraging replies. Ask 'what do you think of my story?' and you get a pat on the head, because that is a safe, pleasant answer to a vague question. Praise like that tells you nothing you can act on.",
        "Useful feedback has three ingredients you can request. A reader: tell it who is reading, such as 'a busy contest judge who reads 200 entries' or 'a 12-year-old'. A worry: point at what you are unsure about, like pacing, the ending, or whether the humor lands. And a format: comments only, no rewriting, ranked by importance, with a quote from your text for each note so you can see what it is reacting to.",
        "Also give permission to be blunt. 'Be honest, I can take it' or 'tell me where you would stop reading' changes the answer a lot. You are not asking the model to be cruel, only to stop padding the response with compliments.",
      ],
      example: [
        { label: "Prompt", text: "You are a fiction editor reading for a teen magazine. Here is my opening page. Where would a reader get bored or confused? Give me 3 notes ranked by importance, each with a quote from my text. Do not rewrite anything." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Treating notes as opinions, not orders",
      body: [
        "An AI note is one reader's reaction, and sometimes it is a wrong one. The model cannot know your intent unless you say it, and it can miss context or even misquote your text. So after each note, ask yourself whether you agree, and test it: find the spot in your draft it points to and read it as a stranger would.",
        "Ask follow-ups to turn vague notes into specific ones. 'Feels rushed' becomes useful when you ask 'which paragraph, and what is missing: a feeling, a detail, or time passing?' If the note is right, you will probably see the fix yourself. If you cannot find what it describes, ask for the exact line, and if there is none, drop the note.",
        "Finally, mix sources. Run the same piece past a person too, since real readers catch things models cannot, such as how a joke lands with your actual audience. Use AI for fast, frequent, low-stakes rounds, and save human readers for the later drafts that matter.",
      ],
      example: [
        { label: "Follow-up", text: "You said the ending feels rushed. Quote the 2 sentences where it starts to feel that way, and tell me what a slower version would need to include." },
      ],
    },
  ],
  "writing-with-ai/disclosing-ai-use": [
    {
      type: "card",
      title: "How to decide what needs disclosing",
      body: [
        "There is no single universal rule, so start by finding the one that applies to you: the assignment sheet, the school's policy, the publication's guidelines, the contest rules, your employer's policy. If the rule says no AI, that settles it. If it is silent, ask the person who will judge the work. Asking before you submit is always better than explaining afterward.",
        "When no rule exists, use the reader's test: would the reader feel misled if they found out? Spell-check and grammar fixes rarely matter. AI drafting most of the text, writing quotes or statistics, generating images that look like photos, or doing the thinking the assignment was meant to test usually does. The more the AI did, and the more the reader is relying on the work being yours, the more clearly you should say so.",
        "Disclosure is about honesty, not confession. A plain note signals that you are confident about how you worked. Hiding it, then being found out, damages trust in everything else you made.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Writing a note that actually informs",
      body: [
        "A good disclosure is specific about what the AI did and what you did. 'AI was used' is vague and invites suspicion. Name the tool type if you like, the task, and your role. Keep it to one or two sentences, put it where the reader will see it (an end note, a footer, a line in the submission form), and match whatever format your teacher or publisher asks for.",
        "Specific notes also protect you. If you say AI suggested three title options and you wrote everything else, nobody has to guess. If you used it to check grammar after finishing, say that. And if the AI contributed facts or quotes, say you checked them against sources, then actually do it, since models can invent plausible statistics.",
        "Keep records for anything important: save your outline, your notes and your drafts. They show how the piece developed, and they help you answer questions without scrambling. If a rule changes between drafts, stop and re-check before you submit.",
      ],
      example: [
        { label: "Vague", text: "Note: AI was used." },
        { label: "Specific", text: "Note: I used an AI chatbot to brainstorm topic angles and to proofread my final draft for typos. I wrote the text myself and checked every fact against the sources listed." },
      ],
    },
  ],
  "design-and-presentations/decks-from-an-outline": [
    {
      type: "card",
      title: "One idea per slide, and where the rest goes",
      body: [
        "A slide is a visual aid for a person talking, not a handout. The test is simple: if the audience reads the slide, they stop listening to you. So each slide carries one idea, stated as a full-sentence title that makes a claim ('Meetings cost us 11 hours a week'), with at most three short supporting points or a single visual. A topic label like 'Meetings' tells the room nothing.",
        "AI is good at the mechanical conversion from outline to slides, but its default is to pad. It will give you five bullets of eight words each. Counter that in the prompt: say how many bullets, how many words, and that detail belongs in speaker notes. Notes are where the explanation, the numbers and the story live, and where you read them privately instead of putting a wall of text on screen.",
        "Tell it the audience and the goal as well. A deck to persuade a manager to approve a budget needs a different spine from a deck that teaches classmates a topic. The same outline can produce both, but only if the AI knows which one you want.",
      ],
      example: [
        { label: "Prompt", text: "Audience: our school's student council, goal: get approval for a recycling program. Turn this outline into 6 slides. Each slide: a title that states a claim, max 3 bullets of 6 words or fewer, and 2 to 3 sentences of speaker notes with the detail. Suggest one visual per slide." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Reviewing an AI-drafted deck",
      body: [
        "Read only the slide titles in order. They should tell the story by themselves, like a summary. If a title is a vague label or two slides make the same point, fix the outline, not the wording. This is the same structure-first logic you would use for an essay.",
        "Then check every number, name and claim. A model will happily produce a plausible statistic to make a slide look finished. Replace anything unverifiable with your own data or cut it. Also look at what is missing: slides about your real situation, such as your school's actual waste numbers, will not appear unless you supply them.",
        "Finally, rehearse it out loud once with the notes. If you run out of things to say on a slide, it is probably redundant. If you need more than a minute, it is probably two slides. Your timing, not the AI's draft, decides the final count.",
      ],
      example: [
        { label: "Weak title", text: "Our Program" },
        { label: "Claim title", text: "Sorting bins would divert about half our cafeteria waste (use our own audit numbers here)" },
      ],
    },
  ],
  "design-and-presentations/mockups-and-wireframes": [
    {
      type: "card",
      title: "What a wireframe settles, and what it deliberately ignores",
      body: [
        "A wireframe answers three questions: what is on the page, in what order, and what the person is supposed to do. It deliberately ignores colors, fonts and photos. That is on purpose. If you show a polished mockup, people argue about the shade of blue. If you show boxes and labels, they argue about whether the page makes sense, which is the more important argument.",
        "AI can describe a layout in words or produce a rough image, and both are useful for getting past the blank page. To make the result specific, give it the goal of the page and the visitor: who they are and what they want in the first ten seconds. Ask for sections from top to bottom, each with a purpose, and for one primary call-to-action. A page with five equal buttons has no priority.",
        "Ask also for the mobile version. Most visitors to a small business site arrive on a phone, where a three-column layout stacks into one long column and the order of sections matters even more.",
      ],
      example: [
        { label: "Prompt", text: "Describe a wireframe for a landing page for a dog-walking service. Visitor: a busy owner on a phone who wants prices and trust fast. List sections top to bottom with the purpose of each, one main button, and how the order changes on mobile." },
        { label: "Reply (sketch)", text: "1. Header: logo, phone number, 'Book a walk' button. 2. Hero: one line promise plus the same button. 3. Prices: 3 plans. 4. Reviews: 3 short quotes. 5. Footer: area served." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A wireframe is a hypothesis, so test it",
      body: [
        "AI mockups look plausible because they follow common patterns, and common patterns are not always right for your users. The only way to find out is to put it in front of real people. Show it to three or four members of your intended audience and give them a task: 'find out how much a walk costs and book one.' Then stay quiet and watch where they hesitate.",
        "Hesitation is the data. If someone scrolls past the price section, it may be in the wrong place. If they ask 'what does this button do?', the label is unclear. Write down what happens, not what they say they would do, and change the wireframe before anyone writes code or spends money on visuals.",
        "Paper works fine. Print or sketch the AI layout, cut the sections apart, and let people rearrange them. Then ask the AI to revise the wireframe from your findings. You supply the evidence, and it helps with the redraw.",
      ],
      example: [
        { label: "Test task", text: "Without scrolling back, tell me what this business charges for a 30-minute walk, and show me how you'd book." },
      ],
    },
  ],
  "design-and-presentations/brand-kits": [
    {
      type: "card",
      title: "What is inside a working brand kit",
      body: [
        "A useful kit is short enough to paste into a prompt. It lists two or three main colors with hex codes and what each is for (background, accent, text), a heading font and a body font, how the logo may be used and its minimum size, a tone of voice in a sentence or two, and a handful of dos and don'ts. The don'ts matter as much as the dos: 'no gradients, no stock photos of handshakes' stops the AI from falling back on its defaults.",
        "Exact values matter because words are ambiguous. 'Our green' could be mint or forest. A hex code such as #1F4D3A is one exact color, and it will be the same on every slide and every post. The same goes for fonts: name them, and name a fallback in case the tool does not have them.",
        "Tone of voice is a rule too. 'Friendly, short sentences, no exclamation marks, say we not the company' gives an AI something to follow. 'Professional but fun' gives it nothing.",
      ],
      example: [
        { label: "Mini kit", text: "Colors: forest green #1F4D3A (headings), cream #F6F1E7 (background), orange #E07A1F (one accent per slide). Fonts: Georgia for headings, Arial for body. Tone: warm, short sentences, no exclamation marks. Don't: purple, gradients, stock photos of macarons." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using the kit, and catching drift",
      body: [
        "Put the kit at the top of the prompt, then the content. If your tool has a place to save brand settings, use it so every new file starts on-brand. If not, keep the kit in a note and paste it each time. Do not trust the AI to remember it from last week.",
        "Even with a kit, check the output against it like a checklist: are the colors exactly the ones listed, are only the named fonts used, is the logo at a legal size and not stretched, does the copy sound like your tone line? Image generators in particular drift, adding extra colors or inventing a logo, so you may need to fix those by hand.",
        "When the AI breaks a rule, name the rule in your correction instead of saying 'make it better': 'You used purple. Use only the three listed colors.' Over time, notice which rules keep getting broken and make them more explicit or move them to the top. A kit is a living document, so update it when the brand changes, and date the version.",
      ],
      example: [
        { label: "Correction", text: "Slide 3 uses a blue background. Per the kit the background is cream #F6F1E7 only. Redo it, keep the text the same." },
      ],
    },
  ],
  "design-and-presentations/making-it-not-look-ai-made": [
    {
      type: "card",
      title: "Why AI design looks the same, and what it lacks",
      body: [
        "Generators and templates optimize for what looks acceptable to the most people, which produces an average: soft gradients, glowing shapes, symmetrical layouts, identical icons and smooth, empty headlines. Any one of them is fine. Together they signal that nobody made a decision. Audiences read that as low effort, and they stop trusting the content.",
        "What the default lacks is specificity. A real photo of your team, a chart of your own numbers, a quote from a named customer, or a headline that states a plain fact all carry information the model could not have invented. They also show a point of view: someone chose this over other options and is willing to stand behind it.",
        "This is not about hiding the use of AI. It is about quality. A slide drafted with AI and filled with your evidence can look better than one made fully by hand with a stock template.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A human-touch edit pass",
      body: [
        "Work through the draft with a short checklist. Headlines: rewrite each as a plain, specific sentence and delete buzzwords. Images: replace stock or generated ones with real photos where you can, and if you do use generated images, keep them consistent in style and label them where it matters. Data: swap vague claims for your numbers with their source. Stories: add one real example per section. Cuts: remove the least useful slide, the extra bullet, the decorative icon.",
        "Then reduce the style variety. Pick one background treatment, two fonts and one accent color, and apply them everywhere. Restraint reads as confidence. If every slide has a different effect, the deck looks like a set of defaults.",
        "Last, show it to someone unfamiliar with the project and ask what they remember. If it is a generic phrase, the slide failed. If it is the nurse's quote or your customer number, it worked.",
      ],
      example: [
        { label: "Generic", text: "Empowering Healthcare Heroes. Streamline workflows. Boost efficiency." },
        { label: "Specific", text: "Nurses in our pilot saved 25 minutes a shift on notes. 'I stopped writing shift notes twice.' (Use your own measured number and a real quote with permission.)" },
      ],
    },
  ],
  "creator-workflows/content-calendars": [
    {
      type: "card",
      title: "Building the calendar from your capacity, not your ambition",
      body: [
        "The usual reason calendars fail is that they are planned for the creator you wish you were. Start from honest numbers: how many hours a week you have, how long one post really takes from idea to published (include editing and captions), and how many posts you can make in your worst week, not your best. Plan for that count, then treat extra posts as a bonus.",
        "Give the AI those constraints, not just a topic. Platform, posts per week, hours available, formats you can make, and any fixed dates such as an event or holiday. Ask it to group posts into two or three recurring themes ('series') so you are not inventing a new concept every time. A series like 'Tip Tuesday' cuts decision-making, which is where most creators lose steam.",
        "Ask for a buffer. Plan one flexible slot per week and a short list of backup ideas you can make in 20 minutes. Illness, exams and slow weeks will happen, and a plan with no slack breaks at the first one.",
      ],
      example: [
        { label: "Prompt", text: "Plan 2 weeks for a gardening channel on short video. I can make 3 videos a week, about 2 hours each, filming on Sundays. Use 2 recurring series, one flexible slot per week, and add 3 backup ideas that need no filming outdoors." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Reviewing and adjusting the plan",
      body: [
        "Read the AI's calendar like a producer. Check that the work is batchable: can several videos be filmed in one session? Check the pacing: three hard, research-heavy posts in a row is not realistic. Check that every idea is something you know enough to say well, since a model will happily propose topics where you have nothing to add.",
        "Then run a trial. Follow the plan for two weeks and record what actually happened: which posts you finished, which you skipped, how long each took. Use those real numbers to ask for a revision: 'I only finished 2 of 3 posts and editing took 3 hours. Rebuild the plan for 2 posts a week.' Real data beats guesses.",
        "Let the results shape the content, too. If one series gets more watches or comments, ask the AI to expand it. But keep your own judgment about what fits your channel, because analytics show what happened, not what you want to be known for.",
      ],
      example: [
        { label: "Adjusting", text: "Week 2 plan broke: exams on Thursday. Move the Thursday post to a backup idea, push the filming day to Saturday, and keep the series names the same." },
      ],
    },
  ],
  "creator-workflows/one-idea-ten-formats": [
    {
      type: "card",
      title: "Repurposing means translating, not copying",
      body: [
        "Each format has its own job. A short video has two seconds to earn attention, so it opens with the payoff or the problem. A thread works by building a sequence with a hook and a reason to keep reading. A newsletter assumes someone chose you and will read for a few minutes. A quote card is a single sentence that can stand alone. The same idea changes shape in each, so the same text cannot work in all of them.",
        "When you ask AI for versions, give it the core idea in one sentence, the point you want to land, and for each format the platform, length and goal. Also say who the audience is on that platform, since a newsletter reader and a short-video viewer are in different moods.",
        "Ask for a different hook for each format, not the same first line trimmed. A good hook for video might be a problem ('I wasted 2 hours every night on this'); for a newsletter, a short story; for a post, a bold claim you can defend.",
      ],
      example: [
        { label: "Core idea", text: "Plan tomorrow tonight: 5 minutes saves 30 the next morning." },
        { label: "Prompt", text: "Make 3 versions of this idea: a 30-second video script that opens with the problem, a 5-post thread with a bold first line, and a 100-word newsletter intro that opens with a short personal story. Different hook for each." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The edit that makes it yours",
      body: [
        "AI drafts across formats tend to share the same cadence and vocabulary, so they sound like one writer even though the platforms differ. Your edit pass should fix that. Read each aloud, replace generic phrases with the words you actually use, add one personal detail that belongs to that platform, and cut anything that feels padded.",
        "Check fit, too. Look at what performs on the platform in your niche, then compare the draft to that pattern for length, tone and structure. Check facts, since each repackaging is another chance for a number to drift. Make sure the call-to-action matches the place: 'subscribe' in a newsletter is odd, 'reply and tell me' is better.",
        "Avoid cross-posting the same file everywhere. Space the formats out, because the long version can feed the short ones over a week. Keep a simple sheet listing the source idea and each version with its date, so you can see what has been used and what is still waiting.",
      ],
      example: [
        { label: "Before edit", text: "Planning ahead is a powerful way to boost productivity." },
        { label: "After edit", text: "I used to start every morning panicking. Now I write three lines before bed. Mornings got quieter." },
      ],
    },
  ],
  "creator-workflows/thumbnails-and-captions": [
    {
      type: "card",
      title: "Designing for the postage-stamp test",
      body: [
        "Most thumbnails are seen on a phone, in a crowded feed, for less than a second. So test yours small: shrink it to roughly the size of a thumb and squint. If you cannot tell what it is about, it fails. The elements that survive shrinking are one clear subject, a face or object with a strong expression or action, high contrast between subject and background, and three or four big words at most.",
        "Image generators are good at the subject and mood, and poor at text. They often garble letters. Generate the picture with empty space where the title goes, then add the words yourself in an editor with a bold font. Describe composition in the prompt: close-up, bright background, subject on the left, empty space on the right.",
        "The thumbnail is a promise. If it shows something the video does not deliver, viewers feel tricked and leave early, and platforms and audiences both notice. Bold is fine, as long as the video actually contains what the image suggests.",
      ],
      example: [
        { label: "Prompt", text: "Thumbnail image: close-up of a shocked chef holding a giant burnt pancake, bright yellow background, high contrast, subject on the left, empty space on the right for a title." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Captions, alt text and subtitles that do real work",
      body: [
        "A caption has two jobs. The first line is the hook, since many feeds cut the rest off, so put the interesting part there. The remainder adds context, a call to action and a few relevant tags. Give the AI the video's topic, the audience, the platform, the tone and a length, and ask for three different opening lines so you can choose.",
        "Alt text is a different job: a short, plain description of what the image shows, for people using screen readers or with images off. Say what is actually there ('Chef in a yellow kitchen holding a burnt pancake, looking shocked'), not what you wish it conveyed. If the image has words, include them. AI can draft it, but check it matches the picture, because models sometimes describe what they expect rather than what is shown.",
        "Subtitles help people who are deaf or hard of hearing, people watching without sound, and viewers in a second language. Auto-generated subtitles misspell names and jargon, so read through them before publishing.",
      ],
      example: [
        { label: "Weak first line", text: "Check out my new video!" },
        { label: "Hook first line", text: "I burnt 14 pancakes so you only have to burn one." },
        { label: "Alt text", text: "A chef in a bright yellow kitchen holds up a large, blackened pancake with a shocked expression." },
      ],
    },
  ],
  "creator-workflows/staying-authentic": [
    {
      type: "card",
      title: "A line between busywork and voice",
      body: [
        "Think of your content in two layers. The first is the busywork around the work: listing title options, turning a long video into timestamps, reformatting a post for another platform, drafting a first pass of a schedule. This is mechanical and a model does it well. The second is the part people actually come for: your stories, your taste, your opinions, how you answer a fan. That is where a template-sounding voice does damage.",
        "A useful rule is to ask who the audience thinks is speaking. If a fan reads a reply and believes you wrote it from your own thinking, then it needs to be that. Reviews, recommendations, testimonials and personal stories carry an implied promise of real experience. Writing 'I tried it for a month' without having done so is deceiving people, no matter how well the text reads.",
        "The same goes for synthetic media. If you use an AI-generated image that looks like a photograph, or a cloned voice, say so where it matters, and follow the platform's labeling rules.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Building a voice guide an AI can follow",
      body: [
        "A voice guide is a short description of how you sound, written so a model can imitate the edges without replacing you. Gather real samples first: three captions or scripts you are proud of. Look for patterns in sentence length, favorite phrases, humor, topics you always return to, and things you never do. Then ask the AI to summarize those patterns, and correct what it gets wrong.",
        "Keep it concrete. 'Casual and funny' is useless. 'Short sentences. Dry jokes about my own mistakes. Never uses 'amazing' or exclamation marks. Always ends with one question for viewers' is usable. Paste the guide plus a sample into any drafting request, and check the result against your last real post.",
        "Even with a guide, the draft is only a first pass. Edit until you would say it in conversation, and add something from the last week of your life. A guide reduces generic output but cannot supply experience.",
      ],
      example: [
        { label: "Voice guide", text: "Always: short sentences, jokes at my own expense, one real detail from my week. Never: 'amazing', 'game plan', exclamation marks, fake urgency. End with one question to the audience." },
      ],
    },
  ],
  "plan-anything/trips-and-itineraries": [
    {
      type: "card",
      title: "Giving the planner what it needs",
      body: [
        "An itinerary is a set of tradeoffs, and a model cannot make them without knowing your constraints. The details that change the plan the most are: dates or season (weather and closures), length, who is going and their ages and mobility, budget, how you will get around, and your pace. Do you want three sights a day or one and a long lunch? Add two or three things you love and one thing you want to avoid.",
        "Ask for structure that helps in practice. Group stops by neighborhood so you are not crossing the city twice. Add travel time between stops, meal breaks and a rest block. Request a rain backup for each day, and ask which activities need advance tickets so you can check them early.",
        "Then ask it to challenge its own plan: 'Which days look too packed? What is the most likely thing to go wrong?' Models often pack too much in, because listing attractions is easy and counting walking time is not.",
      ],
      example: [
        { label: "Prompt", text: "Plan 2 days in Chicago for two adults in October. We love museums and pizza, dislike long lines, and want a slow pace: max 3 stops a day. Group stops by area, include walking or transit time, a rain backup for each day, and mark anything that needs advance tickets." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Verifying before you book",
      body: [
        "Treat the output as a research draft. Models can state opening hours and prices from an old source, can mix up similarly named places, and sometimes invent restaurants and attractions that sound right. Before you pay for anything, check each booking-relevant fact on the official site: hours on the day you are going, ticket prices, closures, and entry rules.",
        "Do a map check, too. Paste the stops into a maps app and see whether the order makes sense and the travel times are what the plan claimed. If a place does not show up on the map or has no website, treat it as suspect. For international trips, check passport, visa and health requirements on your government's official travel pages, not from a chat.",
        "Keep a simple confirmation list: item, source checked, date checked. And book the refundable options first when you can. Plans change, and flexibility is cheaper than a perfect itinerary.",
      ],
      example: [
        { label: "Verify list", text: "Museum: hours and ticket price checked on official site, 3 Oct. Pizza place: found on map, menu online, closed Mondays. Train: timetable checked on operator's site." },
      ],
    },
  ],
  "plan-anything/meals-and-grocery-lists": [
    {
      type: "card",
      title: "Making a week of meals that you will actually cook",
      body: [
        "Good meal plans reflect your real week. Tell the AI how many people you are feeding, how long you have on each evening, what equipment you own, your budget, and the foods your household will and will not eat. Say which nights are busy and need a 15-minute meal, and which night you can do something slower. A plan that ignores the busy Wednesday gets abandoned on Wednesday.",
        "Reduce waste by asking it to reuse ingredients across meals: a roast chicken on Sunday becomes sandwiches and soup. Ask for what is already in your fridge or pantry to be used first, and for the grocery list to subtract those items. Ask the list to be sorted by store section (produce, dairy, canned, frozen) and to give quantities, so you do not wander the aisles.",
        "Ask for a swap list, too: what to substitute if a store is out of something. Cooks do this all the time, and models handle it well.",
      ],
      example: [
        { label: "Prompt", text: "Plan 5 dinners for 2 adults, about $60 total, max 25 minutes on weeknights. I have rice, eggs, frozen peas and onions. No mushrooms. Reuse ingredients across meals. Then give a grocery list sorted by store section, with quantities, excluding what I have." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Allergies, diets and checking the label",
      body: [
        "Always state allergies and medical diets at the start of every request, because the model does not reliably remember across chats and may not weight them correctly. Be specific: 'peanut allergy, severe' is better than 'no nuts'. Be clear about the difference between a preference and a medical need.",
        "Then do not trust the answer as the final word. A model can suggest a recipe with a hidden allergen, such as a sauce with soy or a stock with celery, or misjudge whether a packaged product is safe. Read the label of every packaged item each time you buy it, since manufacturers change recipes and shared-factory warnings vary. For serious allergies, a medical condition such as diabetes or kidney disease, or a pregnancy diet, follow the guidance of your doctor or a registered dietitian.",
        "Keep private details out of the chat. Dietary needs are useful to share, but your address, payment details and loyalty-card numbers are not needed for a meal plan.",
      ],
      example: [
        { label: "Safe habit", text: "I'm cooking for a guest with a severe peanut allergy. Suggest 3 dinners, and list the ingredients I need to read labels for on each one. I'll check every label myself." },
      ],
    },
  ],
  "plan-anything/events-and-parties": [
    {
      type: "card",
      title: "Turning an event into a timeline",
      body: [
        "Most events fall apart because of timing, not ideas. The useful trick is to work backward from the date. The AI can draft a countdown: what has to happen eight weeks out (date, budget, guest list), four weeks out (venue, invitations, big purchases), one week out (confirm RSVPs, buy food), and on the day (setup order, who does what). Ask for it in weeks, with each task labeled by who will do it.",
        "The prompt needs the facts that shape it: occasion, number and ages of guests, budget, place, date and time, any constraints (diets, accessibility, a noise limit), and the mood you want. Without those you get a generic list. With them, a model can estimate quantities, such as how much food 20 people need, and flag things you did not think of, like seating, parking or a rain plan.",
        "Ask for a budget table with line items and a 10 percent buffer, because costs nearly always run over. Compare its estimate with the real prices where you live.",
      ],
      example: [
        { label: "Prompt", text: "Plan a 7th birthday for 12 kids in our backyard in 3 weeks, budget $150, 2 hours, one child has a dairy allergy. Give me a week-by-week checklist, a rough budget table with a 10% buffer, a rain plan and three simple games." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What to hand off and what to keep",
      body: [
        "Hand the AI the drafting: checklists, shopping quantities, game ideas, a run-of-show for the day, a text to send to guests. Keep the decisions that depend on people and money: who gets invited, what you can spend, and whether a surprise is a good idea for this person. A model cannot know that Uncle Raj hates crowds or that the guest of honor would dread a spotlight.",
        "Confirm anything with a price or date directly with the source. A venue's rate, hours and cancellation rules should come from the venue's own page or a phone call, then be saved in writing. Also check food safety facts, like how long food can sit out, with a reliable official source.",
        "Share your own details carefully. A guest list with names and addresses does not need to be pasted into a chat to get a timeline. Use first names or labels, such as 'Guest A', if you want help with seating or invitations.",
      ],
      example: [
        { label: "Delegate", text: "Draft the message: 'You're invited to Imani's 7th birthday, Saturday 2 to 4pm at our house. Please RSVP by the 10th and tell us about any food allergies.'" },
      ],
    },
  ],
  "plan-anything/weekly-schedules": [
    {
      type: "card",
      title: "Fixed first, flexible second",
      body: [
        "A schedule is built like a wall: the fixed items are the bricks, and the flexible items are the mortar. Fixed commitments are anything tied to another person's clock or a hard deadline: shifts, classes, pickups, appointments. List them first with exact start and end times and travel time. Flexible items are things you want to happen but can move: errands, workouts, calls, meal prep.",
        "Give the AI both lists, plus your constraints: when you are most alert, how long each flexible task takes, which days are already heavy, and anything that must happen in a certain order. Also give how much free time you want to protect. If you do not say so, a model will fill every hour, since nothing in the prompt told it not to.",
        "Ask it to flag clashes and tight transitions. A 4:00 shift end followed by a 4:15 pickup across town is a clash in practice, even if it looks fine in a table.",
      ],
      example: [
        { label: "Prompt", text: "Mon to Fri table. Fixed: I work 8 to 4 (30 min commute each way), Sam has soccer Tue and Thu 5 to 6, dentist Wed 3:30. Flexible: groceries (1 hr), laundry (2 hrs), 3 workouts of 45 min. Leave one free evening. Flag any tight transitions." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Checking the table and rebuilding when life moves",
      body: [
        "Check the output against your fixed list before you trust it. Models sometimes drop a commitment, shift a time by an hour, or schedule two things in the same slot. Put your fixed items side by side with the table and confirm each one. Also test realism: is there time to eat, travel and reset between items?",
        "Expect the week to change. When it does, do not start over. Paste the current table, say what changed ('Wednesday's dentist moved to Friday 10am') and ask for a minimal update that keeps everything else in place and highlights what moved. This is faster and avoids new surprises.",
        "Build in slack. A plan packed at 100 percent fails at the first delay. Leave an open block each day, and decide in advance what drops first if you run behind. The real value of a written schedule is that you can see those choices before the week starts, rather than discovering them on Thursday night.",
      ],
      example: [
        { label: "Update request", text: "Here's the current table. The dentist moved to Friday 10am. Change only what's needed, keep Sam's soccer as is, and mark every changed cell." },
      ],
    },
  ],
  "money-basics-with-ai/building-a-budget": [
    {
      type: "card",
      title: "What a budget actually is, and how AI helps build one",
      body: [
        "A budget is a plan for your income: where each dollar goes before the month starts. The classic structure has three buckets. Needs are things you must pay (rent, food, transport, minimum debt payments). Wants are things you choose. Savings and goals cover your buffer and anything you are building toward. Many people start with a rough split such as 50/30/20, then adjust it to their real life, since rent alone can break those percentages.",
        "AI is a good assistant for the organizing. Give it your income and your fixed costs and it can sort items into categories, add them up, show what is left, and point out lines that look high relative to income. It can also find the categories you forgot, like annual fees, phone upgrades or gifts, which are the usual cause of a budget that works on paper and fails in practice.",
        "Check its arithmetic anyway. Language models can slip on sums. Add the column yourself or in a spreadsheet, and confirm that income minus spending equals what the plan says is left.",
      ],
      example: [
        { label: "Prompt", text: "I earn about 2,500 a month after tax. Rent 900, food 300, transport 150, phone 40. Sort these into needs, wants and savings, add the totals, and tell me what's left. Then suggest 3 categories I may have forgotten. Use these as rounded, made-up numbers." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Making the budget survive a real month",
      body: [
        "A budget only works if it matches what you actually spend, so track real spending for a month before you set limits. Export your bank's categories or list purchases by hand, remove account numbers, round the amounts, and ask the AI to group them and show the three biggest surprises. Most people find a few small recurring costs, like subscriptions, adding up to more than they guessed.",
        "Set limits you can keep, not ones that feel virtuous. If you spend 400 on food and set 200, you will blow it by the second week. Make a small cut and review it monthly. Include a line for irregular costs by dividing the yearly total by 12.",
        "Keep your data safe. You never need to share bank logins, card numbers, your address or your ID number for budgeting help. And when a question moves from tracking to decisions about debt payoff strategy, investing or taxes, use the AI to prepare questions, then talk to a qualified professional or a nonprofit credit counsellor.",
      ],
      example: [
        { label: "Sinking fund", text: "Car insurance 600 a year + gifts 240 a year = 840 / 12 = 70 a month, set aside even though no bill arrives." },
      ],
    },
  ],
  "money-basics-with-ai/bills-and-fine-print": [
    {
      type: "card",
      title: "The clauses that cost people money",
      body: [
        "You do not need to understand every sentence in a contract. You need to find the handful that decide what you pay and how you can leave. The usual suspects are: the total price over the full term, not just the monthly price; fees (setup, late, cancellation, early termination); automatic renewal and the deadline to cancel; price changes after a promotional period; and what happens to your data or deposit.",
        "AI is good at spotting these and rewriting them in plain words, because that is a language task. Paste a short passage with names and account numbers removed and ask for: a plain summary, the specific dates and amounts mentioned, and the questions you should ask. Ask it to quote the exact words it is basing each point on, so you can find them again.",
        "Be careful with long documents. Models can skip over a clause in the middle, merge two sections, or confidently state that something is absent. 'No fees' in a summary only means the model did not notice any.",
      ],
      example: [
        { label: "Clause", text: "This plan renews automatically each year unless cancelled 30 days before the renewal date." },
        { label: "Prompt", text: "Explain this clause in simple words. What date should I put in my calendar? List 3 questions I should ask the company, and quote the words you rely on." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "From summary to verified understanding",
      body: [
        "Treat the AI's summary as a map, then check the territory. For each point that affects money or your rights, find the original sentence and read it yourself. If the summary and the text disagree, the text wins. If a sentence is ambiguous, you now have a precise question to put to the company.",
        "Put those questions in writing. An email gives you a record: 'Please confirm the cancellation deadline and whether any fee applies if I cancel in month 4.' Save the reply. Verbal promises from a call center are hard to prove later. Also set a calendar reminder two weeks before any renewal or promotional price expiry.",
        "Know the limits. A model cannot tell you whether a clause is enforceable or fair where you live, since that depends on local law. For anything binding and costly, like a lease, a loan, a medical bill dispute or an employment contract, bring the document to a lawyer, a tenant or consumer advice service, or a nonprofit credit counsellor. AI helps you walk in prepared.",
      ],
      example: [
        { label: "Written question", text: "Hello, I'm on the annual plan renewing 3 March. Please confirm in writing the last day to cancel, any cancellation fee, and the renewal price." },
      ],
    },
  ],
  "money-basics-with-ai/comparing-options": [
    {
      type: "card",
      title: "Compare total cost over the same time span",
      body: [
        "The monthly price is the number sellers put in big letters, and it is rarely the whole story. A fair comparison puts every option over the same time span and counts everything: monthly fees, setup or activation charges, equipment, discounts that expire, and costs of leaving. Then it divides by something meaningful, like cost per line, per visit or per month.",
        "This is where AI saves effort, but only if you give it the facts. A model asked 'which plan is cheapest?' answers from memory and general patterns, which may be out of date or wrong for your area. A model given the real offers can do the arithmetic, line them up in a table and tell you which is cheaper under which assumptions.",
        "Add what matters to you. Maybe you value data allowance, flexibility to cancel, or a short contract more than the lowest price. Tell the AI, and ask for a table with a column for each of your priorities, not a single winner.",
      ],
      example: [
        { label: "Prompt", text: "Compare over 12 months for 2 lines. Plan A: $55/month, 10GB each, $30 activation fee. Plan B: $65/month, unlimited data, no fees, $10 off after month 6. Show total cost for each and what I'd pay per line. Note any assumption you make." },
        { label: "Check", text: "A: 55 x 12 + 30 = 690. B: 65 x 12 - 10 x 6 = 720. Close, so data needs may decide it." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Which assumptions can flip the answer",
      body: [
        "After the first table, ask what would change the ranking. Maybe Plan A gets cheaper if you use under 10GB, but a data overage fee would erase the saving. Maybe Plan B wins only if you stay the full year. The best use of the AI is to surface these break-even points so you can test them against your own habits.",
        "Then verify. Prices, promotions and terms change often, and the AI cannot see the live offer page. Open the provider's own pages and check the numbers you gave it, plus the items it may not have: cancellation fees, price rises after the promotion, credit checks, device payments. If a figure matters, ask the provider in writing.",
        "Be wary of one-sided sources. Old forum posts and review sites that earn commission may not match the current terms. The provider's contract is the authority, and independent consumer organizations are a good second source.",
      ],
      example: [
        { label: "Follow-up", text: "At what monthly data use does Plan B become cheaper than A if A charges $10 per extra GB? Show the calculation." },
      ],
    },
  ],
  "money-basics-with-ai/why-ai-isnt-a-financial-advisor": [
    {
      type: "card",
      title: "Explaining a concept versus advising a person",
      body: [
        "There is a real difference between 'what is an index fund?' and 'should I buy one with my savings?'. The first is general knowledge that is the same for everyone. The second depends on your income, debts, emergency fund, tax situation, timeline, how you would feel about a 30 percent drop, and what you already own. A chatbot does not know those things unless you tell it, and even then it cannot verify them.",
        "A licensed professional also has duties a chatbot lacks. Depending on the role and country, advisers may be regulated, required to act in your interest, insured, and answerable if they get it wrong. A model carries none of that. It can also be confidently wrong, out of date on rules and limits, and prone to producing smooth text that sounds like expertise.",
        "So use AI to learn the vocabulary and the mechanics, and use professionals to apply them to you. That split gets you most of the value with little of the risk.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using AI to prepare for the professional, and spotting scams",
      body: [
        "A great use of a chatbot is meeting preparation. Ask it to explain a term, then to draft questions: What fees do you charge and how are you paid? What are the risks if this goes badly? What would you do if you were me, and why? Are you required to act in my best interest? Bring the questions and your real numbers to a qualified adviser, accountant or nonprofit credit counsellor.",
        "Also learn the scam pattern, because 'AI' is now used as bait. Warning signs include guaranteed returns, high monthly profits, pressure to act today, secrecy, payment in crypto or gift cards, and an 'AI trading bot' you must fund. Real investments carry risk and no honest provider guarantees a monthly gain. If a promise sounds too good, verify the firm with your country's financial regulator before sending any money.",
        "If you have already sent money or shared bank details, contact your bank immediately and report it to the relevant consumer protection agency. Do not pay a 'recovery fee' to anyone who contacts you offering to get the money back, since that is a second scam.",
      ],
      example: [
        { label: "Prompt", text: "Explain what an index fund is in plain words. Then give me 5 questions to ask a financial adviser about whether one fits a 5-year goal. Don't tell me what to buy." },
      ],
    },
  ],
  "health-info-carefully/a-diagnosis-in-plain-words": [
    {
      type: "card",
      title: "Turning jargon into questions",
      body: [
        "Medical language is dense on purpose: it is precise for clinicians. But when a letter says 'mild hypercholesterolemia' or a result is flagged 'borderline', that precision does nothing for a patient. This is a good use for AI: it can translate terms, explain what a test measures in general, and describe what words like 'benign', 'chronic' or 'acute' mean.",
        "Ask it to explain at your level, and to separate what the term means from what it means for you. The AI can answer the first part. Only a clinician who knows your history can answer the second. Good follow-up requests are: what does this test usually measure, what are common reasons a result might be outside the reference range, and what should I ask my doctor?",
        "Always begin with the words you were actually given, not a list of symptoms. Pasting 'my results say X' is safer than asking an AI to work out what is wrong, because the diagnosis has already come from someone who examined you.",
      ],
      example: [
        { label: "Prompt", text: "My results letter says 'borderline high LDL cholesterol'. Explain what LDL is in simple words, what 'borderline' generally means, and give me 4 questions to ask my doctor. Don't tell me what to do about it." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Checking what you learn, and knowing when to stop typing",
      body: [
        "Treat what you read as background, not a conclusion. Check key facts against a reputable public health source such as your national health service or a major hospital's patient pages, and write down anything that does not match what your clinician said. Disagreement is a good reason to ask a question, not to decide who is right.",
        "Pay attention to your own state. If you feel seriously unwell, or something is rapidly getting worse, skip the chatbot and contact emergency services or a nurse line. AI cannot see you, take your pulse, or notice how you look. Symptoms can also be dismissed by a model as 'probably nothing' when they are not.",
        "Protect your privacy as you go. Remove your name, date of birth, insurance numbers and address before pasting anything. Many apps store conversations, and health data is among the most sensitive kind. If an app does not clearly explain how it uses your data, use a general description instead of the actual document.",
      ],
      example: [
        { label: "Safer paste", text: "A lab report lists: LDL 3.9 mmol/L, flagged 'borderline high'. (Name, date of birth and ID removed.)" },
      ],
    },
  ],
  "health-info-carefully/questions-for-your-doctor": [
    {
      type: "card",
      title: "What makes a symptom story useful to a clinician",
      body: [
        "Clinicians reason from patterns, and the pattern is in the details. Useful information includes: what the symptom is, when it started, how it changes over a day or week, how severe it is on a scale, what makes it better or worse, what you have already tried, related symptoms, and anything relevant in your history such as medicines, allergies or family conditions. 'Headaches' is a start. 'Pressure behind my eyes most afternoons for two weeks, worse after screens, better after a walk' is a story.",
        "AI can help you organize this. Dump your thoughts in messy form, then ask it to arrange them into a short timeline plus a list of questions. It can also suggest details you forgot to track, such as sleep, caffeine and stress, so you can note them over the next few days.",
        "It should not diagnose. Ask for structure, not conclusions: 'help me organize', not 'what do I have'. If it offers possible causes anyway, treat them as topics to raise with the clinician, never as a result.",
      ],
      example: [
        { label: "Prompt", text: "Help me prepare for a 10-minute appointment. Trouble sleeping for 3 weeks, wake around 3am, worse when stressed, caffeine after lunch, no medicines. Turn this into a short summary I can read aloud, plus 5 questions. Don't suggest a diagnosis." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using the list in the room",
      body: [
        "Put your top question first. Appointments run short and the thing you came for can get crowded out. Write a two-line summary at the top, then the questions in priority order, and leave space to write the answers. Bring a printed copy or keep it on your phone, and tell the clinician at the start that you have a few questions so they can plan the time.",
        "Useful questions are open and concrete: what could be causing this, what tests might help and what will they tell us, what are my options, what are the risks of each, what should I watch for, and when should I come back or call? Ask them to explain anything unclear. Taking notes, or asking permission to record where allowed, helps, as people forget much of what they hear in a clinic.",
        "Afterward, you can paste your own notes back to the AI and ask for a plain summary of what you were told, then check anything you doubt with the clinic or pharmacist. Do not use it to override the plan. If you have doubts about a treatment, say so to the clinician or ask about a second opinion.",
      ],
      example: [
        { label: "Question list", text: "1. What could be causing this? 2. Which test would help most, and what would it change? 3. What can I try at home first? 4. What signs mean I should call sooner?" },
      ],
    },
  ],
  "health-info-carefully/red-flags-when-to-get-help": [
    {
      type: "card",
      title: "Three levels of response, and why a chatbot isn't one of them",
      body: [
        "Think of health concerns in three tiers. Emergency: act now, call your local emergency number. Examples include chest pain or pressure, severe trouble breathing, signs of a stroke (face drooping, arm weakness, slurred speech), severe bleeding, a seizure, a serious allergic reaction, or thoughts of harming yourself. Urgent or soon: contact a doctor or nurse line today or within a day or two, such as a fever that will not settle or a new medicine making you feel ill. Routine: ask in an ordinary appointment, or look up general information.",
        "A chatbot fits only the routine tier, for learning and preparing. It cannot examine you, hear your breathing, or notice that your speech is off. In an emergency, the minutes spent typing are minutes lost. And if you are unsure which tier something falls in, treat it as the higher one and call a professional, who is trained to triage.",
        "Mental health emergencies count too. If you are thinking about suicide or self-harm, contact local emergency services or a crisis line in your country right away, or reach out to someone you trust to stay with you.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Reassurance is the dangerous part",
      body: [
        "The riskiest AI reply is not an alarming one, it is a soothing one. A model tends to give a calm, plausible explanation for whatever you describe, and 'this is probably nothing' sounds authoritative. But the model has seen only your words, not your color, your breathing or your history, and it cannot tell the rare serious case from the common harmless one.",
        "Your own sense counts for a lot. If you feel that something is wrong, or a symptom is new, severe or getting worse, get a person involved even if a chatbot says otherwise. Do not shop for a second chatbot that agrees with you. Also do not wait to see if it passes when the symptom is on the emergency list.",
        "Good preparation helps in a crisis. Keep a short written list: your local emergency number, your doctor's phone, a nurse advice line if your insurer or clinic has one, your allergies and regular medicines, and an emergency contact. Put it somewhere other people in your home can find it.",
      ],
      example: [
        { label: "Your card", text: "Emergency: [local number]. Doctor: [phone]. Nurse line: [phone]. Allergies: [list]. Medicines: [list]. Contact: [name, phone]." },
      ],
    },
  ],
  "health-info-carefully/never-a-replacement-for-a-professional": [
    {
      type: "card",
      title: "Preparing versus deciding",
      body: [
        "Every health request falls on a line. On one side is preparation: understanding a report, organizing your symptoms, drafting questions, summarizing your own notes, learning how a type of medicine generally works. On the other side is decision: whether to start, stop or change a medicine, what dose to take, whether a symptom is dangerous, what your diagnosis is. The first side is where AI helps. The second side belongs to someone who has examined you, knows your history and is accountable.",
        "The decision side carries real risks. Medicines interact, doses depend on weight, age and kidney function, and 'natural' supplements can change how prescribed drugs work. A model can state a dose or a safety claim fluently and be wrong. Even a well-meaning answer may not account for the one thing in your history that matters.",
        "A pharmacist is an underused resource for medicine questions. They can check interactions in minutes, often without an appointment, and explain how and when to take a medicine.",
      ],
      example: [
        { label: "Decision (avoid)", text: "My blood pressure is 150/95. Should I stop my medication?" },
        { label: "Preparation (good)", text: "My home readings this week were 148/94, 152/96, 150/95. Write a short note for my doctor with the readings, my current medicine name, and 3 questions I should ask." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Protecting your health data",
      body: [
        "Health information is some of the most sensitive data you have, and many apps are not covered by the same privacy rules as a clinic. Before using an AI tool, check whether it saves your chats, whether they can be used to train models, who can see them, and how to delete them. If the answers are unclear, share less.",
        "Practical habits: leave out your name, date of birth, address, insurance or ID numbers, and photos with identifying details. Describe your situation in general terms, such as 'a 40-year-old with high blood pressure', rather than uploading a full record. Do not paste another person's health details without their permission.",
        "When you are done, use what you learned the right way: bring the summary and questions to your doctor or pharmacist, write down what they say, and follow their instructions, not the chatbot's. If the AI and the professional disagree, ask the professional to explain. They know your whole picture.",
      ],
      example: [
        { label: "Safer prompt", text: "A man in his 50s on a blood pressure tablet has had readings around 150/95 all week. Help me write a note for his doctor and 3 questions. I will not change any medicine on my own." },
      ],
    },
  ],
  "learn-anything/personal-tutor-mode": [
    {
      type: "card",
      title: "Telling versus teaching",
      body: [
        "If you ask 'explain compound interest,' you get a tidy lecture, and it feels like learning because the words make sense as you read them. But understanding something and being able to use it are different, and the difference only shows up when you have to produce an answer. A human tutor does not just talk: they ask what you know, give you a small piece, ask a question, and adjust.",
        "You can ask an AI to work this way. Start with your level ('I understand percentages but not exponents'), ask for one step at a time, and tell it to finish each step with a question and wait for your reply. Then it can notice where you went wrong and adapt. Ask it to give hints before answers, so you do the thinking.",
        "Another useful trick is to ask it to start with a quick diagnostic: three questions that find out what you already know. Then it can skip what you have mastered and spend time on the gaps.",
      ],
      example: [
        { label: "Prompt", text: "Be my tutor for compound interest. First ask me 3 short questions to find my level. Then teach one idea at a time with a small numeric example, end each step with a question, and wait for my answer. Give hints before answers." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "When a step does not make sense",
      body: [
        "Confusion is information, and the best response is specific. Instead of 'I don't get it,' say where it broke: 'I follow up to the part where you multiply by 1.05, but not why 1.05.' A precise question gets a precise answer. Other strong moves: ask for a different example, ask for the simplest case with tiny numbers, ask what the idea is not, or explain it back in your own words and ask the AI to point out errors.",
        "Stay a little skeptical. A tutor model can be wrong, especially on advanced or niche topics, and it may agree with a wrong answer if you push confidently. Check key facts against your textbook or a trusted source, and be suspicious if it never corrects you. Real learning includes being told 'not quite.'",
        "Finish each session by testing yourself without help. Close the chat and try three problems from memory, or ask the AI tomorrow for a new quiz on yesterday's topic. Spacing it out is what makes the learning last.",
      ],
      example: [
        { label: "Specific follow-up", text: "I follow everything until you multiply by 1.05. Why 1.05 and not 0.05? Show it with a 100 dollar example, one year at a time." },
      ],
    },
  ],
  "learn-anything/language-practice-role-play": [
    {
      type: "card",
      title: "Setting up a role-play that teaches",
      body: [
        "Speaking a language is a skill trained by doing it, and it works best in realistic situations with a clear goal. A good role-play has four parts: the language and your level, the scene, the role the AI plays, and the rules for how it should behave. 'You are a cafe worker in Mexico City. I'm a beginner. Use short sentences and common words. Wait for my reply each time' makes a very different practice session from 'speak Spanish with me.'",
        "Decide how corrections work. Immediate correction interrupts the flow, which is tiring for beginners. A common compromise is to let the chat run in the target language, then have the AI list your three main mistakes at the end with the corrected version. Or ask it to correct only errors that block understanding. You can also ask it to switch to your own language to explain a point and then return.",
        "Gradually raise the difficulty: ask for faster replies, more slang, a mistake in the order (the shop is out of your item), or a longer back-and-forth.",
      ],
      example: [
        { label: "Prompt", text: "Role-play: you are a cafe worker in Madrid, I'm a beginner. Speak only Spanish in short sentences. After 8 exchanges, stop and list my 3 biggest mistakes with corrections and one tip each." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What AI gets wrong, and who to ask",
      body: [
        "AI is usually strong in widely used languages and weaker in smaller ones, in regional varieties and in current slang. It can sound too formal or textbook-like, give you a phrase nobody says, or confidently explain a grammar rule wrongly. It also corrects what you type, not how you sound, so pronunciation needs a different check, such as a teacher, a language partner or a speech tool you trust.",
        "Use a simple verification habit. For anything that matters, like an email to a landlord, a presentation, a medical or legal phrase, or a message to a host family, have a teacher or native speaker read it. For everyday phrases, search the phrase in quotes or look at a reliable dictionary and see whether real speakers use it.",
        "Keep a log of mistakes and phrases you want to remember. Ask the AI each week to build a short quiz from your own errors. That turns random practice into a loop that targets your weak spots.",
      ],
      example: [
        { label: "Check", text: "You said 'Estoy caliente.' Is that natural in this setting? Give me 3 ways a native speaker would say I feel hot, and tell me which is polite." },
      ],
    },
  ],
  "learn-anything/flashcards-and-quizzes": [
    {
      type: "card",
      title: "Why retrieval beats rereading",
      body: [
        "Rereading feels easy, and that ease fools you: the text is in front of you, so it looks familiar, and familiarity is mistaken for knowing. Retrieval practice means trying to pull the answer out of your own memory before you look. It is harder and feels worse, which is part of why it works. Combine it with spacing, meaning you revisit material over days instead of cramming it once, and you remember much more.",
        "AI makes the setup cheap. Paste your notes or a chapter summary, and ask for flashcards or practice questions. The important instructions are about the process: one question at a time, wait for your answer before revealing anything, mark it right or wrong with a short reason, and bring back the ones you missed later in the session.",
        "Mix question types, too. Definitions are a start, but harder cards ask you to apply an idea, explain why, or compare two concepts, which is closer to what exams ask.",
      ],
      example: [
        { label: "Prompt", text: "Quiz me on the parts of a cell, beginner level, from the notes below. One question at a time. Wait for my answer, tell me if I'm right with a one-line reason, and repeat the ones I miss at the end. Mix definitions with 'why' questions." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Keeping the cards accurate and the schedule honest",
      body: [
        "AI-made cards can be wrong. Sometimes the error is obvious, and sometimes it is subtle: a swapped term, a wrong date, an oversimplified rule. The risk is high because you will memorize exactly what the card says. Spot-check a sample against your textbook or class notes, especially anything likely to be on a test, and fix or delete bad cards. It also helps to ask the AI to base questions only on the text you pasted and say 'not in the notes' when it is unsure.",
        "Then set a schedule. A simple pattern is to review new cards the same day, again the next day, then after three days, a week and two weeks, moving cards you answer correctly to longer gaps and missed cards to shorter ones. Many flashcard apps do this automatically; you can import AI-generated cards into one.",
        "Keep sessions short and frequent. Fifteen minutes a day beats two hours the night before. After a quiz, ask yourself which topics felt shaky and ask for a focused set on exactly those.",
      ],
      example: [
        { label: "Grounded", text: "Use only the notes I pasted. If an answer isn't in them, say 'not in the notes' instead of guessing." },
      ],
    },
  ],
  "learn-anything/explanations-at-your-level": [
    {
      type: "card",
      title: "What 'level' really means in a prompt",
      body: [
        "When you do not say who you are, an AI defaults to a generic textbook voice: correct, abstract, dense. Level is more than age or grade. It is what you already know, what vocabulary you are comfortable with, what you want to do with the idea, and what kind of explanation helps you: a story, a diagram in words, an analogy, a worked example, or a formal definition.",
        "A strong request names these. 'I'm an adult with no economics background, I know what a salary is, explain inflation using groceries, under 100 words.' That gives the model a starting point, a bridge to build from, a style and a limit. If the answer is too simple, ask for the next layer: 'now explain it the way a first-year economics student would see it.'",
        "Layering is a good habit. Start with a plain-language version, then ask for the technical term, then for a deeper mechanism. Each step builds on one you have.",
      ],
      example: [
        { label: "No level", text: "Explain inflation." },
        { label: "With level", text: "Explain inflation like I'm a smart adult who never took economics. Use a grocery example, under 100 words. Then give me the one technical term I should learn next." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Closing the gap, then proving it",
      body: [
        "If an explanation is still fuzzy, resist asking for the same thing again. Change something: a different analogy, a smaller example, a picture in words, or a request for what the idea is not. You can also ask the AI to find the prerequisite: 'what is the one idea I need first?' Often confusion comes from a missing earlier piece, not from the current one.",
        "Analogies are powerful and slightly dangerous. They help you build a first picture, but every analogy breaks somewhere. Ask the model where its analogy fails, so you do not carry a false rule forward. And for facts that matter, check a trusted source, since a smooth explanation can still contain mistakes.",
        "The real test of understanding is whether you can reproduce it. Close the chat and explain the idea out loud or in writing in your own words, then paste it back and ask the AI to point out errors and gaps. That feedback loop is far more reliable than the feeling of 'I get it.'",
      ],
      example: [
        { label: "Teach-back", text: "Here's my explanation of inflation: 'prices go up so money buys less.' What's missing or wrong? Give me one question that would test whether I really get it." },
      ],
    },
  ],
  "job-hunting/resume-and-cover-letter": [
    {
      type: "card",
      title: "From duty to achievement, using only facts",
      body: [
        "A resume bullet that lists a duty ('Helped with the food drive') tells a reader what your role was. A strong bullet tells what you did, how, and what changed. The shape that works is: strong verb, what you did, scale or result. 'Organized a school food drive: recruited 12 volunteers and collected about 400 cans for the local pantry.' Numbers help when they are real. If you do not have one, a clear outcome or a specific detail works too.",
        "AI is good at the wording. Give it the raw facts: what you did, who was involved, what happened, any numbers you know. Ask for three versions of the bullet at different lengths and a plain verb at the start. Do not ask it to 'make this impressive,' because it will fill the gap with invented scale, such as percentages and dollar figures you never measured.",
        "Add a firm rule to the prompt: use only the facts I gave you, and mark anything you would like me to confirm. Then you decide what stays.",
      ],
      example: [
        { label: "Raw facts", text: "I helped organize our school's food drive. About 12 students helped, we put boxes in each classroom, and we collected roughly 400 cans." },
        { label: "Prompt", text: "Rewrite as 3 resume bullets, each under 20 words, starting with a strong verb. Use only the facts above. Don't add numbers or tools I didn't mention." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Tailoring without lying, and the truth check",
      body: [
        "Tailoring means choosing which true things to show, not creating new ones. Paste the job post and your real experience, and ask the AI to find overlaps: which of my experiences match the main requirements, and what words does the post use for them? Many employers use software that scans for matching terms, so mirroring the post's wording where it truly describes your work helps. A cover letter then connects two or three of those matches in a short story about why you want this role.",
        "Now do the truth check. Read every line and ask whether you could talk about it for two minutes in an interview. Models like to add tidy skills ('proficient in data analysis') and flattering claims. Delete anything you cannot defend. Employers check references, test skills and ask follow-ups, and a false claim found later can lose an offer or a job.",
        "Finally, fix the voice. Read the cover letter aloud, remove stock openings like 'I am writing to express my interest,' and add a real reason you want this company. A letter that could be sent to any employer is weaker than a shorter one that could only be sent to this one.",
      ],
      example: [
        { label: "Defend test", text: "Bullet says: 'Managed a $5,000 budget.' Could I explain where the money came from, what I decided and what happened? If not, remove or correct it." },
      ],
    },
  ],
  "job-hunting/mock-interviews-by-voice": [
    {
      type: "card",
      title: "Structuring an answer so it lands",
      body: [
        "Most interview questions about the past ('Tell me about a time you...') are looking for evidence. STAR gives that evidence an order. Situation: one or two sentences of context. Task: what you were responsible for. Action: what you personally did, step by step, with 'I' rather than 'we'. Result: what happened, with a number or a concrete outcome, and what you learned.",
        "The most common errors are spending most of the time on the situation, describing what the team did instead of what you did, and ending without a result. Aim for about two minutes, with the action as the longest part. Prepare four or five stories that can flex across questions about teamwork, a mistake, a conflict, a deadline and a time you led.",
        "Practice out loud, because speaking differs from thinking. Filler words, rambling and unclear endings only show up when you actually talk. A voice mode, or a recording you transcribe, shows how you sound, and typing answers still helps with content.",
      ],
      example: [
        { label: "Prompt", text: "Act as an interviewer for a customer service role. Ask one question at a time and wait. After each of my answers, give 3 lines of feedback: clarity, length, and whether I covered Situation, Task, Action and Result. Then let me try again." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Turning feedback into a better second try",
      body: [
        "The gain comes from repeating an answer after feedback, not from taking more questions. Ask for one thing to fix at a time, such as 'my result was missing' or 'too long,' redo the answer, and compare. Ask the AI to time-box: 'Answer in under 90 seconds.' Keep the revised version as a bullet outline, not a script, so it stays natural.",
        "Judge the feedback itself. A model may praise everything or invent a standard that does not apply to your field. Ask it to be strict, to tell you what a skeptical interviewer would doubt, and to give a score with a reason. Then check it against people: practice with a friend, a teacher, a career center or a mentor, who can see your eye contact, tone and nerves, which a chat cannot.",
        "Prepare for the other direction too. Ask the AI to list likely questions for this exact job and to make follow-ups out of your answers, such as 'What would you do differently?' Interviewers push on specifics, so make sure yours are true and remembered.",
      ],
      example: [
        { label: "Before", text: "We worked together and it went well in the end." },
        { label: "After", text: "I split the project into 3 parts, took the data section, and finished it two days early, so the group had time to rehearse. We got the top mark in our class." },
      ],
    },
  ],
  "job-hunting/researching-companies": [
    {
      type: "card",
      title: "What to learn before an interview, and where to get it",
      body: [
        "Employers do not expect you to know everything, but they notice whether you did basic homework. Aim to answer five questions: what does the company do and for whom, how does it make money, what are its recent news and priorities, who are its competitors, and what does this role contribute? The role matters most. A line like 'this team clearly needs someone who can handle high call volume' shows you read the post.",
        "AI is a good organizer. Paste the job post and ask it to pull out the top responsibilities, the skills it emphasizes, the likely challenges of the role, and questions you could ask. It can also draft a one-page brief template that you then fill in from real sources.",
        "Those real sources are the company's own website, its recent press releases or blog, a business news search, and reviews from current and former employees. Recent facts, such as leadership, layoffs, funding or product launches, change often. A model may be out of date or confuse the company with a similarly named one, so those facts have to come from a primary source.",
      ],
      example: [
        { label: "Prompt", text: "Here is a job post for a front desk coordinator at a dental clinic: [paste]. Make a one-page brief: top 5 responsibilities, skills they stress, likely challenges, 5 questions I could ask, and a list of facts I must verify myself." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Verify, then make it personal",
      body: [
        "Go through the verify list. Open the company site and check what it actually sells and where it operates. Search for the last six months of news. Look at two or three employee reviews, keeping in mind that reviews skew toward very happy or very unhappy people. If the AI mentioned something you cannot find, leave it out. Repeating a made-up product launch in an interview is worse than saying nothing.",
        "Now connect the role to your experience. Ask the AI to map your real experience against the top five requirements, then write your own two-sentence answer for 'why this company, why this role.' It should include something specific you learned, and a reason that is true for you, not a generic line about a 'dynamic team.'",
        "Questions you ask the interviewer are a signal as well. Good ones are specific and about the work: what does success look like in the first 90 days, what is the biggest challenge facing the team, how is feedback given? Avoid questions whose answers are on the homepage. For pay ranges, use reliable sources and the job post itself rather than guesses from a chatbot.",
      ],
      example: [
        { label: "Question", text: "In the first 90 days, what would make you say this hire was a great decision?" },
      ],
    },
  ],
  "job-hunting/negotiation-practice": [
    {
      type: "card",
      title: "What a strong ask contains",
      body: [
        "A good negotiation ask has four parts. Gratitude and interest, so the tone stays warm. A specific number or range, not 'a little more.' A reason grounded in facts, such as the scope of the role, your skills and market data for similar jobs in your area. And an open question that invites a conversation. Apologizing ('sorry, I know this is awkward') and vague asks give the other side nothing to say yes to.",
        "Preparation decides the outcome. Find pay ranges from several reliable sources, such as salary surveys, public pay data, the job post and people in the field, and decide three numbers: your target, your minimum, and your walk-away point. Know what else you would value: start date, remote days, a review at six months, training budget, extra vacation.",
        "AI is a good sparring partner because you can fail safely. Ask it to play a hiring manager with specific behavior: friendly but firm, citing a budget limit. Then practice your opening, the pushback, and your reply.",
      ],
      example: [
        { label: "Opening", text: "Thank you for the offer, I'm excited about the role. Based on the responsibilities and what similar roles pay in this area, I was hoping for $57,000. Is there flexibility there?" },
        { label: "Prompt", text: "Play a hiring manager for a marketing coordinator role. Offer: $52,000. Be polite but push back twice, citing budget. Wait for my replies." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Handling pushback and keeping your details safe",
      body: [
        "Expect 'that's above our range.' Do not argue the number louder. Ask what is flexible: base pay, a signing bonus, a review in six months with agreed goals, extra vacation, remote days, learning budget. Say what matters most to you, and ask for the full offer in writing before deciding. Silence is allowed: you can say 'I'd like a day to think it over' without apology.",
        "Use the role-play to find your weak spots. Does your voice go up when you say the number? Do you fill silence by lowering the ask? After a round, ask the AI to list what was strong and which moments you gave ground too quickly. Then try again with a calmer pace.",
        "Keep sensitive material out of the chat. Use general descriptions: job title, location, a range you found, and your priorities. Do not paste a signed offer letter with names, your Social Security or national ID number, or confidential company details. Remember that a model cannot know what a real manager will do, so use the practice to build your own words and calm, not to predict the response. For contracts, equity or legal terms, get advice from a qualified professional.",
      ],
      example: [
        { label: "Reply to 'above our range'", text: "I understand the budget. If base pay is fixed, could we look at a review in six months with agreed goals, or an extra week of vacation?" },
      ],
    },
  ],
};

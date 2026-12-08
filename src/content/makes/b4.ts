import type { Piece } from "@/lib/types";

export const MAKES_B4: Record<string, Piece> = {
  // bringing-ai-to-your-team
  "bringing-ai-to-your-team/writing-an-ai-policy": {
    title: "Your team's one-page AI policy",
    goal: "Write a one-page AI policy for your team: what is fine, what needs approval, what is never allowed, and who to ask.",
    why: "A policy people actually follow is short and specific. If it says \"use good judgment\" it changes nothing. If it names the data that never gets pasted and a person to ask, people can act on it.",
    prompts: [
      "I lead a team of [number] people doing [kind of work]. Draft a one-page AI use policy with four headings: fine to do, needs approval, never allowed, who to ask. Use plain words.",
      "Here is my draft policy: [paste]. Which rules are too vague to follow? Rewrite each with a concrete example from [kind of work].",
      "List the types of data my team handles ([examples]) and tell me which should never be pasted into an AI tool, and why.",
    ],
    checklist: [
      "It names specific data that must never be pasted, not just 'sensitive data'",
      "It lists which tools are approved and who decides on new ones",
      "A new hire could follow it on day one without asking me anything",
    ],
    placeholder: "Fine to do: ...\nNeeds approval: ...\nNever allowed: ...\nWho to ask: [name], by [how]",
    feeds: 0,
  },
  "bringing-ai-to-your-team/reviewing-ai-work": {
    title: "A pre-send checklist for AI work",
    goal: "Write a short checklist your team runs before any AI-assisted work leaves the team, with who checks what.",
    why: "Review fails when everyone assumes someone else did it. A good checklist is short enough to actually run and names the checks that matter for your kind of work: names, numbers, claims and tone.",
    prompts: [
      "My team produces [kind of work] for [audience]. Draft a 6-item checklist to run before AI-assisted work goes out. Focus on the mistakes AI makes most with this kind of work.",
      "Here is my checklist: [paste]. Which items are too vague to check? Rewrite them so someone can answer yes or no.",
    ],
    checklist: [
      "Each item can be answered yes or no by looking at the work",
      "It says who reviews what, so nobody assumes someone else did",
      "It includes at least one check for facts, names or numbers specific to my work",
    ],
    placeholder: "Before this leaves the team:\n1. Every number matches its source ([who checks])\n2. ...",
    feeds: 1,
  },
  "bringing-ai-to-your-team/measuring-time-saved": {
    title: "A time-saved tracking plan",
    goal: "Design a simple, honest way to measure whether AI saves your team time, including review and fixing time.",
    why: "Savings claims fall apart when they ignore the cleanup. A fair measure counts the whole job, before and after, on a few real tasks. Then you can say what helped and what did not.",
    prompts: [
      "My team does these recurring tasks: [list]. Help me pick 3 to track, and design a before-and-after log that includes review and fix time. Keep it to a few lines per task.",
      "Here is my tracking plan: [paste]. Where could it flatter the AI by leaving out time? What would make the numbers more honest?",
    ],
    checklist: [
      "It names 3 or fewer real tasks, not 'everything we do'",
      "Review and fixing time are counted in the 'after' number",
      "It says how often we measure and what result would make us stop using AI for a task",
    ],
    placeholder: "Task 1: [task]. Before: [minutes]. After, including review and fixes: [minutes]. We check every [week/month].",
    feeds: 2,
  },
  "bringing-ai-to-your-team/training-coworkers": {
    title: "A 45-minute session plan",
    goal: "Plan a 45-minute hands-on session that teaches your coworkers one AI task from their real week, plus your team's rules.",
    why: "People learn from seeing AI do something they did yesterday, not from a tool tour. A good session ends with one habit each person will use tomorrow and a clear line on what never gets pasted.",
    prompts: [
      "My coworkers do [kind of work]. Plan a 45-minute session with minute-by-minute blocks. It should teach one real task from their week, hands-on, and end with our rules on what not to paste.",
      "Here is my session plan: [paste]. Where would a skeptical coworker tune out? Suggest one change to keep them in.",
    ],
    checklist: [
      "It centers on one task my coworkers really did last week",
      "Most of the 45 minutes is hands-on, not me talking",
      "It ends with one habit each person commits to and the rules on what not to paste",
    ],
    placeholder: "0-5: Show [task] done the old way\n5-20: Everyone tries it on their own example\n...\n40-45: One habit I'll use tomorrow",
    feeds: 3,
  },
  "bringing-ai-to-your-team/shadow-ai-risks": {
    title: "A shadow AI check-in",
    goal: "Write a friendly way to find out which AI tools your team already uses quietly, and what you will do with the answers.",
    why: "People use unapproved tools because they solve a real problem. If the check-in feels like an inspection, people hide things. A good one is curious, safe to answer honestly, and offers a better option.",
    prompts: [
      "My team of [number] probably uses AI tools nobody approved. Draft a short, non-judgmental check-in message and 5 questions that make it safe to answer honestly.",
      "Here is my check-in: [paste]. Does anything in it sound like blame? Rewrite those lines. Also add what I'll do if someone names a risky tool.",
    ],
    checklist: [
      "It says plainly that nobody gets in trouble for answering",
      "It asks what the tool helps with, not just which tool",
      "It says what happens next, like approving, replacing or retiring the tool",
    ],
    placeholder: "Hi team, I'm not looking to catch anyone. I want to know which AI tools help you so we can...",
    feeds: 3,
  },

  // image-generation
  "image-generation/subject-style-light-framing": {
    title: "Your four-dial image prompt",
    goal: "Write one image prompt that names the subject, style, light and framing for a picture you actually need.",
    why: "Every dial you skip is a guess the AI makes for you. A good prompt decides what matters and leaves the rest open on purpose. Specific words like \"low sun through a window\" beat \"nice lighting\".",
    prompts: [
      "I need an image for [purpose]. Help me write a prompt with four parts: subject, style, light, framing. Ask me one question for each part before writing it.",
      "Here is my image prompt: [paste]. Which of the four dials is weakest? Give me three stronger wordings for it.",
    ],
    checklist: [
      "All four dials are in my prompt: subject, style, light, framing",
      "Each dial uses a specific word, not 'nice' or 'cool'",
      "I can say what the image is for in one sentence",
    ],
    placeholder: "Subject: ...\nStyle: ...\nLight: ...\nFraming: ...\nFor: ...",
    feeds: 1,
  },
  "image-generation/editing-part-of-a-picture": {
    title: "A change-one-thing edit request",
    goal: "Write an edit request that changes one part of an image and says exactly what must stay the same.",
    why: "Edits go wrong when you only say what you want changed. Naming what to keep, like the pose, the colors or the face, protects the parts you already like.",
    prompts: [
      "I have an image of [describe it]. I want to change only [one thing]. Write an edit instruction that says what to change and lists what must stay exactly the same.",
      "Here is my edit instruction: [paste]. What did I forget to say should stay the same?",
    ],
    checklist: [
      "It changes exactly one thing",
      "It lists at least two things that must stay the same",
      "I tried it and wrote down what it got wrong",
    ],
    placeholder: "Change: ...\nKeep exactly: ...\nDo not add: ...",
    feeds: 2,
  },
  "image-generation/keeping-a-character-consistent": {
    title: "A character sheet for your set",
    goal: "Write a character or subject sheet you can paste into every prompt so your four images feel like one set.",
    why: "The model forgets between pictures, so the sheet does the remembering. It works when it lists visible, checkable details like colors, clothes and shapes, not feelings like \"kind-looking\".",
    prompts: [
      "My image set is about [subject or character]. Write a 5-line character sheet of visible details only: shapes, colors, clothing, one distinctive mark. Short enough to paste into every prompt.",
      "Here is my sheet: [paste]. Which lines are too vague for an image model to follow? Make each one visible and specific.",
    ],
    checklist: [
      "Every line describes something you could see in a picture",
      "It has one distinctive detail that would make the character easy to spot",
      "It is short enough to paste into all four prompts",
    ],
    placeholder: "Hair: ...\nClothes: ...\nColors: ...\nOne distinctive detail: ...\nStyle of drawing: ...",
    feeds: 0,
  },
  "image-generation/logos-stickers-and-posters": {
    title: "A logo or sticker brief",
    goal: "Write a design brief for a simple logo or sticker for [your project] that still works when it is tiny.",
    why: "A mark has to survive a phone icon. That means few shapes, flat colors and almost no words. A brief that sets those limits up front saves rounds of fixing wobbly AI lettering.",
    prompts: [
      "I need a logo or sticker for [project]. Write an image prompt for it: one bold shape, 2 or 3 flat colors, thick outline, plain background, and at most [number] words of text.",
      "Here is my brief: [paste]. Will this still read at the size of a phone icon? What would you cut?",
    ],
    checklist: [
      "It asks for one clear shape and flat colors",
      "It keeps any text to a few short words I can fix by hand",
      "I looked at the result shrunk small and could still tell what it was",
    ],
    placeholder: "One bold shape: ...\nColors (max 3): ...\nText (max 3 words): ...\nBackground: plain white",
    feeds: 1,
  },
  "image-generation/copyright-and-credit": {
    title: "Your credit line and rights note",
    goal: "Write the credit line for your images and a short note on what the AI did, what you decided and what you changed.",
    why: "Honest credit builds trust and keeps you safe when rules differ by place. A good note is specific about your choices, so nobody can mistake the AI's part for yours or yours for the AI's.",
    prompts: [
      "I made [number] images for [purpose] using [tool]. Draft a one-line credit and a 3-sentence note: what the AI generated, what I decided, what I edited by hand.",
      "Here is my credit note: [paste]. Does it overclaim or underclaim my part? Does it copy anyone's character, logo or style by name? Point out any problems.",
    ],
    checklist: [
      "It names the tool and says plainly that AI made the images",
      "It says what I decided and edited myself",
      "None of my prompts copy a living artist's name, a character or a logo",
    ],
    placeholder: "Images made with [tool]. I chose the subject, wrote the prompts and edited ... by hand.",
    feeds: 3,
  },

  // video-generation
  "video-generation/thinking-in-shots": {
    title: "A shot list for 20 seconds",
    goal: "Write a shot list of four to six shots for your 20-second video, one line each, with the reason for every shot.",
    why: "A shot earns its place by doing one job: show where, show who, show how they feel. If you cannot say why a shot is there, cut it. Twenty seconds only has room for what matters.",
    prompts: [
      "My video is about [idea] and lasts 20 seconds. Suggest a shot list of 5 shots. For each: what we see, shot size (wide, medium, close-up) and the one job it does.",
      "Here is my shot list: [paste]. Which shot does the least? What single shot is missing for the story to land?",
    ],
    checklist: [
      "Each shot has one line and one reason for being there",
      "The shots vary in size, not five medium shots in a row",
      "The total feels like 20 seconds, not 60",
    ],
    placeholder: "1. Wide: [where we are]. Job: ...\n2. Close-up: [detail]. Job: ...",
    feeds: 0,
  },
  "video-generation/describing-motion-and-camera": {
    title: "A motion prompt for one shot",
    goal: "Write a video prompt for one shot that names what the subject does and what the camera does as separate things.",
    why: "When subject and camera movement are blended, the model muddles both. Separating them lets you fix one without breaking the other. Keep it to one clear move per shot.",
    prompts: [
      "For this shot: [describe it]. Write a video prompt with three separate parts: what the subject does, what the camera does, and the light. Keep it under 50 words.",
      "Here is my prompt: [paste]. Where am I asking for too many things at once? Rewrite it with one subject move and one camera move.",
    ],
    checklist: [
      "Subject motion and camera motion are written as two separate things",
      "It has exactly one camera move, such as a pan, tilt or slow push in",
      "It says how long the shot lasts",
    ],
    placeholder: "Subject: ...\nCamera: ...\nLight: ...\nLength: 4 seconds",
    feeds: 1,
  },
  "video-generation/storyboard-to-clip": {
    title: "A sketch-to-prompt for each shot",
    goal: "Turn your shot list into one clip prompt per shot, repeating the same character, setting and light details in each.",
    why: "Consistency comes from repeating yourself. If the jacket is red in one prompt and left out of the next, the clips will not match. A shared details block you paste into every prompt does the work.",
    prompts: [
      "My video has these shots: [list]. Write a short 'shared details' block (character, setting, light, style), then one prompt per shot that starts with that block.",
      "Here are my prompts: [paste]. Where do the details drift between shots? Fix any mismatches.",
    ],
    checklist: [
      "Every prompt begins with the same shared details block",
      "Each prompt describes one action, not a whole scene",
      "Reading them in order tells the story I planned",
    ],
    placeholder: "Shared: [character, setting, light, style]\nShot 1: [shared] + [action]\nShot 2: ...",
    feeds: 1,
  },
  "video-generation/editing-ai-clips-together": {
    title: "A cut list with fixes",
    goal: "Plan the edit of your clips: order, where to trim, how long each runs, the sound, and what you will do when a clip fails.",
    why: "AI clips are raw footage. The edit hides glitches by cutting before they show. A plan that expects some clips to fail, and says what you will do about it, keeps one bad shot from sinking the video.",
    prompts: [
      "I have [number] AI clips for a 20-second video about [idea]. Help me plan the edit: order, trim points, seconds per clip, music or sound, and a backup for any clip with glitches.",
      "Here is my edit plan: [paste]. If shot [number] comes out badly, what is the cheapest fix that keeps the story working?",
    ],
    checklist: [
      "Each clip has a start and end trim, so no weird first or last frames",
      "The lengths add up to about 20 seconds",
      "It names a fallback for at least one clip that might fail",
    ],
    placeholder: "Shot 1: trim to 3s, cut when [moment]\nSound: ...\nIf shot 3 fails: ...",
    feeds: 2,
  },
  "video-generation/deepfake-rules": {
    title: "Your consent and label note",
    goal: "Write a short note listing whose likeness is in your video, who agreed, what is generated, and the label you will show.",
    why: "Real people need real permission, and viewers deserve to know what was made by a model. A clear note settles both before anyone asks. If you cannot name who agreed, take the person out.",
    prompts: [
      "My video shows [what is real and what is generated]. Draft a short note that covers: whose face or voice appears, who gave permission, what is AI-made, and a one-line label for viewers.",
      "Here is my note: [paste]. Is there any place where a viewer could think a real person said or did something they did not?",
    ],
    checklist: [
      "Every real person in the video is named, with how they agreed",
      "It says which parts are generated and which are real",
      "The label is short enough to show on screen or in the caption",
    ],
    placeholder: "Real people: ... (agreed by ...)\nGenerated: ...\nLabel on the video: 'Made with AI: ...'",
    feeds: 3,
  },

  // music-voice-and-podcasts
  "music-voice-and-podcasts/describing-a-song": {
    title: "A music brief for your intro",
    goal: "Write a music brief for your podcast intro: genre, mood, tempo, instruments and where in the show it plays.",
    why: "Music tools respond to feel more than labels. \"Slow acoustic guitar, warm and hopeful, 8 seconds, fades under a voice\" gives something to aim at. \"Nice intro\" gives a coin flip.",
    prompts: [
      "My podcast is about [topic] for [audience]. Write a music brief for a 10-second intro: genre, mood, tempo, 3 instruments, and what it should not sound like.",
      "Here is my music brief: [paste]. Which words are too vague for a music tool? Replace them with sounds a person could hear.",
    ],
    checklist: [
      "It names mood, tempo and at least two instruments",
      "It says how long it runs and what it sits under or leads into",
      "It says one thing the music should not sound like",
    ],
    placeholder: "Mood: ...\nTempo: ...\nInstruments: ...\nLength: 10 seconds, fades under my voice\nNot: ...",
    feeds: 2,
  },
  "music-voice-and-podcasts/lyrics-with-ai-help": {
    title: "A sing-it-aloud lyric check",
    goal: "Write four lines of a song or jingle for [your project], then mark where each line is hard to say or sing.",
    why: "Words that look fine on the page can trip the tongue. The test is out loud: do the stressed words land on the beat, and do the lines fit one breath? Your ear is the editor here, not the AI.",
    prompts: [
      "Help me write a 4-line jingle about [topic] with about [number] syllables per line. Give me three options, and mark the stressed syllables in each.",
      "Here are my lines: [paste]. Which line is hardest to sing in one breath? Offer two ways to shorten it without losing the meaning.",
    ],
    checklist: [
      "I read every line out loud, at the speed it would be sung",
      "Each line has a similar number of syllables",
      "Nothing in it sounds like a line that could be about anything",
    ],
    placeholder: "Line 1 (8 syllables): ...\nLine 2 (8): ...\nLine 3 (8): ...\nLine 4 (8): ...",
    feeds: 2,
  },
  "music-voice-and-podcasts/ai-voices-and-consent": {
    title: "A voice rules note",
    goal: "Write rules for who or what voices each part of your episode, and what consent you need for any voice that is not yours.",
    why: "A voice belongs to a person. Cloning one without a clear yes is how harm and scams happen. A short rules note keeps you clear on whose voice is whose, and what you will tell listeners.",
    prompts: [
      "My podcast has these parts: [list]. Help me decide who or what voices each one (me, a guest, an AI voice). For any AI voice, list what consent or license I need.",
      "Here are my voice rules: [paste]. Where could a listener be misled about who is speaking? Suggest one fix.",
    ],
    checklist: [
      "Each part of the episode has a named voice: me, a guest or an AI voice",
      "I never copy a real person's voice without their written yes",
      "Any AI voice is clearly labeled for listeners",
    ],
    placeholder: "Intro: my own voice\nGuest quotes: [name], who agreed on [date]\nNarration: AI voice from [tool], labeled in the credits",
    feeds: 2,
  },
  "music-voice-and-podcasts/podcast-scripts-and-edits": {
    title: "A script cleaned for the ear",
    goal: "Take one section of your episode and rewrite it into short spoken lines with marks for pauses and emphasis.",
    why: "Writing for the ear is different from writing for the eye. Short sentences, plain words and room to breathe. If you stumble reading it aloud, a listener will stumble hearing it.",
    prompts: [
      "Here is a section of my episode script: [paste]. Rewrite it for speaking: short sentences, plain words, a mark for each pause. Keep my voice and my facts.",
      "Here is my spoken version: [paste]. Flag any sentence that is too long for one breath, and any word that is hard to say.",
    ],
    checklist: [
      "I read it aloud and did not run out of breath on any line",
      "Pauses are marked where I want the listener to think",
      "It still sounds like me, not like a press release",
    ],
    placeholder: "Here is what most people get wrong. [pause]\nMost people think [X].\nThey're wrong. [beat]\n...",
    feeds: 1,
  },

  // writing-with-ai
  "writing-with-ai/brainstorm-without-losing-your-voice": {
    title: "A premise that is yours",
    goal: "Brainstorm story premises with AI, then pick one and rewrite it in your own words with a detail only you would add.",
    why: "AI hands everyone the same ideas. What makes a premise yours is the twist you add and the details from your own life. Pick the one that bugs you in a good way, then change it.",
    prompts: [
      "Give me 10 story premises about [theme or setting]. Make them unusual, and avoid the most common ones.",
      "Here is the premise I picked: [paste]. Ask me 5 questions that would push me to add details only I would know.",
      "Here is my premise in my own words: [paste]. What is the most generic thing in it? Suggest where I could be more specific.",
    ],
    checklist: [
      "I rewrote the premise in my own words, not the AI's",
      "It has at least one detail from my own life or taste",
      "I can say in one sentence what the main character wants",
    ],
    placeholder: "A [kind of person] who wants [thing], but [obstacle]. The twist only I would add: ...",
    feeds: 0,
  },
  "writing-with-ai/outlines-and-drafts": {
    title: "A five-beat outline you chose",
    goal: "Get a few structures from AI, pick one, and write your own five-beat outline: setup, want, turn, cost, end.",
    why: "An outline is a map you choose, not one you accept. Seeing a few structures lets you decide what your story needs. Then your details fill the beats, and the draft sounds like you.",
    prompts: [
      "My story premise: [paste]. Show me three different ways to structure it in five beats. Do not write the story, just the beats.",
      "Here is my outline: [paste]. Which beat is weakest? What question should I answer before writing it?",
    ],
    checklist: [
      "All five beats are there: setup, want, turn, cost, end",
      "Each beat has one specific event, not a feeling",
      "The ending costs the character something",
    ],
    placeholder: "Setup: ...\nWant: ...\nTurn: ...\nCost: ...\nEnd: ...",
    feeds: 1,
  },
  "writing-with-ai/editing-passes": {
    title: "Your three-pass edit plan",
    goal: "Write a three-pass plan for revising your draft, with one job per pass and the exact ask you will give the AI each time.",
    why: "Asking for \"make it better\" mixes every job and fixes none. A pass has one purpose: structure first, then sentences, then cuts. You decide what to accept, so the story stays yours.",
    prompts: [
      "Here is my draft: [paste]. Pass 1 only: tell me if the order of events works. Do not touch sentences. List up to 3 structural problems.",
      "Pass 2 only: point out sentences in my draft that are clumsy or repeat a rhythm. Quote them. Do not rewrite, just flag.",
      "Pass 3 only: tell me what I could cut without losing the story. Quote each cut and say what it costs.",
    ],
    checklist: [
      "Each pass has one job, written in one sentence",
      "I decided what to accept and what to ignore from the AI's notes",
      "The final pass is about cutting, not adding",
    ],
    placeholder: "Pass 1 (structure): ask the AI ...\nPass 2 (sentences): ...\nPass 3 (cuts): ...",
    feeds: 2,
  },
  "writing-with-ai/feedback-like-an-editor": {
    title: "A reader brief for feedback",
    goal: "Write the ask that makes the AI give editor-style notes on your draft: who the reader is, what you want checked, and no rewriting.",
    why: "Good notes depend on knowing the reader and the goal. Telling the AI to point at problems, not fix them, keeps the pen in your hand. Then you decide which notes are right.",
    prompts: [
      "Act as an editor. My reader is [describe]. My story should make them feel [feeling]. Read this: [paste]. Tell me where they would get bored or confused. Do not rewrite anything.",
      "Here are the AI's notes on my draft: [paste]. Which are probably wrong for my goal? Help me tell the useful ones from the rest.",
    ],
    checklist: [
      "It names who the reader is and what the story should make them feel",
      "It tells the AI to flag problems and not rewrite",
      "I marked which notes I will use and which I am ignoring, with a reason",
    ],
    placeholder: "My reader is... I want them to feel... Tell me where... Do not rewrite. Quote the lines you mean.",
    feeds: 2,
  },
  "writing-with-ai/disclosing-ai-use": {
    title: "Your process notes and disclosure",
    goal: "Write three lines of process notes and one disclosure line saying plainly where AI helped with your story.",
    why: "Honesty about process earns trust. Say what the AI did and what you did, in specific words. Check the rules of wherever you share it, because a school, a magazine and a contest can all differ.",
    prompts: [
      "I used AI to [brainstorm / outline / flag problems] for my story. Draft one plain disclosure line, then help me write 3 process notes about what I decided myself.",
      "Here is my disclosure: [paste]. Is it specific and honest? Does it match what I actually did? Point out anything vague.",
    ],
    checklist: [
      "The disclosure says what the AI did and what I did",
      "I checked the rules of where I will share this story",
      "The notes are specific, with at least one real decision I made",
    ],
    placeholder: "Disclosure: I used AI to brainstorm premises and flag slow spots. I wrote every sentence of the story.",
    feeds: 3,
  },

  // design-and-presentations
  "design-and-presentations/decks-from-an-outline": {
    title: "Six slides that make one point each",
    goal: "Write a six-slide outline for your pitch where every slide has a headline stating its point and names the proof or picture.",
    why: "A good slide headline is a claim, not a label. \"Customers wait 9 days\" beats \"The problem\". If a slide cannot state its point in one line, it is trying to do too much.",
    prompts: [
      "I'm pitching [idea] to [audience]. Draft six slide headlines as full-sentence claims, and for each, suggest what proof or picture would go on it.",
      "Here is my outline: [paste]. Which slide does two jobs? Split or cut it. Which headline is a label, not a claim?",
    ],
    checklist: [
      "Every headline is a full-sentence claim, not a label like 'Overview'",
      "Each slide has one idea and one proof or picture",
      "The six slides make sense read in order without me talking",
    ],
    placeholder: "1. Headline: ... Proof/picture: ...\n2. Headline: ... Proof/picture: ...",
    feeds: 0,
  },
  "design-and-presentations/mockups-and-wireframes": {
    title: "A wireframe in words",
    goal: "Describe a rough layout for your most important slide or screen: what goes where, in what order, and what is biggest.",
    why: "A wireframe forces you to decide what matters most before color and fonts get in the way. The eye should know where to land first. If everything is big, nothing is.",
    prompts: [
      "My most important [slide or screen] needs to make people [do or understand something]. Describe a rough layout in words: what is biggest, what is next, what goes where. No colors yet.",
      "Here is my layout: [paste]. Where will the eye land first? Is that the right place? What should I shrink or remove?",
    ],
    checklist: [
      "It says what the eye sees first, second and third",
      "There is one main thing and everything else is smaller",
      "I showed it to one real person and wrote down where they looked",
    ],
    placeholder: "Biggest: ...\nSecond: ...\nBottom corner: ...\nLeft empty on purpose: ...",
    feeds: 1,
  },
  "design-and-presentations/brand-kits": {
    title: "A brand kit that fits in a corner",
    goal: "Define two colors, two fonts, a logo rule and a tone of voice for [your project] in a few short lines.",
    why: "A brand kit is a set of rules that stops you guessing. Two colors and two fonts, used every time, look more professional than ten used at random. Give the AI the rules so it stops inventing them.",
    prompts: [
      "My project is [describe] for [audience]. Suggest two colors with hex codes, two fonts, one logo rule and 3 words for the tone of voice. Explain each choice in a few words.",
      "Here is my brand kit: [paste]. Check contrast: is my text readable on my background color? Suggest changes if not.",
    ],
    checklist: [
      "Two colors with hex codes, and the text is readable on them",
      "Two fonts, with one named for headlines and one for body text",
      "The tone of voice is three words, with one example sentence",
    ],
    placeholder: "Colors: #... and #...\nFonts: ... / ...\nLogo rule: ...\nVoice: ..., ..., ...",
    feeds: 2,
  },
  "design-and-presentations/making-it-not-look-ai-made": {
    title: "A generic-tells fix list",
    goal: "Review your own deck for default AI looks, then write the specific fixes you will make to each one.",
    why: "People spot the default AI look fast: glossy blobs, purple gradients, identical icons, buzzword headlines. The fix is not hiding AI. It is putting your real choices, photos and words on every slide.",
    prompts: [
      "Here are my slide headlines and descriptions: [paste]. Act as a skeptical designer. List the places that look or sound like a default AI template. Quote each one.",
      "For each generic thing on this list: [paste], suggest one change that uses something real from my project, like my own photo, number or phrase.",
    ],
    checklist: [
      "I found at least three specific generic tells in my own deck",
      "Each fix swaps in something real from my project",
      "No headline sounds like it could be on anyone's deck",
    ],
    placeholder: "Slide 2 uses a glossy blob. Fix: replace with my own photo of ...\nSlide 4 headline is a buzzword. Fix: ...",
    feeds: 3,
  },

  // creator-workflows
  "creator-workflows/content-calendars": {
    title: "A two-week calendar you can keep",
    goal: "Plan two weeks of posts at a pace you can really keep, with a topic and a purpose for each one.",
    why: "A calendar that is too busy gets abandoned by day four. A small steady plan beats a big one. Each post needs a reason: to teach, to show, to ask, to sell. If it has no purpose, skip it.",
    prompts: [
      "I make [kind of content] for [audience] on [platform]. I can post [number] times a week. Draft a two-week calendar with a topic and a purpose for each post.",
      "Here is my calendar: [paste]. Which week is overloaded? Which posts have no clear purpose? Cut or swap them.",
    ],
    checklist: [
      "The number of posts is one I can really keep on my busiest week",
      "Every post has a topic and a purpose",
      "At least one post is from something I actually did, not generic advice",
    ],
    placeholder: "Mon wk1: [topic], purpose: teach\nThu wk1: ...",
    feeds: 0,
  },
  "creator-workflows/one-idea-ten-formats": {
    title: "One idea in five formats",
    goal: "Take your best idea and write how it becomes a post, a thread, a short video and two other formats, each fitted to its place.",
    why: "Reusing an idea is not repeating it. Each format has its own hook and pace. A short video opens with the surprise, a thread builds, a newsletter explains. Paste-and-copy is the lazy version that people notice.",
    prompts: [
      "My best idea is [idea]. For [platform 1], [platform 2] and [platform 3], write the opening line only, fitted to how people read there.",
      "Here are my formats: [paste]. Which two feel the same? Change one so it has a different angle.",
    ],
    checklist: [
      "Each format has its own hook, not a copy of the last one",
      "At least one uses something from my real experience",
      "I can say what each format does that the others cannot",
    ],
    placeholder: "Idea: ...\nShort video hook: ...\nThread opener: ...\nNewsletter angle: ...",
    feeds: 1,
  },
  "creator-workflows/thumbnails-and-captions": {
    title: "A thumbnail and caption pair",
    goal: "Write a thumbnail concept and a caption for one of your posts that works at the size of a postage stamp.",
    why: "A thumbnail has to read tiny: one subject, high contrast, a few big words. A caption hooks in the first line and then invites a reply. Both should sound like you, not like a template.",
    prompts: [
      "My post is about [topic]. Suggest 3 thumbnail concepts: one clear subject, a strong contrast, and at most 3 words of text. Describe each in one line.",
      "Here are my caption options: [paste]. Which first line makes someone stop scrolling? Rewrite the weakest one in my voice: [describe voice].",
    ],
    checklist: [
      "The thumbnail has one subject and at most three words",
      "I shrank it to postage-stamp size and could still read it",
      "The caption's first line would make me stop scrolling",
    ],
    placeholder: "Thumbnail: [subject], [color contrast], text: '...'\nCaption first line: ...\nCall to reply: ...",
    feeds: 2,
  },
  "creator-workflows/staying-authentic": {
    title: "Your voice rules and AI line",
    goal: "Write rules for what must stay in your own voice, what AI may help with, and a one-line note on how AI helps your work.",
    why: "Audiences follow you for your taste and real experiences. Deciding in advance what AI handles, like busywork and first drafts, and what stays yours, like opinions and stories, keeps you from drifting into sounding like everyone.",
    prompts: [
      "I'm a [kind of creator]. Help me split my workflow into what AI can handle (busywork) and what must stay mine (opinions, stories, final words). Give me a short two-column list.",
      "Here is my voice description: [paste]. Write three example sentences in it, and flag any phrase I'd never actually say.",
    ],
    checklist: [
      "It names what always stays mine, such as stories and opinions",
      "It lists what AI does for me, like busywork and first drafts",
      "My AI credit line is honest and short enough to put in my bio",
    ],
    placeholder: "Always mine: ...\nAI helps with: ...\nWords I'd never use: ...\nCredit line: ...",
    feeds: 3,
  },

  // plan-anything
  "plan-anything/trips-and-itineraries": {
    title: "A day-by-day plan with backups",
    goal: "Get a draft itinerary for your weekend, then edit it into a plan with times, travel gaps, a rainy-day backup and what you will skip.",
    why: "A good itinerary leaves room to breathe. Look for packed hours, long travel between stops and no plan B. The best edit is usually removing something. Check opening hours and prices yourself before you rely on them.",
    prompts: [
      "Plan a [number]-day [trip or event] in [place] for [who]. We like [likes] and do not like [dislikes]. Give times, travel time between stops, one rainy-day backup per day.",
      "Here is my draft plan: [paste]. Where is it too rushed? Which stop should I drop so the day feels easier?",
    ],
    checklist: [
      "Each day has travel time between stops, not just a list of places",
      "There is a rainy-day or tired-day backup",
      "I checked opening hours and prices on the official sites",
    ],
    placeholder: "Sat 9:00 [place], 10:30 travel 20 min, 11:00 ...\nRainy backup: ...\nSkipping on purpose: ...",
    feeds: 0,
  },
  "plan-anything/meals-and-grocery-lists": {
    title: "Meals and one sorted grocery list",
    goal: "Plan the meals for your weekend and turn them into a single grocery list grouped by store section.",
    why: "A meal plan is only useful if it fits who is eating: time, budget, allergies and what is already in the fridge. Tell the AI the allergies every time. Then check the list against what you own.",
    prompts: [
      "Plan meals for [days] for [number] people. Allergies and no-gos: [list]. Budget: [amount]. Time to cook: [minutes]. Then give one grocery list grouped by store section, with amounts.",
      "Here is what I already have: [paste]. Remove it from the list and combine duplicates.",
    ],
    checklist: [
      "Allergies and no-gos are stated in my ask and respected in the list",
      "The list is grouped by store section with amounts",
      "I removed what I already own and checked the total against my budget",
    ],
    placeholder: "Sat dinner: ...\nSun lunch: ...\nProduce: ...\nDairy: ...\nPantry: ...",
    feeds: 1,
  },
  "plan-anything/events-and-parties": {
    title: "A who-does-what-by-when list",
    goal: "Write a task list for your event with each job, the person responsible and the date it must be done by.",
    why: "An event goes smoothly when every job has one name and one date. \"We should get the cake\" gets forgotten. \"Jo picks up the cake Friday at 4\" does not. Work backward from the day.",
    prompts: [
      "I'm planning [event] on [date] for [number] people. List every task, work backward from the date, and give each a deadline. Leave a blank for who does it.",
      "Here is my list with names: [paste]. Who has too much? What is missing that people usually forget at an event like this?",
    ],
    checklist: [
      "Every task has exactly one person's name",
      "Every task has a date, working backward from the event",
      "The day-of tasks fit in the hours before guests arrive",
    ],
    placeholder: "Book venue: [name], by [date]\nSend invites: [name], by [date]\nBuy food: ...",
    feeds: 2,
  },
  "plan-anything/weekly-schedules": {
    title: "A week that fits around the event",
    goal: "Lay out your real week with your fixed commitments, the prep for your event and some rest, with clashes spotted.",
    why: "A schedule fails when it ignores real life: travel time, tired evenings, things that run late. Add buffer. Check that the prep fits before you promise anything to anyone.",
    prompts: [
      "Here are my fixed commitments this week: [paste]. I also need [prep tasks, with time each]. Lay out the week, flag any clashes and keep one evening free.",
      "Here is my schedule: [paste]. Where do I have no buffer? Which task should move so a late meeting does not break the day?",
    ],
    checklist: [
      "Fixed commitments are in first, with travel time",
      "Prep tasks fit in real gaps, not the middle of my busiest day",
      "I left at least one free evening and some buffer",
    ],
    placeholder: "Mon: work 9-5, prep task 1 at 7pm\nTue: ...\nFree evening: Thu",
    feeds: 3,
  },

  // money-basics-with-ai
  "money-basics-with-ai/building-a-budget": {
    title: "Your monthly numbers, sorted",
    goal: "List your rough monthly income and regular costs and sort each cost into need, want or save, with a note on any you are unsure of.",
    why: "Honest numbers beat perfect ones. Start rough, and use the sorting to see where the money goes. The AI explains and organizes. The decisions are yours, and for big choices a professional knows your whole situation.",
    prompts: [
      "Here are my rough monthly numbers: income [amount], costs [list with amounts]. Sort each cost into need, want or save, and ask me about any you can't tell. Don't give investment advice.",
      "Here is my sorted list: [paste]. Which category surprised me? Which cost am I most likely underestimating?",
    ],
    checklist: [
      "Every regular cost I know of is on the list, even the small ones",
      "I wrote rough numbers, not exact guesses presented as facts",
      "I marked any item I am unsure about and will check against a statement",
    ],
    placeholder: "Income: $...\nNeeds: rent ..., food ...\nWants: ...\nSave: ...\nNot sure: ...",
    feeds: 0,
  },
  "money-basics-with-ai/bills-and-fine-print": {
    title: "A bill or contract in plain words",
    goal: "Pick one real bill or agreement, remove personal details, and write what it says plus the questions to ask the company.",
    why: "Fine print is written to be thorough, not friendly. A plain-words version shows fees, renewal dates and how to cancel. Remove names and account numbers first, and check the original for anything that matters.",
    prompts: [
      "Here is a bill or contract with my name and account numbers removed: [paste]. Explain it in plain words. List fees, renewal or end dates, and cancellation rules.",
      "Based on that, list the 5 questions I should ask the company before I agree or pay. Tell me which parts I should read in the original myself.",
    ],
    checklist: [
      "I removed my name, address and account numbers before pasting",
      "My version lists fees, dates and how to cancel",
      "I checked at least one claim against the original document",
    ],
    placeholder: "What it says: ...\nFees: ...\nRenews/ends: ...\nHow to cancel: ...\nQuestions to ask: ...",
    feeds: 2,
  },
  "money-basics-with-ai/comparing-options": {
    title: "A side-by-side you checked",
    goal: "Compare two real choices in a table, then verify each number against the company's own page and note what the table leaves out.",
    why: "AI builds tables fast but can get numbers wrong or leave out what matters. Your job is to check each figure at the source and add the things a table hides, like contract length and fees.",
    prompts: [
      "Compare [option A] and [option B] for [my situation]. Make a table with cost, contract length, fees and one thing each does worse. Say which numbers I must verify.",
      "Here is my table: [paste]. What important difference is missing from it? What question would make the choice clearer?",
    ],
    checklist: [
      "I checked every number against the company's own page",
      "The table includes fees and contract length, not just the headline price",
      "I wrote one thing the table cannot tell me",
    ],
    placeholder: "Option A: $... per month, contract ..., fees ...\nOption B: ...\nChecked on: [site], [date]",
    feeds: 3,
  },
  "money-basics-with-ai/why-ai-isnt-a-financial-advisor": {
    title: "A verify-and-ask-someone list",
    goal: "Write a short list of what you will double-check from AI's money help and who you will ask: a bank, a free credit counselor or another professional.",
    why: "AI can explain terms but does not know your whole situation, and it can be confidently wrong. Knowing when to stop and ask a person who is accountable is part of using it well.",
    prompts: [
      "I'm thinking about [money decision]. Without advising me what to do, list what facts I should verify from official sources, and what kind of professional could look at my full situation.",
      "Here is my verification list: [paste]. Which item is highest stakes? Which would be wrong to rely on AI for at all?",
    ],
    checklist: [
      "Each item says where I will check it, like a bank page or official site",
      "It names a kind of professional I would ask about the big decision",
      "It says which part I will not decide on AI's word alone",
    ],
    placeholder: "Verify: [number/term] on [official source]\nAsk a person: [bank / free credit counselor / tax preparer] about ...\nNot deciding on AI alone: ...",
    feeds: 4,
  },

  // health-info-carefully
  "health-info-carefully/a-diagnosis-in-plain-words": {
    title: "Medical words in your own words",
    goal: "Write down each medical word you have heard, say what it means in your own words, and note where you checked it.",
    why: "Plain language lowers the fear in an appointment. AI can explain a term, but it cannot examine you. Always check the meaning with a reliable health source or your clinician, and never take a diagnosis from it.",
    prompts: [
      "My doctor used the word [term]. Explain it in plain language, as a general definition only. Don't tell me what I have. List 3 questions to ask my doctor about it.",
      "Here is how I'd explain it to a friend: [paste]. Is anything in my version wrong or missing as a general definition?",
    ],
    checklist: [
      "Each term is explained in words I would say to a friend",
      "I noted a reliable source or my clinician as where I checked it",
      "I did not write down a guess about what I have",
    ],
    placeholder: "Term: ...\nIn my words: ...\nChecked with: [clinic page / my doctor]\nStill unsure: ...",
    feeds: 1,
  },
  "health-info-carefully/questions-for-your-doctor": {
    title: "Your top questions, in order",
    goal: "Write five to seven questions for your next appointment, most important first, with what you have noticed behind each.",
    why: "Appointments are short. A ranked list means the most important thing gets asked even if time runs out. Specific questions with real details help your doctor far more than \"I just feel off\".",
    prompts: [
      "I have an appointment about [reason]. Here is what I've noticed: [list]. Turn it into 5 to 7 clear questions in priority order. Do not suggest what is wrong with me.",
      "Here is my list: [paste]. Which question is too vague to answer? Rewrite it, and tell me what detail the doctor would want to hear.",
    ],
    checklist: [
      "The most important question is first",
      "Each question has a real detail behind it: when, how often, what changed",
      "None of the questions asks the AI to say what is wrong with me",
    ],
    placeholder: "1. [Most important question]. Behind it: it started [when] and ...\n2. ...",
    feeds: 2,
  },
  "health-info-carefully/red-flags-when-to-get-help": {
    title: "A when-to-get-help-now list",
    goal: "Write the warning signs that mean get help right away for you or someone you care for, taken from an official source, and who to call.",
    why: "Some things cannot wait for a chat. Having the list written down before you need it means you act, not search. Copy it from a trusted official source and add the phone number you would call.",
    prompts: [
      "Using general public health guidance, list common warning signs that mean someone should call emergency services right away. Remind me to confirm them on an official health site and to call my local emergency number.",
      "Here is my list: [paste]. Is anything unclear or missing compared with official guidance? I will check the official site myself.",
    ],
    checklist: [
      "Every warning sign comes from an official health source, and I named it",
      "It includes the emergency number I would call, written out",
      "It says plainly: if in doubt, call, don't chat with an AI",
    ],
    placeholder: "Call emergency services right away for: ...\nSource I checked: [official site]\nEmergency number: ...\nPerson to ask: ...",
    feeds: 3,
  },
  "health-info-carefully/never-a-replacement-for-a-professional": {
    title: "A note of what I bring to my doctor",
    goal: "Write a short summary for your clinician: what has been happening, in your own plain timeline, and what you hope to leave knowing.",
    why: "AI can help you organize what you remember. The summary is yours to bring to a person who can examine you. It shows when something started and what changes it, which is what a clinician needs.",
    prompts: [
      "Here is what I've noticed, in no order: [paste]. Put it in a clear timeline: when it started, what makes it better or worse, what I've tried. Do not guess a cause.",
      "Here is my timeline: [paste]. What facts might my doctor want that I left out, like dates, medicines or changes? Ask me questions, do not answer them for me.",
    ],
    checklist: [
      "It has dates or rough times for when things started",
      "It says what makes things better or worse",
      "It contains what I noticed, not a diagnosis guess",
    ],
    placeholder: "Started: about [when]\nHappens: [how often]\nBetter when: ...\nWorse when: ...\nTried: ...\nI hope to leave knowing: ...",
    feeds: 0,
  },

  // learn-anything
  "learn-anything/personal-tutor-mode": {
    title: "Your tutor-mode instruction",
    goal: "Write the instruction that turns the AI into your tutor for [your topic]: your level, your goal and how it should teach.",
    why: "A tutor asks and waits instead of lecturing. A good instruction says what you already know, what you want to do with it, and to quiz you. Then you reuse it every time you study.",
    prompts: [
      "Write me a tutor-mode instruction I can paste at the start of any study chat about [topic]. My level: [level]. My goal: [goal]. It should ask me questions, wait for my answers and correct me kindly.",
      "Here is my tutor instruction: [paste]. What will make the AI lecture instead of quiz? Tighten it.",
    ],
    checklist: [
      "It says what I already know and what I want to be able to do",
      "It tells the AI to ask me questions and wait before explaining",
      "It says how to correct me, such as one hint before the answer",
    ],
    placeholder: "You are my tutor for [topic]. I already know... My goal is... Ask me one question at a time...",
    feeds: 0,
  },
  "learn-anything/language-practice-role-play": {
    title: "A role-play scene to practise",
    goal: "Write the setup for a practice scene in the language or skill you are learning, with who the AI plays and how it should correct you.",
    why: "Practice works when the scene is one you will really face. Short replies, simple words and gentle corrections keep it comfortable. Pick a moment from your actual week, not a made-up textbook one.",
    prompts: [
      "Role-play [situation I'll face] with me in [language]. You play [role]. Keep replies short and simple, wait for my answer, and after each turn correct one mistake gently.",
      "Here is my scene setup: [paste]. Make it slightly harder: add a surprise the other person might say, but keep the words simple.",
    ],
    checklist: [
      "It is a situation I will really face, not a random one",
      "It says how long the AI's replies should be and how to correct me",
      "I played the scene once and noted the words I got stuck on",
    ],
    placeholder: "Scene: [where I am]. You are: [role]. Reply in 1-2 short sentences. Correct one mistake per turn. Start by saying...",
    feeds: 1,
  },
  "learn-anything/flashcards-and-quizzes": {
    title: "Cards from your weakest points",
    goal: "Make 15 flashcards from the points you keep forgetting, plus a short quiz you will take without peeking.",
    why: "Pulling an answer from memory is what makes it stick, and rereading does not. Cards built from your own mistakes beat generic ones. Check each card against your notes so you do not drill a wrong answer.",
    prompts: [
      "Here are my notes on [topic] and the parts I keep getting wrong: [paste]. Make 15 flashcards from the weak spots, question on one side and answer on the other. Add a 5-question quiz, answers separate.",
      "Here are my cards: [paste]. Which ones test recall of a fact and which test understanding? Replace three fact cards with 'explain why' cards.",
    ],
    checklist: [
      "The cards come from my weak spots, not everything in the chapter",
      "I checked each answer against my notes or textbook",
      "I took the quiz with the answers hidden before checking",
    ],
    placeholder: "Q: ...\nA: ...\n(15 cards, then a 5-question quiz with answers on a separate line)",
    feeds: 2,
  },
  "learn-anything/explanations-at-your-level": {
    title: "One hard idea, explained your way",
    goal: "Take one idea you find hard, get it explained three ways, then write the version that clicks in your own words.",
    why: "Understanding is when you can say it yourself. Different explanations help because one will match what you already know. Say what confuses you, and the explanation can aim at the gap.",
    prompts: [
      "I'm learning [topic] and I find [idea] confusing. I already know [what I know]. Explain it three ways: with an everyday example, with a picture in words, and step by step.",
      "Here is my explanation in my own words: [paste]. Tell me what I got right and what is still off. Don't rewrite it, just point.",
    ],
    checklist: [
      "I said what I already know and exactly what confuses me",
      "I picked the explanation that clicked and said why",
      "My own-words version could teach a friend",
    ],
    placeholder: "The hard idea: ...\nWhat clicked: ...\nIn my own words: ...",
    feeds: 3,
  },

  // job-hunting
  "job-hunting/resume-and-cover-letter": {
    title: "A resume summary with real results",
    goal: "Rewrite your resume summary and one cover-letter paragraph for [a real posting], using only achievements that are true.",
    why: "Employers check. Everything must be something you did, ideally with a number or a result. AI can tighten and tailor the words, but never let it invent jobs, skills or results.",
    prompts: [
      "Here is a job posting: [paste]. Here are my real achievements: [list with numbers if I have them]. Write a 3-line resume summary and one cover-letter paragraph. Use only what I gave you.",
      "Here is the draft: [paste]. Highlight every claim I'd need to be able to back up in an interview, and any line that sounds like it could be about anyone.",
    ],
    checklist: [
      "Every achievement is something I really did",
      "It uses words from the posting that match my real experience",
      "I removed every line that could be about anyone",
    ],
    placeholder: "Summary: [role] with [years] experience in [field]. [Real result with a number]. ...",
    feeds: 0,
  },
  "job-hunting/mock-interviews-by-voice": {
    title: "The five questions I dread, answered",
    goal: "Write answers to the five interview questions you dread most, each built around a real story from your own work or life.",
    why: "Interviewers remember stories, not claims. A strong answer has a situation, what you did and what happened. Practice them out loud, since an answer that reads well can still sound stiff.",
    prompts: [
      "I'm interviewing for [role]. Here are the questions I dread: [list]. Act as the interviewer: ask one at a time, wait for my answer, then give feedback on clarity, length and whether I gave a real example.",
      "Here is my answer: [paste]. Where does it ramble? What detail would make the story more believable?",
    ],
    checklist: [
      "Each answer uses a real story with a situation, an action and a result",
      "I said each answer out loud and timed it, about 1 to 2 minutes",
      "Nothing in an answer is made up or stretched",
    ],
    placeholder: "Q: Tell me about a time you failed.\nSituation: ...\nWhat I did: ...\nResult and what I learned: ...",
    feeds: 2,
  },
  "job-hunting/researching-companies": {
    title: "A one-page company note",
    goal: "Write a one-page note on [the company]: what they do, who they serve, what they would want from this role and your questions.",
    why: "Interviewers notice when you know what the company really does. AI can organize and outline what you found, but facts must come from the company's own pages and recent news that you read yourself.",
    prompts: [
      "Here is the job posting and text from the company's About page: [paste]. Organize it into: what they do, who they serve, what this role seems to be for. Do not add facts that are not in the text.",
      "Based on that, suggest 5 smart questions I could ask in the interview. Tell me which ones need me to check recent news first.",
    ],
    checklist: [
      "Every fact comes from the company's own pages or news I read",
      "It says what this role is probably there to solve",
      "I have three questions that show I did my homework",
    ],
    placeholder: "What they do: ...\nWho they serve: ...\nWhat this role is for: ...\nMy questions: ...\nSources: ...",
    feeds: 1,
  },
  "job-hunting/negotiation-practice": {
    title: "Your negotiation script",
    goal: "Write your pay research, your target and your floor, and the exact words you would say, then practice them against pushback.",
    why: "Negotiation is easier when the words are already out loud once. Use your own numbers from real sources. Plan for the answer \"no\" and decide what else you would ask for in place of pay.",
    prompts: [
      "I'm negotiating for [role] in [place]. My research says the range is [numbers and source]. My target is [amount] and my floor is [amount]. Play a hiring manager who pushes back and let me practice one reply at a time.",
      "Here is my script: [paste]. Where does it sound unsure or apologetic? Rewrite those lines to be calm and polite.",
    ],
    checklist: [
      "My numbers come from sources I can name",
      "It has my target, my floor and a non-pay thing I would ask for",
      "I practiced the exact words out loud at least once",
    ],
    placeholder: "Range I found: ... (source)\nTarget: ...\nFloor: ...\nWhat I say: 'Based on ..., I'd like to ...'",
    feeds: 3,
  },

  // ai-for-seniors
  "ai-for-seniors/getting-started-gently": {
    title: "Three things I'd like help with",
    goal: "Write three everyday things you would like help with and the simple way you would ask the AI for each.",
    why: "There are no wrong questions. Plain everyday words work best, and you can ask it to go slower or use smaller steps. Starting with real needs makes the first try feel useful.",
    prompts: [
      "I'd like help with [everyday thing]. Please explain it in small steps, slowly, in plain words. After each step, wait for me to say I'm ready.",
      "Here is how I'd ask for help: [paste]. Can you make it clearer, and tell me what extra details would help you answer better?",
    ],
    checklist: [
      "Each thing is something I really do or need in my week",
      "I wrote each question in my own everyday words",
      "I asked for small steps or a slower pace at least once",
    ],
    placeholder: "1. I'd like help with [thing]. I'd ask: '...'\n2. ...\n3. ...",
    feeds: 0,
  },
  "ai-for-seniors/scams-and-voice-clones": {
    title: "My own scam rules",
    goal: "Write a short list of your own rules for spotting a scam, including what to do about a call that sounds like a family member.",
    why: "Scams create pressure: act now, keep it secret, pay with gift cards. A voice can be copied. Rules written ahead of time, like hanging up and calling back on a number you know, work when you are rattled.",
    prompts: [
      "Help me write 5 short rules for spotting a scam call, text or email. Include one for a caller who sounds like my grandchild asking for money. Use plain words.",
      "Here are my rules: [paste]. Add what I should say on the phone, and who I should call, if I think something is a scam.",
    ],
    checklist: [
      "One rule says to hang up and call back on a number I already know",
      "One rule names a family code word or question only the real person would know",
      "It lists who I will call when I'm unsure, with the number written down",
    ],
    placeholder: "Rule 1: Never pay with gift cards.\nRule 2: If it sounds like family asking for money, I hang up and call them on their usual number.\nWho I call: ...",
    feeds: 1,
  },
  "ai-for-seniors/health-and-appointments": {
    title: "My appointment page",
    goal: "Make a one-page list for your next appointment: the day, time and place, your questions, and your medicines to show the doctor.",
    why: "Having it all on one page means you can stay calm in the room. Keep your own words. Leave off anything private you do not need, and check the medicine names against your bottles.",
    prompts: [
      "Help me make a one-page list for my [type of] appointment on [day] at [time]. Include my questions: [list]. Leave a blank for my medicine list. Put it in large, clear lines.",
      "Here are my medicines from the bottles: [list]. Put them in a neat list with spaces for the dose. Don't suggest changes. Remind me to show it to my doctor.",
    ],
    checklist: [
      "It has the day, time and place in large print at the top",
      "My questions are in my own words with the most important first",
      "I copied the medicine names from the bottles and did not guess",
    ],
    placeholder: "Appointment: [day, time, place]\nMy questions: 1. ...\nMy medicines: ...",
    feeds: 2,
  },
  "ai-for-seniors/staying-connected-with-family": {
    title: "A warm message in my own voice",
    goal: "Write a short, warm message to someone you care about, with a few questions to ask and a plan for how often you will stay in touch.",
    why: "AI can help find the words, but your words matter most. Read the draft aloud: if it does not sound like you, change it until it does. A small habit kept, like Sunday calls, beats a grand plan.",
    prompts: [
      "Help me write a warm, short message to my [relation] about [reason, like a birthday]. I'd say it like this: [a sentence in my own style]. Keep it in my voice.",
      "Give me 5 fun questions to ask my [relation] on a video call. Then help me pick one small way to stay in touch each week.",
    ],
    checklist: [
      "I read it aloud and it sounds like me",
      "It mentions something specific only I would know about them",
      "I picked one small way to keep in touch that I will really do",
    ],
    placeholder: "Dear [name], I was thinking about [a real memory]. ...\nQuestions for our call: ...\nOur habit: ...",
    feeds: 3,
  },
};

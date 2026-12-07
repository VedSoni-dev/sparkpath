import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, picture, cel, lesson } from "./_helpers";

export const FILL_CREATIVE_WORK: Record<string, Lesson[]> = {
  "research-and-fact-checking": [
    lesson("deep-research-tools", "Deep research tools", 5, 9, [
      card("A research assistant that runs for minutes, not seconds", [
        "Deep research modes plan a set of searches, read many pages, and come back with a long report full of citations. They are great for a first map of an unfamiliar topic.",
        "They are still AI. A long report with 40 links feels trustworthy, but every link can be misread, outdated, or not say what the sentence claims. Treat the report as a draft to check, not a verdict.",
      ], "think"),
      compare(
        "Same question, two briefs",
        ["Loose brief", "Research heat pumps.", "Heat pumps are an efficient way to heat and cool homes. There are air-source and ground-source types. Many people say they save money... (twelve pages follow, mixing countries, home sizes and years, with no clear answer)"],
        ["Focused brief", "I own a 1960s two-story house in a cold climate. Research whether an air-source heat pump makes sense. Cover: cold-weather performance, typical upfront cost ranges, and what installers say about older homes. Prefer government energy agencies and independent testing over manufacturer pages. End with open questions I should ask an installer.", "Summary: cold-climate models are designed for low temperatures, but performance depends on insulation... Sources grouped by type... Open questions for your installer: 1) Will my existing ducts work? 2) ..."],
        "A deep research run is only as good as its brief. Say who you are, what you need to decide, what to cover, which sources to prefer, and what shape the answer should take.",
      ),
      sort("Deep research or a quick answer?", ["Worth a deep research run", "A quick question is enough"], [
        ["Comparing three project-management tools for a 40-person team", 0],
        ["What year did the Eiffel Tower open?", 1],
        ["Mapping what is known about microplastics in drinking water", 0],
        ["How do I convert cups to milliliters?", 1],
        ["Background reading before interviewing an expert on urban farming", 0],
      ], "Deep research pays off when the topic is broad, the stakes are real, and you would otherwise read dozens of pages yourself."),
      quiz("Your deep research report says a study found that remote workers are more productive. What is the best next step?", [
        "Trust it, since the report has many citations overall",
        "Ask a second AI tool whether the claim sounds right, then trust it",
        "Open the cited study and check what it says, for whom, and when",
      ], 2, "Spot-check the claims you plan to rely on. Open the source, find the exact line, and check who it covers and the date."),
      chat(
        "Write a brief for a deep research run on a topic you care about. Include who it is for, the decision or question, what to cover, which sources to prefer, and the format you want back.",
        "The learner's brief names a specific question or decision, gives some context about who it is for, lists what to cover, says something about preferred sources, and asks for an output format.",
        "I'm a teacher choosing a reading app for my class. Research...",
        "Think: what would a human research assistant need to know before spending a whole afternoon on this?",
      ),
      cel("Brief Builder", 35, "You can point a research agent in the right direction, then check its work."),
    ]),
  ],

  "bringing-ai-to-your-team": [
    lesson("training-coworkers", "Training coworkers", 3, 10, [
      card("Teach the task, not the tool", [
        "Most people do not need a tour of every button. They need to see AI help with one task they did yesterday, like summarizing a long thread or drafting a status update.",
        "The best sessions are short, hands-on, and built on real work. People leave with one habit they will use tomorrow, plus the team's rules on what not to paste in.",
      ], "happy"),
      compare(
        "Two ways to run a lunch-and-learn",
        ["Feature tour", "Slides: 'Intro to AI. History of language models. 25 features of our AI tool.' Q&A at the end.", "Attendance: good. A week later, two people use the tool. Most say 'it looked cool but I wasn't sure what to use it for.'"],
        ["Task workshop", "Bring one real email thread. In 20 minutes: summarize it, draft a reply, then check the draft against the thread. Finish with our three rules for sensitive data.", "A week later, most attendees have used it for replies. Several share their own prompts in the team channel."],
        "Real tasks, hands on keyboards, and a clear 'do and don't' list beat a polished overview.",
      ),
      sort("Which of these belong in a first training session?", ["Include", "Save for later or skip"], [
        ["Practice on a task people do every week", 0],
        ["What data must never be pasted in", 0],
        ["How to check an AI draft before sending it", 0],
        ["A deep dive on how transformers are trained", 1],
        ["Every setting in the admin console", 1],
        ["Where to ask questions after the session", 0],
      ], "Start with value, safety and checking. Theory and admin details can come later for the people who want them."),
      quiz("A coworker says 'AI is useless, it got a fact wrong.' What is the most helpful response?", [
        "Show them a task where AI drafts and they check, like notes into an agenda",
        "Agree with them, and stop suggesting AI to anyone else on the team for now",
        "Explain that a good prompt would have prevented the wrong fact",
      ], 0, "Meet skeptics where they are. Their caution is healthy. Pick a task where checking is easy and the time saved is obvious."),
      chat(
        "Plan a 20-minute training session for your team. Ask the AI to help, and give it the team's role, one real task to practice on, and one safety rule to cover.",
        "The learner describes a team or role, names a specific real task to practice, and mentions at least one safety or data rule to include.",
        "Help me plan a 20-minute session for our support team. We'll practice on...",
        "A good plan has a real task, a hands-on part, a checking step, and a short list of rules.",
      ),
      cel("Team Coach", 35, "You can turn curious coworkers into confident, careful users."),
    ]),
    lesson("shadow-ai-risks", "Shadow-AI risks", 4, 9, [
      card("The AI tools nobody approved", [
        "Shadow AI is when people use AI tools the organization has not approved: a personal chatbot account, a browser extension that reads every page, a free transcription app in meetings.",
        "People usually do this to get work done faster, not to cause harm. The risk is where the data goes: it may be stored, used for training, or shared with a vendor nobody has vetted.",
      ], "think"),
      sort("Low risk or shadow-AI risk?", ["Fine as described", "Shadow-AI risk"], [
        ["Using the company-approved assistant for a public blog draft", 0],
        ["Pasting a customer contract into a personal chatbot account", 1],
        ["Installing a free extension that can read every web page you visit", 1],
        ["Asking an approved tool to reformat your own meeting notes", 0],
        ["Letting an unknown note-taker app join a client call", 1],
      ], "The question is always: what data is going where, and has anyone checked that tool?"),
      quiz("Your team keeps using personal AI accounts because the approved tool is slow to get access to. What fixes the root cause?", [
        "Send a stern email banning personal AI accounts at work",
        "Make an approved tool easy to get, and explain the rules",
        "Ignore it for now, since people will sort it out themselves",
      ], 1, "Bans push AI use into hiding. A fast, safe, approved path brings it into the open where it can be managed."),
      quiz("Which question matters most before trying a new AI tool at work?", [
        "Does it have the most features of any tool in its category?",
        "Do other companies in our industry already use it?",
        "Where does my data go, and is this tool approved for it?",
      ], 2, "Data handling and approval come first. Many issues only show up later, after sensitive data has already left."),
      chat(
        "Write a short, friendly message to your team about shadow AI. It should explain the risk in one or two lines, point to the approved tool, and invite people to suggest new tools instead of hiding them.",
        "The message explains a data risk, points people to an approved option or process, and invites suggestions or questions instead of only forbidding things. Tone is friendly, not threatening.",
        "Hi team, quick note about AI tools...",
        "Friendly beats scary. People follow rules they understand and that leave them a good option.",
      ),
      cel("Daylight Maker", 35, "You bring AI use into the open, where it can be safe and useful."),
    ]),
  ],

  "image-generation": [
    lesson("keeping-a-character-consistent", "Keeping a character consistent", 2, 8, [
      card("Write a character sheet first", [
        "Image models do not remember your character between pictures. If you write 'a girl with a backpack' each time, you get a different girl each time.",
        "Fix this by writing a short character sheet: hair, face, clothes, colors, one or two unique details. Paste the same description into every prompt and only change the scene. Many tools also let you add a reference image of your character.",
      ], "happy", [
        { label: "Character sheet", text: "Mila: 10-year-old girl, curly red hair in two puffs, round green glasses, yellow raincoat, blue rain boots, freckles" },
        { label: "Scene 1", text: "Mila (same description) jumping in a puddle, storybook watercolor, soft gray morning light" },
      ]),
      picture(
        "Create a character with at least three fixed details (hair, clothing, one special item), then put them in a scene.",
        "Try: a small robot with a dented copper body, one blue eye and a red scarf, watering plants on a balcony, flat cartoon style.",
        ["hair", "wearing", "scarf", "jacket", "glasses", "hat", "coat", "eye", "dress", "boots", "shirt"],
      ),
      makeover(
        "The second picture of this hero looked like a different person. Rewrite the prompt so the character stays the same.",
        "the hero again but in a forest",
        "A tall knight in silver armor walks through a forest. (Last time the hero was a short girl with a purple cloak and a wooden staff.)",
        "The new prompt repeats specific fixed traits of the character (such as hair, clothing, colors or a signature item) and keeps the art style, then describes the new scene.",
        "Repeat the full description and the style, word for word. Only the scene should change.",
      ),
      quiz("You want the same character in five pictures. Which habit helps most?", [
        "Change the art style each time to keep it fresh",
        "Describe the character in a few words and let the AI fill in the rest",
        "Reuse the exact same character description and style, and change only the scene",
      ], 2, "Consistency comes from repetition. Same words for the character, same style words, new scene words."),
      cel("Character Keeper", 30, "Your characters can now star in a whole story."),
    ]),
    lesson("logos-stickers-and-posters", "Logos, stickers and posters", 3, 8, [
      card("Simple shapes, few words", [
        "Logos and stickers need to work tiny: on a phone icon, a laptop lid, a water bottle. Ask for flat colors, bold outlines, and one clear shape.",
        "Text in AI images can come out misspelled or wobbly. Keep words short and check every letter, or add the text yourself afterward in a design tool. For a real business logo, use the AI image as a sketch and have it redrawn cleanly.",
      ], "think"),
      sort("Logo, sticker or poster?", ["Logo", "Sticker", "Poster"], [
        ["One simple symbol that still reads at the size of a thumbnail", 0],
        ["Thick white border around a cute character, ready to die-cut", 1],
        ["Big headline, date and place for a school concert", 2],
        ["Two flat colors and no tiny details", 0],
        ["Bold title at the top with a dramatic scene behind it", 2],
      ], "Each format has a job. Logos must be simple, stickers need a clean outline, posters need room for text."),
      picture(
        "Make a sticker or logo. Say the format, the subject, the style (flat, bold outline) and the colors.",
        "Try: sticker of a happy avocado doing yoga, thick white border, flat colors, bold black outline.",
        ["sticker", "logo", "icon", "badge", "emblem", "poster"],
      ),
      quiz("Your poster's headline came out as 'SPRIMG FAIR'. What is the best fix?", [
        "Regenerate the poster ten times until the spelling finally comes out right",
        "Generate the art without text, then add the headline in a design tool",
        "Ask the AI to spell it correctly in capital letters this time",
      ], 1, "Let the AI make the picture and add exact text yourself. It is faster and always spelled right."),
      cel("Sticker Smith", 30, "You can make designs that work big and small."),
    ]),
    lesson("copyright-and-credit", "Copyright and credit", 4, 9, [
      card("Make it yours, credit honestly", [
        "Rules about AI images and copyright are still being worked out, and they differ by country. A few habits keep you on safe ground anywhere: don't copy someone's character or logo, and don't pass off AI images as hand-made.",
        "Before using AI pictures in something you sell, read the image tool's terms of use. For anything high-stakes, like a brand or a book cover, ask someone who knows the law where you live.",
      ], "think"),
      sort("Safer habit or risky move?", ["Safer habit", "Risky move"], [
        ["Describing a style in your own words: 'loose ink lines, pastel washes'", 0],
        ["Generating a famous cartoon mouse for your shop's T-shirts", 1],
        ["Labeling a picture 'made with AI' when you post it", 0],
        ["Uploading a stranger's photo and asking the AI to restyle it for an ad", 1],
        ["Checking the tool's terms before selling prints", 0],
        ["Entering an AI image in a contest that bans AI art", 1],
      ], "Describe styles instead of copying characters, respect other people's photos and rules, and be upfront about what you used."),
      picture(
        "Make a picture in a style you describe entirely in your own words, with no artist or brand names. Use at least two style words.",
        "Try: a cozy bookshop at night, thick crayon textures, warm orange and deep blue, slightly wobbly lines.",
        ["style", "texture", "lines", "colors", "watercolor", "ink", "pastel", "flat", "painted", "crayon", "pencil"],
      ),
      quiz("A friend wants to put an AI image of a famous superhero on mugs to sell. What is the best advice?", [
        "Fine, because the AI drew it, so the image belongs to your friend, not the studio",
        "Fine, if they change the costume colors and the character's name",
        "No: well-known characters belong to their owners, so make an original one",
      ], 2, "Using an AI does not make someone else's character yours. Original ideas are safer and more fun."),
      quiz("Why credit or label AI-made images?", [
        "So people know what they are looking at and can trust you",
        "Because the AI company legally requires a credit on every image",
        "It is only needed if the image shows a real person or place",
      ], 0, "Honest labels build trust. Many platforms, schools and contests also have their own rules about it."),
      cel("Fair Creator", 35, "You make original work and are honest about how you made it."),
    ]),
  ],

  "video-generation": [
    lesson("storyboard-to-clip", "Storyboard to clip", 2, 10, [
      card("One frame, one prompt", [
        "A storyboard is a row of sketches, one per shot, with a note on what happens. Each box becomes one short clip prompt.",
        "Carry the same details into every prompt: the character description, the setting, the light and the style. That is what makes separate clips feel like one video.",
      ], "happy", [
        { label: "Storyboard box 2", text: "Close-up: Ana spots the lost dog under the bench. Surprised." },
        { label: "Clip prompt", text: "Close-up of Ana, a young woman with short black hair and a green hoodie, eyes widening as she looks down. Rainy city park, gray afternoon light, handheld camera, 4 seconds." },
      ]),
      compare(
        "Turning box 3 into a prompt",
        ["Just the note", "She picks up the dog.", "A blonde woman in a red coat lifts a large white dog in a sunny field. It looks nice, but nothing matches the earlier clips."],
        ["Note plus carried details", "Medium shot: Ana (short black hair, green hoodie) kneels and gently lifts a small muddy brown terrier from under a park bench. Light rain, gray afternoon light, handheld camera drifts slowly closer, 5 seconds.", "Ana kneels in the same wet park, scoops up the small brown dog, and the camera eases in. It cuts cleanly after the close-up."],
        "Every clip needs the full description. The model never saw your earlier clips unless you use a reference image or repeat the details.",
      ),
      chat(
        "Here is storyboard box 4: 'Wide shot: Ana walks out of the park holding the dog, rain stopping.' Ask the AI to help turn it into a clip prompt, giving it the character details, setting, light, camera move and length.",
        "The learner's message includes the shot type, a description of the character, the setting, a light or weather detail, and some camera movement or clip length.",
        "Turn this storyboard box into a video prompt: wide shot, Ana (short black hair, green hoodie)...",
        "Use the same details as the earlier boxes so this clip matches the others.",
      ),
      quiz("Your clips look like they come from three different movies. What is the most likely cause?", [
        "The clips are too short for the AI to hold one look",
        "The prompts each described the look in different words",
        "You used too many close-ups, which exposes small differences",
      ], 1, "Matching details across prompts, or using a reference image, is what ties clips together."),
      cel("Board to Screen", 35, "You can turn a sketch plan into clips that belong together."),
    ]),
    lesson("editing-ai-clips-together", "Editing AI clips together", 3, 9, [
      card("The edit is where it becomes a video", [
        "Generated clips are raw footage. In a video editor you trim the weird first and last moments, put shots in order, and add music, titles and sound.",
        "AI clips often have glitches: a hand with six fingers, a sign that turns to gibberish, a face that shifts. Trim around them, cover them with a cutaway, or regenerate just that shot.",
      ], "think"),
      sort("Fix it in the prompt or fix it in the edit?", ["Regenerate with a better prompt", "Fix it in the edit"], [
        ["The clip's last second has a strange flicker", 1],
        ["The character is wearing the wrong color jacket for the whole clip", 0],
        ["Two good clips need a smoother transition", 1],
        ["The camera moves left when the story needs it to move right", 0],
        ["The clip is two seconds too long", 1],
      ], "Fix what is wrong for the whole shot in the prompt. Fix timing, order and small moments in the edit."),
      quiz("Your hero's face changes slightly between two clips. What is a good editing trick?", [
        "Play both clips back to back with no gap or cut between them at all",
        "Slow both clips down so the change is less jarring",
        "Cut away between them, to a close-up of hands or the setting",
      ], 2, "A cutaway gives the eye a break, so small differences between shots are much less noticeable."),
      quiz("What usually makes the biggest difference to how polished a short AI video feels?", [
        "Sound: music, effects and clear audio matched to the cuts",
        "Generating every clip at the longest length the tool allows",
        "Adding as many effects and transitions as possible",
      ], 0, "Good sound covers a lot. Viewers forgive small visual flaws more easily than bad audio."),
      cel("Cut Master", 35, "You can turn a pile of clips into a real video."),
    ]),
    lesson("deepfake-rules", "Deepfake rules", 4, 9, [
      card("Real people need real permission", [
        "A deepfake is AI video, audio or images that make a real person seem to say or do something they never did. The tools are easy to use, which is exactly why the rules matter.",
        "Three habits keep you safe: get clear consent before you put a real person in AI video, never make content meant to fool or embarrass someone, and label anything that could be mistaken for real. Many places now have laws about this, and most platforms have rules too.",
      ], "think"),
      sort("OK or not OK?", ["OK with care", "Not OK"], [
        ["Animating yourself as a cartoon for your own channel", 0],
        ["A fake video of a classmate saying something embarrassing", 1],
        ["A clearly labeled parody that no reasonable viewer would mistake for real", 0],
        ["A realistic clip of a politician 'confessing' to a crime, posted without a label", 1],
        ["A coworker agrees, in writing, to an AI avatar of them for a training video", 0],
        ["Putting your ex's face into any video without asking", 1],
      ], "Consent, honesty and no harm. If someone would be upset or fooled, don't make it."),
      quiz("Your friend says it is fine to make a fake video of a teacher because 'it's just a joke'. What is true?", [
        "It is fine if the video is obviously a joke and you add a label saying so",
        "It can still hurt the person and may break school or platform rules",
        "It is fine as long as you only share it in a group chat",
      ], 1, "Content spreads beyond where you put it. A 'joke' about a real person can do real damage."),
      quiz("You see a shocking video of a famous person. What should you do before sharing?", [
        "Share it with a note saying you're not sure it's real",
        "Trust it if many of the people you follow have already shared it too",
        "Check if trusted news sources report it, and look for signs of AI",
      ], 2, "Pause before you share. Shocking content is the most likely to be fake, and the most harmful if it is."),
      cel("Truth Keeper", 35, "You use video AI with consent and honesty."),
    ]),
  ],

  "music-voice-and-podcasts": [
    lesson("ai-voices-and-consent", "AI voices and consent", 2, 9, [
      card("A voice belongs to a person", [
        "Voice cloning tools can copy how someone sounds from a short recording. That is useful for dubbing your own videos or giving a voice back to someone who lost theirs.",
        "It is also how scam calls work. So the rule is simple: only clone a voice with that person's clear, informed permission, and say when a voice is AI-generated. Reputable tools ask you to confirm consent for this reason.",
      ], "think"),
      sort("Fine or needs consent first?", ["Fine as is", "Needs clear consent first (or don't)"], [
        ["Using a built-in stock AI voice to narrate your slideshow", 0],
        ["Cloning your own voice to fix a flubbed line in your podcast", 0],
        ["Cloning a famous singer's voice for a song you release", 1],
        ["Making your co-host's voice read ads they never recorded", 1],
        ["Copying your grandparent's voice from old videos to make new messages", 1],
      ], "Stock voices and your own voice are yours to use. Anyone else's voice needs their real permission, and some shouldn't be copied at all."),
      quiz("Good consent for an AI voice means:", [
        "They know how it will be used, agree, and can change their mind",
        "They posted their voice publicly and you credit them as the source",
        "You change the voice enough that nobody could tell it's them",
      ], 0, "Consent is informed, specific and can be withdrawn. Public recordings are not permission."),
      chat(
        "Write a short message asking a co-host for permission to use an AI clone of their voice. Explain what it would be used for, where it would appear, and that they can say no or change their mind.",
        "The message names the specific use, says where it would appear or who hears it, and clearly gives the person the option to say no or withdraw later.",
        "Hey Sam, I'd like to ask before I try something...",
        "Specific use, where it goes, and an easy way to say no.",
      ),
      quiz("You get a call that sounds exactly like a family member asking for money urgently. What is the safest move?", [
        "Send a small amount first to see if they really do need it",
        "Hang up and call them back on the number you already have",
        "Ask them a few questions about family to check it's them",
      ], 1, "Voices can be faked. Calling back on a known number, or using a family code word, is a strong check."),
      cel("Voice Guardian", 35, "You treat voices as personal, and you know how to spot fakes."),
    ]),
    lesson("podcast-scripts-and-edits", "Podcast scripts and edits", 3, 10, [
      card("AI as producer, you as host", [
        "AI is good at the prep and cleanup around a podcast: an episode outline, questions for a guest, show notes from a transcript, and finding the clip-worthy moments.",
        "Keep the talking human. Scripts written for the ear use short sentences, plain words and some signposting like 'first' and 'here's the twist'. Ask for that specifically, then read it out loud and fix what sounds stiff.",
      ], "happy"),
      makeover(
        "This prompt gave a stiff, essay-like script. Rewrite it so the result sounds good spoken aloud.",
        "Write a podcast script about urban beekeeping.",
        "Urban beekeeping, the practice of maintaining bee colonies in metropolitan environments, has experienced a notable resurgence in recent decades, owing to a confluence of ecological and cultural factors...",
        "The new prompt asks for a spoken or conversational style (short sentences, plain words, or written for the ear), gives a length or structure, and says who the audience or hosts are.",
        "Say it's for listening, how long, who is talking, and who's listening.",
      ),
      compare(
        "Getting help with the edit",
        ["Vague", "Make my podcast better. [transcript]", "Great episode! Consider improving audio quality, adding music and engaging more with your audience."],
        ["Specific", "Here's the transcript of a 40-minute episode. List the 3 strongest 30 to 60 second moments for social clips with timestamps, flag any tangents over 2 minutes I could cut, and draft show notes with 5 bullet points.", "Clips: 1) 12:40 to 13:30, the hive-in-the-chimney story... Possible cuts: 22:10 to 25:05, the parking tangent... Show notes: ..."],
        "Give AI the transcript and ask for specific jobs. You still listen and decide what to cut.",
      ),
      quiz("AI wrote show notes from your transcript. What should you check before publishing?", [
        "Only that the tone matches how your show usually sounds",
        "Only that the guest's name is spelled right in the title",
        "That names, facts and links match what was actually said",
      ], 2, "Summaries can misattribute quotes or invent details. Check names and facts, especially about your guests."),
      cel("Show Runner", 35, "You can prep, script and trim an episode with AI as your producer."),
    ]),
  ],

  "writing-with-ai": [
    lesson("editing-passes", "Editing passes", 2, 9, [
      card("One pass, one job", [
        "Editors don't fix everything at once. They make passes: first structure (is it in the right order?), then lines (is each sentence clear?), then proofreading (typos, grammar).",
        "Asking AI to 'make it better' mixes all three and often rewrites your voice away. Ask for one pass at a time, and ask it to show changes instead of handing back a new text.",
      ], "think"),
      compare(
        "Same paragraph, two requests",
        ["All at once", "Make this better.", "A polished new paragraph that is smoother but sounds like a brochure. Your favorite joke is gone, and you can't tell what changed."],
        ["One pass", "Line edit only: tighten wordy sentences and fix unclear ones. Keep my tone and jokes. Show each change as before and after with a short reason.", "1) 'In order to' becomes 'To' (shorter). 2) 'It was kind of like basically a disaster' becomes 'It was a disaster' (clearer). Joke in line 4 kept as is."],
        "Narrow passes with visible changes keep you in charge of your own writing.",
      ),
      sort("Which pass is this?", ["Structure", "Line edit", "Proofread"], [
        ["Move the strongest example to the opening", 0],
        ["Cut a sentence that repeats the one before", 1],
        ["Fix 'their' that should be 'there'", 2],
        ["Split one long, tangled sentence into two", 1],
        ["Merge two sections that cover the same point", 0],
        ["Add a missing comma", 2],
      ], "Do them in this order. No point polishing sentences in a section you might cut."),
      makeover(
        "Rewrite this request so the AI does a single, clear editing pass and shows its changes.",
        "fix my essay",
        "Here is your revised essay: [a completely rewritten essay with new examples and a different conclusion]",
        "The prompt names one specific type of pass (structure, line edit or proofreading), asks to keep the writer's voice or meaning, and asks the AI to show or list its changes instead of just rewriting.",
        "Pick one pass. Say what to keep. Ask for a list of changes.",
      ),
      cel("Pass Master", 30, "You edit in clean passes and keep your own voice."),
    ]),
    lesson("feedback-like-an-editor", "Feedback like an editor", 3, 9, [
      card("Ask for notes, not a rewrite", [
        "A good editor doesn't take your pen. They tell you what's working, what's confusing, and where a reader might get bored. Then you fix it.",
        "You can ask AI to act the same way. Tell it who the reader is, what you're worried about, and that you want comments only. Ask it to be honest, not just encouraging.",
      ], "happy"),
      makeover(
        "This request got empty praise. Rewrite it to get useful editor-style feedback.",
        "What do you think of my story?",
        "What a wonderful story! Your writing is vivid and engaging. Great job!",
        "The prompt asks for critique or notes rather than a rewrite, names a reader or audience, and points at something specific to look for (such as pacing, clarity, the ending or the characters).",
        "Who's reading? What should it check? Comments only, and be honest.",
      ),
      chat(
        "Paste a short piece of your own writing (or make one up) and ask the AI for editor-style feedback: what works, what confuses, and the one change that would help most. Ask it not to rewrite.",
        "The learner includes some writing and asks for feedback or critique, specifically asking the AI not to rewrite it or to give comments only.",
        "Here's the opening of my short story. Act as an editor. Tell me what works, what's confusing...",
        "Ask for 'the one change that would help most'. It forces a clear priority.",
      ),
      quiz("The AI says your ending 'feels rushed'. What is the best next step?", [
        "Ask where it felt rushed, then decide for yourself if you agree",
        "Ask it to rewrite the ending and use its version as your own new ending",
        "Ignore it, since AI can't tell what a good ending feels like",
      ], 0, "Treat AI notes like any reader's: ask follow-ups, then make your own call. You're the author."),
      cel("Sharp Eye", 30, "You get honest notes and stay the author."),
    ]),
    lesson("disclosing-ai-use", "Disclosing AI use", 4, 8, [
      card("Being upfront builds trust", [
        "Different places have different rules. A school may ban AI for an essay, a newspaper may require a note, a novel contest may say nothing. Always check the rules first.",
        "When AI helped in a way the reader would care about, say so plainly. A one-line note like 'I used AI to brainstorm and to proofread' is honest and easy.",
      ], "think"),
      sort("Would most readers or teachers expect a disclosure?", ["Disclose it", "Usually no need"], [
        ["AI wrote most of the first draft of your school essay", 0],
        ["Spell-check fixed two typos in an email", 1],
        ["An article quotes AI-generated 'expert' statistics", 0],
        ["AI suggested three title ideas, you picked and changed one", 1],
        ["A newsletter story was written by AI and lightly edited", 0],
      ], "The more AI shaped the ideas or words, and the more the reader trusts you as the author, the more a note matters. When rules exist, follow them."),
      quiz("Your teacher allows AI for brainstorming but not for writing. You used it to brainstorm. What should you do?", [
        "Say nothing, since brainstorming isn't part of the final writing itself",
        "Mention it briefly the way your teacher asks, like a closing note",
        "Reword your ideas so they read less like the AI's suggestions",
      ], 1, "Even allowed uses are worth noting if asked. It shows good faith and keeps you clear of misunderstandings."),
      chat(
        "Write a one or two sentence disclosure note for a piece you made with AI help. Say what the AI did and what you did.",
        "The note states specifically what the AI helped with and what the human did themselves, in plain language.",
        "Note: I used AI to...",
        "Be specific: 'brainstorm topics and check grammar', not just 'AI was used'.",
      ),
      cel("Straight Shooter", 30, "You're honest about your tools, and people can trust your work."),
    ]),
  ],

  "design-and-presentations": [
    lesson("brand-kits", "Brand kits", 2, 9, [
      card("Give the AI your rules", [
        "A brand kit is a short list of rules that make everything look like it belongs together: colors (with hex codes), fonts, logo, tone of voice, and a few dos and don'ts.",
        "AI design tools guess when you don't give them rules. Paste your kit into the prompt, or load it into the tool if it supports brand settings, and every slide and post starts on-brand.",
      ], "happy", [
        { label: "Mini brand kit", text: "Colors: forest #1F4D3A, cream #F6F1E7, accent coral #E8735A. Fonts: a rounded sans-serif for headings, a clean serif for body. Tone: warm, practical, no jargon. Don't: gradients, stock-photo handshakes." },
      ]),
      sort("Part of a brand kit or not?", ["Belongs in the kit", "Not a brand rule"], [
        ["Main colors with exact codes", 0],
        ["Heading and body fonts", 0],
        ["Today's meeting agenda", 1],
        ["Tone of voice: 'friendly, short sentences'", 0],
        ["Logo spacing and minimum size", 0],
        ["Q3 sales figures", 1],
      ], "A kit is the stuff that stays the same across everything you make."),
      makeover(
        "This prompt made an off-brand slide. Rewrite it with brand rules included.",
        "Make a title slide for our bakery's spring menu.",
        "A slide with a purple gradient, a cursive font, and a photo of macarons (your bakery sells sourdough and doesn't use purple).",
        "The prompt includes specific brand rules: at least named colors or color codes, and a font or tone or style rule, along with the slide's content.",
        "Add colors, fonts and one 'don't'.",
      ),
      quiz("Why use exact color codes instead of 'our green'?", [
        "Codes look more professional and AI tools take them seriously",
        "AI tools can't understand color names, only numeric codes",
        "'Green' could mean many shades, a code gives exactly one",
      ], 2, "'Green' could be lime or forest. A hex code like #1F4D3A is one exact color, so you get the same one every time."),
      cel("On Brand", 30, "Everything you make now looks like it belongs together."),
    ]),
    lesson("making-it-not-look-ai-made", "Making it not look AI-made", 3, 9, [
      card("Spot the generic", [
        "People quickly notice the default AI look: glossy 3D blobs, purple-blue gradients, too-perfect stock people, the same icon set on every slide, and headlines like 'Unlocking the Power of Synergy'.",
        "The fix isn't hiding that you used AI. It's adding what only you have: real photos, your own data, specific examples, a clear point of view, and careful choices about what to cut.",
      ], "think"),
      sort("Generic AI look or human touch?", ["Generic AI look", "Human touch"], [
        ["A real photo of your team at the event", 1],
        ["'Revolutionizing the Future of Innovation' as a headline", 0],
        ["A chart of your own customer numbers", 1],
        ["Every slide with a glowing abstract background", 0],
        ["A specific story about one customer's problem", 1],
        ["Six bullet points that all start with an emoji", 0],
      ], "Specific beats shiny. Real details are what make a deck feel made by someone."),
      compare(
        "Two versions of the same slide",
        ["Default output", "Make a slide about why our app helps nurses.", "Title: 'Empowering Healthcare Heroes'. A smiling stock doctor, a gradient background, bullets: 'Streamline workflows', 'Boost efficiency', 'Enhance care'."],
        ["With your details", "Make a slide about why our app helps nurses. Headline is a plain statement. Use this quote from a nurse in our pilot: 'I stopped writing shift notes on my glove.' Use our brand colors, a white background, no stock photos.", "Title: 'Shift notes in seconds, not on gloves'. The nurse's quote large in the center, one line underneath about the pilot, clean white layout."],
        "Feed the AI real material and a clear point. Remove the defaults you don't want by name.",
      ),
      quiz("Which edit does most to make an AI-drafted deck feel human?", [
        "Swap in specific examples, real images and your own numbers",
        "Add more animations and transitions between all of the slides",
        "Make every slide a different layout so it looks handmade",
      ], 0, "Specifics are hard to fake. They signal that a person who knows the subject made this."),
      cel("Real Deal", 30, "Your work looks like yours, not like everyone else's."),
    ]),
  ],

  "creator-workflows": [
    lesson("thumbnails-and-captions", "Thumbnails and captions", 2, 9, [
      card("Small image, big job", [
        "A thumbnail must be readable at the size of a postage stamp: one clear subject, a strong expression or object, high contrast, and at most a few big words.",
        "Captions do two jobs: hook people in the first line, and make the post accessible. Add alt text for images and subtitles for video, so people who can't see or hear well can still enjoy it. AI can draft both, and you check them.",
      ], "happy"),
      picture(
        "Make a thumbnail-style image for a video idea. Name one big subject, a strong expression or action, high contrast colors, and leave space for a short title.",
        "Try: thumbnail of a shocked chef holding a giant burnt pancake, bright yellow background, bold contrast, empty space on the right for text.",
        ["thumbnail", "contrast", "bold", "close-up", "bright", "space"],
      ),
      makeover(
        "This caption prompt produced something bland. Rewrite it.",
        "Write a caption for my video.",
        "Check out my new video! Hope you enjoy it! Don't forget to like and subscribe! #video #content",
        "The prompt says what the video is about, who the audience is, asks for a hook in the first line or a specific tone, and gives a length or platform.",
        "Topic, audience, platform, tone, and 'hook in the first line'.",
      ),
      quiz("Why add alt text to images you post?", [
        "It helps the image show up higher in search results",
        "It tells screen reader users what the image shows",
        "It's only needed when the image has words in it",
      ], 1, "Alt text describes the image for people who can't see it. AI can draft it, but check it describes what's actually there."),
      quiz("A thumbnail AI made shows a giant shark, but your video has no shark. What's the problem?", [
        "Nothing, thumbnails are only for attention and the video can differ",
        "It's too busy, so it won't read well on a phone screen",
        "It misleads viewers, who may feel tricked and stop trusting you",
      ], 2, "Bold is good, misleading is not. Make the thumbnail match what the video delivers."),
      cel("Click Worthy", 30, "Your posts get noticed, and they keep their promise."),
    ]),
    lesson("staying-authentic", "Staying authentic", 3, 8, [
      card("Your audience follows you, not the tool", [
        "AI can help you post more, but people follow creators for their voice, taste and real experiences. If everything sounds like a template, they notice.",
        "A good split: AI handles the busywork (ideas lists, repurposing, captions, scheduling), and you bring the stories, opinions and the final say. Be open about AI use where it matters, like AI images or voices.",
      ], "think"),
      sort("Keep it human or fine to hand to AI?", ["Keep it human", "Fine to hand to AI (and check)"], [
        ["Your personal story about why you started", 0],
        ["Turning a long video into a list of clip timestamps", 1],
        ["Your honest opinion on a product you tried", 0],
        ["Drafting 10 title ideas to choose from", 1],
        ["Replying to a fan who shared something personal", 0],
        ["Reformatting a post for a different platform", 1],
      ], "Hand off the format work. Keep the parts that only you can say."),
      quiz("You posted a 'review' written entirely by AI of a product you never used. What's wrong?", [
        "It misleads your audience, who trust that you actually tried it",
        "Nothing, as long as the review reads well and sounds accurate to readers",
        "It's only wrong if someone paid you to post that review",
      ], 0, "Authenticity is about honesty. Reviews, testimonials and 'my experience' posts must come from real experience."),
      chat(
        "Ask the AI to help you build a 'voice guide' for your content: give it two or three things you always do (phrases, humor, topics) and one thing you never do. Ask it to use that guide when drafting.",
        "The learner describes specific traits of their own voice or style (at least two) and at least one thing to avoid, and asks the AI to use it for drafting.",
        "Help me write a voice guide. I always... I never...",
        "Real examples help: paste a caption you wrote that you love.",
      ),
      cel("True Voice", 30, "You use AI for speed and stay unmistakably you."),
    ]),
  ],
};

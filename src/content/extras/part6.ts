import type { LessonExtra } from "@/lib/types";

export const EXTRAS_6: Record<string, LessonExtra> = {
  "video-generation/thinking-in-shots": {
    hook: "A two-minute movie can have fifty shots. How do filmmakers decide what each one shows?",
    goals: [
      "Break a video idea into a list of separate shots",
      "Choose wide, medium or close-up for the job a shot has to do",
      "Write one clear sentence of purpose for each shot",
    ],
    examples: [
      {
        type: "example",
        title: "A birthday video for Grandpa",
        context: "Family video",
        setup: "Priya wants a 15-second AI video to open a family slideshow for her grandfather's 70th birthday.",
        steps: [
          "She first writes the story in one line: Grandpa's garden wakes up and a cake appears.",
          "Shot 1 is wide: the whole garden at sunrise. It tells the viewer where we are.",
          "Shot 2 is medium: Grandpa's chair with a blanket on it. It tells us who this is about.",
          "Shot 3 is close-up: a candle being lit. It gives the feeling of a celebration.",
        ],
        takeaway: "Three simple shots, each with one job, are easier to generate than one long scene.",
      },
      {
        type: "example",
        title: "Ad for a coffee cart",
        context: "At work: marketing",
        setup: "Marcus runs social media for a small coffee cart. He needs a 20-second ad with no actors.",
        steps: [
          "He lists the beats: arrive, pour, taste, smile. Four beats, four shots.",
          "Beat 1 is a wide shot of the cart at the park entrance, so people know where to find it.",
          "Beat 2 is a close-up of milk swirling into a cup, because detail makes people hungry.",
          "Beat 3 is a medium shot of a customer taking the first sip. The last shot is a wide one with the cart's name, as a clear ending.",
        ],
        takeaway: "Alternate wide and close shots. Wide shots orient the viewer, close shots create the feeling.",
      },
      {
        type: "example",
        title: "One shot doing too much",
        context: "When it goes wrong",
        setup: "Dev typed one prompt: \"A hero runs through a city, fights a robot, then cries on a rooftop.\" The clip came back as a blur.",
        steps: [
          "Dev counts the actions in his prompt: running, fighting, crying. That is at least three shots squeezed into one.",
          "A short clip can hold roughly one action. Asking for three means the model mashes them together.",
          "He splits the prompt into a shot list: wide chase, medium fight, close-up of the face on the roof.",
          "Each shot is now one sentence and one action. The next results are much cleaner.",
        ],
        takeaway: "If a clip looks messy, check how many actions you asked for. One shot, one action.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You need a shot that shows a nervous student's shaking hands before an exam. Which shot type fits best?",
        options: ["Wide shot of the school building", "Medium shot of a whole classroom", "Close-up of the hands holding a pencil"],
        answer: 2,
        explain: "Small details and feelings like nerves are shown best in a close-up.",
      },
    ],
    recap: [
      "A video is a chain of shots, each with one job.",
      "Wide shots show where, medium shots show who, close-ups show feeling and detail.",
      "Write the shot list before you generate anything.",
      "One shot should hold roughly one action.",
    ],
    vocab: [
      { term: "Shot", def: "One continuous piece of video before a cut." },
      { term: "Wide shot", def: "A shot that shows the whole scene and where things are." },
      { term: "Close-up", def: "A shot that fills the frame with one detail, like a face or hand." },
    ],
    tryIt: "Pick a 15-second video idea and write a 4-shot list with one sentence per shot before you open any tool.",
  },

  "video-generation/describing-motion-and-camera": {
    hook: "Two clips can show the same dog. One feels calm, one feels wild. The difference is how things move.",
    goals: [
      "Describe subject motion and camera motion in separate phrases",
      "Name pan, tilt, zoom and tracking moves correctly",
      "Write a video prompt that includes speed and direction",
    ],
    examples: [
      {
        type: "example",
        title: "A calm lake at dusk",
        context: "A nature clip",
        setup: "Ana wants a peaceful 5-second shot of a heron by a lake for a meditation app.",
        steps: [
          "Subject motion: \"A heron stands still, then slowly lifts one foot.\" Slow and small.",
          "Camera motion: \"The camera slowly pans right across the water.\" The word slowly sets the mood.",
          "Full prompt: \"A heron stands in shallow lake water at dusk and slowly lifts one foot while the camera slowly pans right.\"",
          "Calm words like slowly and gently produce a calm clip. Fast words would give a restless one.",
        ],
        takeaway: "Speed words are part of the direction. Slow means calm, quick means energy.",
      },
      {
        type: "example",
        title: "Sneaker ad",
        context: "At work: ad studio",
        setup: "Luis's studio needs a 4-second shot of a runner for a sneaker ad.",
        steps: [
          "He writes the subject motion: \"A runner sprints left to right across a wet street at night.\"",
          "He adds a tracking camera: \"The camera tracks alongside at the runner's hip height, keeping pace.\"",
          "He adds a final detail: \"Neon reflections ripple in puddles.\" That is lighting, not motion, so he keeps it separate.",
          "A tracking shot keeps the subject in the same place in frame while the background rushes past, which feels fast.",
        ],
        takeaway: "A tracking camera makes a moving subject feel fast. A fixed camera would make the same run feel smaller.",
      },
      {
        type: "example",
        title: "Camera that fights the story",
        context: "When it goes wrong",
        setup: "Keisha asked for \"a girl waves goodbye as the camera zooms out.\" The AI zoomed in and the girl barely waved.",
        steps: [
          "Keisha reads her prompt again. She mixed the action and the camera in one vague phrase.",
          "She separates them: \"A girl on a train platform waves slowly. The camera pulls back slowly to show the whole platform.\"",
          "She uses \"pulls back\" and also names the result she wants (the whole platform), so the direction is clear.",
          "If it still goes the wrong way, she regenerates once or twice. Camera moves are one of the harder things for video tools to follow exactly.",
        ],
        takeaway: "Be explicit about direction and the end result of a camera move, and expect to try a few times.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Is this the subject moving or the camera moving?",
        bins: ["Subject motion", "Camera motion"],
        items: [
          { text: "A cat leaps onto the counter", bin: 0 },
          { text: "The camera tilts up to the tall tower", bin: 1 },
          { text: "A kite spins in the wind", bin: 0 },
          { text: "A slow zoom into the dancer's face", bin: 1 },
          { text: "The camera tracks alongside the cyclist", bin: 1 },
          { text: "The baker kneads dough", bin: 0 },
        ],
        explain: "Subject motion is what the thing in the scene does. Camera motion is how the viewer's eye moves.",
      },
    ],
    recap: [
      "Name the subject's motion and the camera's motion separately.",
      "Pan turns left or right, tilt goes up or down, zoom changes closeness, tracking follows.",
      "Speed words like slowly and quickly set the mood.",
      "Camera moves can be hard for tools to follow, so retry if it goes wrong.",
    ],
    vocab: [
      { term: "Pan", def: "The camera turns left or right without moving its position." },
      { term: "Tilt", def: "The camera points up or down." },
      { term: "Tracking shot", def: "The camera moves alongside a moving subject to keep up with it." },
    ],
    tryIt: "Write one 5-second prompt for something near you right now, with one subject action and one camera move.",
  },

  "video-generation/storyboard-to-clip": {
    hook: "Why do AI clips of the same character sometimes look like different people?",
    goals: [
      "Turn one storyboard box into one complete clip prompt",
      "Carry character, setting and light details into every prompt",
      "Spot why a set of clips does not match and fix it",
    ],
    examples: [
      {
        type: "example",
        title: "A school science explainer",
        context: "At school",
        setup: "Tomas is making a 30-second video about the water cycle for his class, with a cartoon raindrop called Dot.",
        steps: [
          "He writes a one-line style card: \"Dot: a small blue raindrop with big round eyes, soft cartoon style, bright daylight.\"",
          "Box 1: \"Dot floats up from a lake as vapor.\" He pastes the style card and adds the action.",
          "Box 2: \"Dot becomes a cloud and joins others.\" He pastes the same style card again, then the new action.",
          "Every prompt starts with the same card, so Dot looks like the same character in each clip.",
        ],
        takeaway: "Copy the same style card into every prompt. Copy-paste is a filmmaking tool here.",
      },
      {
        type: "example",
        title: "Product launch teaser",
        context: "At work: startup",
        setup: "Hana's startup is launching a smart water bottle. She has a 3-box storyboard for a teaser.",
        steps: [
          "Her carried details are: \"matte green bottle with a white cap, minimalist white studio, soft top light, clean modern style.\"",
          "Box 1 prompt: \"Wide shot of the matte green bottle with white cap on a white table, soft top light, slow push-in, 4 seconds.\"",
          "Box 2 prompt: \"Close-up of a hand lifting the same matte green bottle with white cap, white studio, soft top light, 3 seconds.\"",
          "She notices the cap came out gray in Box 2, so she regenerates with \"bright white cap\" added.",
        ],
        takeaway: "Check each clip against your carried details. Fix the one that drifts instead of redoing them all.",
      },
      {
        type: "example",
        title: "Clips from three different movies",
        context: "When it goes wrong",
        setup: "Jordan made a skate video from four clips. One is sunny, one is nighttime, and the skater's jacket changes color each time.",
        steps: [
          "Jordan lines up his four prompts and compares them. Prompt 1 says \"sunny park,\" prompt 3 says nothing about light.",
          "Where the prompt was silent, the tool guessed. That is why jackets and lighting drifted.",
          "He writes one master line: \"skater with a red jacket and gray beanie, sunny park, late afternoon, handheld camera.\"",
          "He regenerates the weakest clips with the master line. The set now looks like one video, and he uses a reference image for the skater's face where the tool allows it.",
        ],
        takeaway: "Anything you leave out, the tool invents differently each time. Say it every time.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Your storyboard has 5 boxes. What is the best way to keep the character looking the same?",
        options: [
          "Name the character once in box 1 and hope",
          "Reuse the same character description in every clip prompt, or use a reference image",
          "Use a different style each time to keep it fresh",
          "Make all the clips longer",
        ],
        answer: 1,
        explain: "The model does not remember earlier clips. Repeating the description or using a reference image keeps them consistent.",
      },
    ],
    recap: [
      "A storyboard box becomes one clip prompt.",
      "Carry character, setting, light and style into every prompt.",
      "Anything you leave out gets guessed, differently each time.",
      "Fix the clip that drifts rather than redoing the whole set.",
    ],
    vocab: [
      { term: "Storyboard", def: "A row of simple sketches or notes, one for each shot." },
      { term: "Reference image", def: "A picture you give the tool so a character or place looks the same in each clip." },
    ],
    tryIt: "Draw four stick-figure boxes for a tiny story, then write one clip prompt per box using the same character line.",
  },

  "video-generation/editing-ai-clips-together": {
    hook: "Professional editors say a video is made in the edit. Your AI clips are only raw material.",
    goals: [
      "Trim and order clips so the story reads clearly",
      "Decide whether a flaw needs a new generation or a quick edit",
      "Add sound and cutaways to hide small glitches",
    ],
    examples: [
      {
        type: "example",
        title: "Trimming the weird edges",
        context: "In the edit room",
        setup: "Sofia has a 5-second clip of a hot-air balloon. The first half second jumps and the last second flickers.",
        steps: [
          "She drops the clip on the timeline and watches it frame by frame at the edges.",
          "She trims the first 0.5 seconds and the last second, leaving a clean 3.5-second shot.",
          "Short and clean beats long and glitchy. A 3.5-second shot is plenty for a cut.",
          "She repeats this for every clip. This simple habit removes most visible AI glitches.",
        ],
        takeaway: "Most glitches live at the start and end of a clip. Trim there first.",
      },
      {
        type: "example",
        title: "Hiding a face change",
        context: "A short film",
        setup: "Ravi's hero looks slightly different in clips 2 and 3 of his short film, and he does not have time to regenerate them.",
        steps: [
          "He needs a way to break the viewer's comparison between the two faces.",
          "He generates a 2-second cutaway of rain on a window and places it between the clips.",
          "He adds the sound of rain and a soft music swell across the cut so the scene feels continuous.",
          "Viewers see the face before, the rain, then the face after. The small change is no longer noticeable.",
        ],
        takeaway: "A cutaway plus continuous sound is a classic way to hide small differences between shots.",
      },
      {
        type: "example",
        title: "Deciding to regenerate",
        context: "On a client deadline",
        setup: "Elena is editing a 20-second ad for a bakery. One clip shows the sign with garbled letters instead of the bakery's name.",
        steps: [
          "She asks: can the edit fix this? Trimming will not remove a sign that is visible the whole clip.",
          "Text inside AI video is often wrong, so she regenerates the shot without a sign in frame.",
          "She adds the real bakery name as a title in the editor, using a proper font. Text added in the edit is always spelled right.",
          "She checks the new clip against the others for matching light before placing it on the timeline.",
        ],
        takeaway: "Fix whole-shot problems by regenerating. Add real text in the editor, never rely on text inside generated video.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A clip is perfect except that the last 20 frames show a person's hand melting. What is the quickest good fix?",
        options: [
          "Regenerate the whole clip and hope",
          "Trim off the last moment in the editor",
          "Slow the clip down so nobody notices",
          "Delete the whole project",
        ],
        answer: 1,
        explain: "A flaw at the very end is the easiest fix: trim it. Regeneration is for problems that run the whole clip.",
      },
    ],
    recap: [
      "AI clips are raw footage. The edit makes them a video.",
      "Trim glitchy starts and ends first.",
      "Cutaways and continuous sound hide small mismatches.",
      "Regenerate for whole-shot problems, add real text in the editor.",
    ],
    vocab: [
      { term: "Cutaway", def: "A short shot of something else, placed between two shots to give the eye a break." },
      { term: "Timeline", def: "The strip in an editor where you arrange clips, sound and titles in order." },
      { term: "Trim", def: "Cutting off the start or end of a clip." },
    ],
    tryIt: "Take any two short video clips on your phone, trim each to its best 3 seconds and add one sound under both.",
  },

  "video-generation/deepfake-rules": {
    hook: "A video of you saying something you never said could be made in minutes. What rules would you want everyone to follow?",
    goals: [
      "Explain what a deepfake is and why consent matters",
      "Decide whether a use of a real person's face or voice is acceptable",
      "Label AI video honestly and check suspicious videos before sharing",
    ],
    examples: [
      {
        type: "example",
        title: "An avatar for training videos",
        context: "At work: HR team",
        setup: "Grace works in HR and wants an AI avatar of her manager Li to present a safety training video.",
        steps: [
          "She asks Li in writing: what the avatar will say, where it will be shown, and for how long.",
          "Li agrees, and they put a note on the video: \"Presented by an AI avatar of Li, with Li's permission.\"",
          "They agree Li can withdraw permission later, and Grace will remove the video if he does.",
          "Consent, a clear label and a way to withdraw: all three are in place.",
        ],
        takeaway: "Good consent is specific, written and can be taken back. Label it so nobody is fooled.",
      },
      {
        type: "example",
        title: "A funny clip of a teacher",
        context: "At school",
        setup: "Nate and his friends want to make an AI video of their teacher Mr. Okafor dancing, \"just for the group chat.\"",
        steps: [
          "Nate asks: did Mr. Okafor agree? No. Would he be embarrassed if it spread? Probably.",
          "Group chats leak. Screenshots and forwards can carry the clip far beyond the original friends.",
          "Making fake videos of a real person without permission can break school rules and sometimes laws, even if it is a joke.",
          "Nate suggests a cartoon teacher character instead. It is funny and nobody is harmed.",
        ],
        takeaway: "If the person has not agreed and could be hurt or embarrassed, do not make it. Use an invented character.",
      },
      {
        type: "example",
        title: "A shocking clip appears",
        context: "When it goes wrong",
        setup: "Imani sees a video of a mayor shouting an insult at voters. It has 2 million views and comments are furious.",
        steps: [
          "She pauses before sharing. Shocking videos spread fastest, and fakes are built to shock.",
          "She searches for the same story on news sites she trusts. None report it.",
          "She looks for signs: odd mouth movement, flat voice, no original source posted. Nothing proves it is fake, but nothing proves it is real either.",
          "She does not share it, and she tells the friend who sent it that she could not confirm it.",
        ],
        takeaway: "Not sure means do not share. Check trusted sources first.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Fine with care, or do not do it?",
        bins: ["Fine with care", "Do not do it"],
        items: [
          { text: "Make a cartoon character of yourself and say it is AI", bin: 0 },
          { text: "Make a realistic video of your neighbor confessing to a theft", bin: 1 },
          { text: "A labeled parody sketch of a made-up president", bin: 0 },
          { text: "Put a classmate's face on a body in a video to embarrass them", bin: 1 },
          { text: "Use your sister's face in a birthday video after she says yes", bin: 0 },
          { text: "Post a realistic fake clip of a celebrity endorsing a product", bin: 1 },
        ],
        explain: "Consent, honesty and no harm. Made-up characters and labeled parody are fine. Fooling people or hurting a real person is not.",
      },
    ],
    recap: [
      "A deepfake makes a real person seem to say or do something they did not.",
      "Get clear consent that the person can withdraw.",
      "Label AI video that could be mistaken for real.",
      "Pause and check trusted sources before sharing a shocking video.",
    ],
    vocab: [
      { term: "Deepfake", def: "AI-made video, audio or images that show a real person doing or saying something they never did." },
      { term: "Consent", def: "Clear, informed permission that the person can take back." },
      { term: "Label", def: "A visible note saying content was made or changed with AI." },
    ],
    tryIt: "Next time you see a shocking video, look for the same story from two trusted news sources before you share it.",
  },

  "music-voice-and-podcasts/describing-a-song": {
    hook: "If you hummed a song to a stranger, what words would help them hear it in their head?",
    goals: [
      "Describe a song using genre, mood, tempo and instruments",
      "Say where the music will be used",
      "Rewrite a vague music prompt so a tool can follow it",
    ],
    examples: [
      {
        type: "example",
        title: "Music for a study playlist",
        context: "At school",
        setup: "Mia needs background music for a 10-minute study video she is posting for her class.",
        steps: [
          "She starts with the use: background for studying, so no loud vocals to distract.",
          "She adds the feel: calm, focused, a little warm.",
          "She adds the sound: \"Soft lo-fi beat, around 70 bpm, mellow piano and light vinyl crackle, no vocals.\"",
          "The result fits studying because she said where it would be used, not just what genre.",
        ],
        takeaway: "Say what the music is for. The use tells the tool about energy and whether to include vocals.",
      },
      {
        type: "example",
        title: "Jingle for a bakery",
        context: "A small bakery",
        setup: "Omar owns a corner bakery and wants a 15-second jingle for his shop's radio ad.",
        steps: [
          "Weak prompt: \"A happy song for a bakery.\" Happy is too vague.",
          "Strong prompt: \"Upbeat acoustic jingle, 110 bpm, ukulele, hand claps and a whistle, cheerful and sweet, 15 seconds, ends on a clear last note.\"",
          "He asks for a clear ending because ads need to end on time.",
          "He describes the feel instead of naming a famous song, so the tool makes something new.",
        ],
        takeaway: "Length and ending matter for ads. Describe the feel instead of naming a specific song or artist.",
      },
      {
        type: "example",
        title: "Not what you pictured",
        context: "When it goes wrong",
        setup: "Zoe asked for \"sad music\" for a short film and got a slow piano track that sounds like a funeral. Her scene is a quiet goodbye at an airport.",
        steps: [
          "Sad could mean many things: grief, loneliness, hope after loss. The tool picked the heaviest one.",
          "Zoe rewrites with the exact feeling: \"Bittersweet, gentle, hopeful. Soft acoustic guitar and light strings, 80 bpm, warm not dark.\"",
          "She also says where it plays: \"underneath a quiet goodbye scene, building slightly at the end.\"",
          "The second try fits. Naming a precise feeling beats a single broad word.",
        ],
        takeaway: "Replace broad mood words like sad or happy with a more precise feeling, and add the scene.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will give the most useful result for the music in a workout video?",
        options: [
          "Good music",
          "Something energetic",
          "Driving electronic, 140 bpm, punchy drums and a bright synth lead, high energy for a gym workout, no vocals",
        ],
        answer: 2,
        explain: "It names genre, tempo, instruments, mood and use. The others leave the tool guessing.",
      },
    ],
    recap: [
      "Name the genre, mood, tempo, instruments and use.",
      "Precise feeling words beat broad ones like happy or sad.",
      "Describe the feel instead of naming an artist.",
      "Mention length and whether you want vocals.",
    ],
    vocab: [
      { term: "Tempo", def: "How fast the music is, often given as beats per minute (bpm)." },
      { term: "Genre", def: "A style of music, like pop, jazz or lo-fi." },
    ],
    tryIt: "Write a one-sentence music brief for something you do every day, like your morning walk.",
  },

  "music-voice-and-podcasts/lyrics-with-ai-help": {
    hook: "Stuck on a chorus at midnight? A co-writer who never sleeps can help, but who should write the final line?",
    goals: [
      "Ask AI for rhymes, titles and line ideas that fit your topic",
      "Rewrite AI suggestions in your own voice",
      "Decide which lines to keep, change or throw away",
    ],
    examples: [
      {
        type: "example",
        title: "Unsticking a chorus",
        context: "A teen songwriter",
        setup: "Dani is writing a song about moving to a new school and is stuck on the rhyme for \"alone.\"",
        steps: [
          "She asks: \"Give me 10 words that rhyme with alone, and 3 line ideas about walking into a new cafeteria.\"",
          "The list includes \"phone,\" \"stone,\" \"known\" and \"my own.\"",
          "She likes \"phone\" because it is true to her life: she hides behind it at lunch.",
          "She writes her own line: \"Eating lunch with my phone, trying not to look alone.\" The AI gave the rhyme, she gave the feeling.",
        ],
        takeaway: "Use AI for options. Your real details turn them into your line.",
      },
      {
        type: "example",
        title: "Song for a retirement party",
        context: "At work: office",
        setup: "Carlos has to write a funny 4-line song for his coworker Beth's retirement party.",
        steps: [
          "He tells the AI facts only he knows: Beth loves her red stapler, drinks 5 coffees and always says \"let me circle back.\"",
          "He asks for a playful verse to a simple tune like a nursery rhyme.",
          "The AI returns generic lines about \"years of hard work.\" He keeps only the rhyme scheme.",
          "He writes in the stapler, the coffee and \"circle back.\" The inside jokes get the biggest laugh.",
        ],
        takeaway: "Specific personal facts beat generic lines. Give AI the facts, then rewrite.",
      },
      {
        type: "example",
        title: "Lines that sound like a song you know",
        context: "When it goes wrong",
        setup: "Ruth's AI-suggested chorus feels strangely familiar. She worries it might copy a real song.",
        steps: [
          "She reads it aloud and hums a tune. It reminds her of a hit she heard on the radio.",
          "AI can produce phrases close to existing lyrics. That is a risk if she publishes without checking.",
          "She searches a few distinctive lines in quotation marks. One matches an existing song.",
          "She drops those lines and rewrites the chorus from her own story, so the song is really hers.",
        ],
        takeaway: "Check distinctive lines by searching them. If they match existing lyrics, rewrite them.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "The AI gives you a perfect-sounding verse, but it does not mention anything true about your life. What is the best move?",
        options: [
          "Publish it exactly as it is",
          "Keep the rhythm or rhymes you like and rewrite the content with your own details",
          "Ask the AI to write the next 10 verses the same way",
          "Delete the song",
        ],
        answer: 1,
        explain: "Borrow structure and rhymes, then add real details. That is what makes a song yours.",
      },
    ],
    recap: [
      "AI is best for rhymes, titles and unsticking you.",
      "Give it real facts and feelings to work with.",
      "Rewrite its lines in your own voice.",
      "Search distinctive lines to make sure they are not copied.",
    ],
    vocab: [
      { term: "Chorus", def: "The part of a song that repeats, usually the most memorable." },
      { term: "Rhyme scheme", def: "The pattern of rhyming line endings, like ABAB." },
    ],
    tryIt: "Ask AI for 8 rhymes for a word that matters to you, then write one line that only you could write.",
  },

  "music-voice-and-podcasts/ai-voices-and-consent": {
    hook: "Your voice is more personal than your handwriting. Who should be allowed to copy it?",
    goals: [
      "Explain why a cloned voice needs the speaker's clear permission",
      "Tell apart safe and risky uses of AI voices",
      "Respond safely to a call that might be a voice fake",
    ],
    examples: [
      {
        type: "example",
        title: "Fixing a flubbed line",
        context: "A home podcast",
        setup: "Theo recorded a podcast episode and said the wrong date. Re-recording the whole thing would take an hour.",
        steps: [
          "He uses a tool to clone his own voice, which he is allowed to do.",
          "He types the correct date, generates the line and drops it into the edit.",
          "In the show notes he adds: \"One line was patched with an AI version of my voice.\"",
          "He listens twice to check it sounds natural and the date is right.",
        ],
        takeaway: "Cloning your own voice for small fixes is fine. A short note keeps listeners' trust.",
      },
      {
        type: "example",
        title: "Asking a co-host",
        context: "Podcast with a partner",
        setup: "Alina would like to use an AI copy of her co-host Sam's voice to read ads when Sam is away.",
        steps: [
          "She does not do it quietly. She asks Sam in a message.",
          "The message says: what the voice would read (only sponsor ads), where it would play (the podcast only), and that Sam can say no or stop it at any time.",
          "Sam says yes for sponsor ads only. Alina writes that limit down.",
          "Later, Sam asks her to stop. Alina removes the AI voice from new episodes. That is how consent should work.",
        ],
        takeaway: "Consent covers one specific use and can be taken back.",
      },
      {
        type: "example",
        title: "The call that sounds like Dad",
        context: "When it goes wrong",
        setup: "Nia gets a call at night. The voice sounds exactly like her dad, panicked, asking her to send money right now.",
        steps: [
          "Nia notices the pressure: urgent, secret, money. Those are scam signs, even when the voice sounds real.",
          "She says \"I'll call you right back\" and hangs up.",
          "She calls her dad on the number saved in her phone. He answers, safe at home.",
          "She tells her family to pick a code word that only they know, for use in a real emergency.",
        ],
        takeaway: "Hang up and call back on a known number. Do not trust a voice alone.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A friend finds old videos of a famous actor and wants to clone the actor's voice for an ad. What is the right answer?",
        options: [
          "It is fine because the videos are public",
          "It is fine if you change the voice a little",
          "Do not do it without the actor's real, specific permission",
          "It is fine if the ad is small",
        ],
        answer: 2,
        explain: "Public recordings are not permission. A person's voice needs their consent, and using it to sell things can also be illegal.",
      },
    ],
    recap: [
      "Only clone a voice with that person's informed permission.",
      "Your own voice and built-in stock voices are yours to use.",
      "Say when a voice is AI-generated.",
      "Verify scary calls by calling back on a number you already have.",
    ],
    vocab: [
      { term: "Voice cloning", def: "Using AI to make speech that sounds like a specific person." },
      { term: "Informed consent", def: "Permission given after the person knows exactly how their voice will be used." },
    ],
    tryIt: "Agree on a family code word with the people closest to you, to use if a suspicious call ever asks for help.",
  },

  "music-voice-and-podcasts/podcast-scripts-and-edits": {
    hook: "A script that looks great on paper can sound stiff out loud. How do you write for the ear?",
    goals: [
      "Ask for a script written to be heard, not read",
      "Use AI to find clips, cuts and show notes from a transcript",
      "Check AI summaries against what was actually said",
    ],
    examples: [
      {
        type: "example",
        title: "A school morning announcement",
        context: "At school",
        setup: "Jae reads the daily podcast for his school. He needs a 60-second script about Friday's bake sale.",
        steps: [
          "He prompts: \"Write a 60-second spoken script for two student hosts about the bake sale on Friday. Short sentences, friendly, one joke, end with the time and place.\"",
          "The AI gives lines like \"Hey everyone! Cookies. Cupcakes. Friday at noon in the gym.\"",
          "He reads it out loud and changes one line that is a tongue twister: \"seventy-seven sweet cinnamon swirls.\"",
          "He ends with the time and place again, because listeners cannot scroll back.",
        ],
        takeaway: "Write for the ear: short sentences, repeat the key detail, and always read it out loud.",
      },
      {
        type: "example",
        title: "Clips from a long interview",
        context: "A nonprofit podcast",
        setup: "Rosa runs a podcast for a food bank. She has a transcript of a 45-minute interview and needs three short social clips.",
        steps: [
          "She pastes the transcript and asks: \"Find the 3 strongest 30 to 45 second moments. Give timestamps and why each works.\"",
          "The AI suggests three moments, including a story about a volunteer's first shift.",
          "Rosa listens to each section herself. Two are great. The third is a long tangent, so she picks another.",
          "She asks for show notes and checks every name and number against the audio before publishing.",
        ],
        takeaway: "AI finds candidates quickly. You listen and decide what is actually strong.",
      },
      {
        type: "example",
        title: "Notes with a made-up quote",
        context: "When it goes wrong",
        setup: "Ben asked AI to write show notes. One line says the guest, a baker named Priya, said: \"Butter is the secret to everything.\"",
        steps: [
          "Ben searches the transcript for that sentence and cannot find it.",
          "Priya talked about butter, but never said those words. The AI invented a neat quote.",
          "A made-up quote attributed to a real guest is a real problem, even if it sounds harmless.",
          "He replaces it with a quote he copies word for word from the transcript, and he checks all the other quotes and links too.",
        ],
        takeaway: "Verify every quote, name and link in AI-written notes against the source.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a script that sounds natural when two friends read it aloud. Which request is best?",
        options: [
          "Write a formal script about our topic",
          "Write a 3-minute conversational script for two hosts, short sentences, plain words, a little humor, written to be spoken",
          "Write the longest script you can",
        ],
        answer: 1,
        explain: "It names the format, length, voices and style, and says it is for speaking.",
      },
    ],
    recap: [
      "AI is a producer: outlines, questions, clips and show notes.",
      "Ask for short sentences and plain words, then read aloud.",
      "Give it the transcript and ask for specific jobs.",
      "Check names, quotes and facts before publishing.",
    ],
    vocab: [
      { term: "Transcript", def: "A written copy of what was said in an audio recording." },
      { term: "Show notes", def: "A short written summary and links that go with an episode." },
    ],
    tryIt: "Record yourself reading one AI-written paragraph aloud and mark every place you stumble.",
  },

  "writing-with-ai/brainstorm-without-losing-your-voice": {
    hook: "AI can give you 20 story ideas in 5 seconds. So why do most of them feel like everyone else's?",
    goals: [
      "Ask AI for ideas that fit your own project",
      "Pick, twist and combine ideas instead of copying one",
      "Add your own detail so the result sounds like you",
    ],
    examples: [
      {
        type: "example",
        title: "A school story prompt",
        context: "At school",
        setup: "Maya has to write a short story about \"a surprise\" for English class and has no idea where to start.",
        steps: [
          "She asks: \"Give me 8 unusual story ideas about a surprise for 13-year-olds, set at a school, funny tone.\"",
          "The AI offers ideas like a lost-and-found box that talks and a substitute who is secretly a magician.",
          "Maya likes the lost-and-found box but combines it with something real: her school's box is full of single socks.",
          "She writes about a lost sock searching for its pair. The idea is hers because she twisted it.",
        ],
        takeaway: "Pick an idea, then combine it with something real from your life.",
      },
      {
        type: "example",
        title: "Blog topics for a plumber",
        context: "A small business",
        setup: "Hector runs a plumbing company and wants blog topics that homeowners will actually search for.",
        steps: [
          "He prompts: \"Give 15 blog topics for homeowners about plumbing, practical, not scary, in a local neighborhood tone.\"",
          "The list is good, but half the topics are generic like \"5 tips for plumbing.\"",
          "He picks three and adds his own angle from real jobs, like \"What I find in drains after Thanksgiving.\"",
          "His own stories make the posts different from every other plumber's blog.",
        ],
        takeaway: "Use AI for the list. Your real experience is what makes the post worth reading.",
      },
      {
        type: "example",
        title: "Everyone's idea",
        context: "When it goes wrong",
        setup: "Three students in Lena's class all asked AI for story ideas and all handed in stories about a lonely robot who learns to love.",
        steps: [
          "The prompt was the same kind of vague request: \"Give me a story idea.\"",
          "Vague prompts give the most common answer, so many people get the same idea.",
          "Lena asks again with specifics: her grandmother's village, a monsoon, and a mystery that starts with a missing key. She asks for \"unexpected\" angles.",
          "Then she rejects the first five ideas and writes with the sixth, adding her grandmother's real sayings.",
        ],
        takeaway: "Vague prompts give common ideas. Add your own setting, tone and details, and ask for unexpected angles.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You asked for ideas and got 10. What is the best next step?",
        options: [
          "Use idea number 1 as is",
          "Pick the one that excites you, change something about it and add your own detail",
          "Ask for 100 more and never choose",
          "Use all 10 in one story",
        ],
        answer: 1,
        explain: "Your taste does the choosing. A twist and a real detail make it original.",
      },
    ],
    recap: [
      "AI widens your options. You choose.",
      "Specific prompts give less common ideas.",
      "Twist or combine ideas with something real.",
      "Write the final words yourself.",
    ],
    vocab: [
      { term: "Brainstorm", def: "Collecting many ideas quickly before choosing the best." },
      { term: "Angle", def: "The particular way you look at a topic." },
    ],
    tryIt: "Ask AI for 10 ideas on a topic you care about, cross out 8, and twist the last two.",
  },

  "writing-with-ai/outlines-and-drafts": {
    hook: "Ever stared at a blank page and not known what goes first? An outline is a map for the whole piece.",
    goals: [
      "Ask for an outline with a clear point and audience",
      "Compare two possible structures and choose one",
      "Turn AI draft text into writing with your own details",
    ],
    examples: [
      {
        type: "example",
        title: "A persuasive essay",
        context: "At school",
        setup: "Imani must write a 600-word essay arguing her school should start later. She has a point but no structure.",
        steps: [
          "She asks: \"Outline a 600-word persuasive essay arguing school should start at 9am. Audience: the principal. Three body sections.\"",
          "The AI offers an outline: sleep science, student stories, a small trial proposal.",
          "She likes it but moves her own story to the opening, because it is stronger than a statistic.",
          "She writes each section herself, using the outline as a map.",
        ],
        takeaway: "An outline decides the order. You can rearrange it before writing a word.",
      },
      {
        type: "example",
        title: "A grant letter",
        context: "At work: nonprofit",
        setup: "Tunde works at a youth nonprofit and needs a one-page letter asking a local business for a donation.",
        steps: [
          "He asks for two outlines: one that starts with a story, one that starts with numbers.",
          "He picks the story version. It opens with a teenager learning to code in the center.",
          "He asks AI for a first draft, then replaces the generic phrases like \"making a difference\" with real numbers from the center.",
          "He ends with one clear ask: a specific donation amount and a date.",
        ],
        takeaway: "Ask for more than one structure, pick one, and fill it with your real facts.",
      },
      {
        type: "example",
        title: "A draft that sounds like a brochure",
        context: "When it goes wrong",
        setup: "Chloe asked for a 3-paragraph intro about her volunteer trip. The result was smooth but said nothing about what she actually did.",
        steps: [
          "She marks every sentence that could be about anyone's trip. Almost all of them qualify.",
          "She underlines the three things that happened only to her: the broken bus, the 5 a.m. rice cooking and the girl who taught her a song.",
          "She rewrites the paragraphs around those moments, keeping the AI's structure.",
          "The final version is shorter but unmistakably hers.",
        ],
        takeaway: "If a sentence could be about anyone, replace it with a detail only you know.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will produce the most useful outline?",
        options: [
          "Outline my essay",
          "Outline a 500-word essay for my history teacher arguing the printing press changed daily life, with 3 body sections",
          "Make my essay",
        ],
        answer: 1,
        explain: "It states length, audience, argument and structure, so the outline can match your goal.",
      },
    ],
    recap: [
      "An outline is a map. Make it before drafting.",
      "Give topic, audience, length and your main point.",
      "Ask for two structures and choose.",
      "Add your own examples and details to any AI draft.",
    ],
    vocab: [
      { term: "Outline", def: "A plan listing the sections of a piece in order." },
      { term: "Draft", def: "An early version of writing that you will improve." },
    ],
    tryIt: "Ask AI for two different outlines for something you need to write this week, and choose one.",
  },

  "writing-with-ai/editing-passes": {
    hook: "Why do editors fix a draft three times instead of once? Because one pass cannot look for everything.",
    goals: [
      "Tell structure, line and proofreading passes apart",
      "Ask AI for one kind of edit at a time",
      "Ask for changes to be shown so you stay in control",
    ],
    examples: [
      {
        type: "example",
        title: "A college application essay",
        context: "A teen applicant",
        setup: "Aisha has a 500-word application essay. She wants help but does not want her voice replaced.",
        steps: [
          "Pass 1, structure: \"Does my essay's order work? Tell me where it drags. Do not rewrite.\" The AI says the story starts too late.",
          "She moves her best paragraph up herself.",
          "Pass 2, lines: \"Line edit only. Keep my voice. Show each change as before and after.\" She accepts 6 of 9 changes.",
          "Pass 3, proofread: \"List typos and grammar slips only.\" She fixes four small errors.",
        ],
        takeaway: "Three narrow passes in order keep the essay hers and make each fix easier to check.",
      },
      {
        type: "example",
        title: "A customer email",
        context: "At work: support team",
        setup: "Greg must send an apology email to a customer whose order was late. He wrote it fast and it is rambling.",
        steps: [
          "He asks for a structure pass: \"Is the order right? Apology first, then fix, then offer.\"",
          "The AI suggests moving the fix up and cutting two paragraphs of excuses.",
          "A line pass tightens \"We would like to take this opportunity to apologize\" into \"We are sorry.\"",
          "A final proofread catches the customer's name spelled two ways. He checks it against the order.",
        ],
        takeaway: "Edit big things first. There is no point polishing a paragraph you will cut.",
      },
      {
        type: "example",
        title: "Voice rewritten away",
        context: "When it goes wrong",
        setup: "Kofi told AI to \"make my blog post better.\" It came back neat but flat, and his running joke about his terrible cooking is gone.",
        steps: [
          "He compares the old and new versions and sees the AI rewrote every paragraph.",
          "He undoes it and asks again: \"Line edit only. Keep my jokes and tone. List each change with a reason.\"",
          "This time he gets 7 small changes, and the cooking joke is untouched.",
          "He accepts four and rejects three that make it sound too formal.",
        ],
        takeaway: "Ask for one pass and a list of changes. You can say no to any of them.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Which editing pass is this?",
        bins: ["Structure", "Line edit", "Proofread"],
        items: [
          { text: "Move the conclusion's key point into the intro", bin: 0 },
          { text: "Replace a long, wordy sentence with a shorter one", bin: 1 },
          { text: "Change \"recieve\" to \"receive\"", bin: 2 },
          { text: "Cut a whole section that does not support the main idea", bin: 0 },
          { text: "Swap a vague word for a stronger one", bin: 1 },
          { text: "Fix a missing quotation mark", bin: 2 },
        ],
        explain: "Structure changes the order and content, line edits improve sentences, proofreading fixes mistakes.",
      },
    ],
    recap: [
      "Edit in passes: structure, lines, then proofreading.",
      "Ask AI for one pass at a time.",
      "Ask it to show changes instead of handing back new text.",
      "You decide which changes to accept.",
    ],
    vocab: [
      { term: "Line edit", def: "An edit that makes sentences clearer, shorter or stronger." },
      { term: "Proofreading", def: "The last check for typos, grammar and punctuation." },
    ],
    tryIt: "Take a paragraph you wrote and ask for a line edit only, with each change listed. Accept just the ones you like.",
  },

  "writing-with-ai/feedback-like-an-editor": {
    hook: "\"It's great!\" feels nice but teaches nothing. How do you get feedback that actually helps?",
    goals: [
      "Ask AI for honest notes instead of a rewrite",
      "Give the AI a reader and a specific worry to look for",
      "Decide which feedback to use and which to ignore",
    ],
    examples: [
      {
        type: "example",
        title: "A short story for a contest",
        context: "A teen writer",
        setup: "Noah wrote a 1,000-word story for a school contest and wants to know if the ending works.",
        steps: [
          "He asks: \"Act as an editor for a teen fiction contest. Do not rewrite. Tell me what works, where a reader might get confused, and whether the ending feels earned.\"",
          "The AI says the opening is strong but the twist at the end is not set up earlier.",
          "Noah asks, \"Which earlier line could hint at it?\" and chooses one himself.",
          "He adds one small hint in paragraph two and rereads the ending.",
        ],
        takeaway: "Name the reader and the worry. Then use the notes to fix it your way.",
      },
      {
        type: "example",
        title: "A cover letter",
        context: "Job hunting",
        setup: "Sandra is applying for a job at a hospital front desk and wants to know if her cover letter sounds confident.",
        steps: [
          "She asks: \"Read as a hiring manager. Comments only, no rewrite. Where does this sound unsure, and what is missing?\"",
          "The AI notes that she apologizes twice and never states a result from her last job.",
          "She asks, \"Which line is the weakest?\" and fixes that one first.",
          "She adds a number from her real work: \"I handled about 60 calls a day.\"",
        ],
        takeaway: "Ask a specific question and for the single most important fix. It gives you a priority.",
      },
      {
        type: "example",
        title: "Flattery and false notes",
        context: "When it goes wrong",
        setup: "Ola asked, \"Is my poem good?\" The AI said it was stunning. Her teacher said it had clumsy rhymes.",
        steps: [
          "Ola notices the AI never mentioned a weakness. Vague questions get friendly answers.",
          "She asks again: \"Be a strict poetry teacher. Which 3 lines are weakest and why? Do not praise.\"",
          "The notes match her teacher's: two forced rhymes and an unclear image.",
          "She also checks one AI note against her own ear. One suggestion was wrong, so she ignores it.",
        ],
        takeaway: "Ask for honest weaknesses. Treat AI notes as one reader's opinion, not the truth.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request is most likely to get useful, honest feedback on your essay?",
        options: [
          "Do you like my essay?",
          "Fix my essay",
          "You are a teacher reading this for clarity. Give comments only: the 3 weakest points and the one change that would help most",
        ],
        answer: 2,
        explain: "It names a reader, a focus, a limit (comments only) and asks for priorities.",
      },
    ],
    recap: [
      "Ask for notes, not a rewrite.",
      "Name who is reading and what you are worried about.",
      "Ask for honest weaknesses and the most important change.",
      "You are the author. Accept or reject each note.",
    ],
    vocab: [
      { term: "Critique", def: "Honest notes on what works and what does not." },
      { term: "Flattery", def: "Praise that is nice but not useful or honest." },
    ],
    tryIt: "Ask AI for \"the one change that would help most\" in something you wrote, and decide if you agree.",
  },

  "writing-with-ai/disclosing-ai-use": {
    hook: "If AI helped you write something, who needs to know? It depends on the rules and the reader.",
    goals: [
      "Find the rules before you use AI for a piece of writing",
      "Write a short, honest note about how AI helped",
      "Decide when a disclosure matters to the reader",
    ],
    examples: [
      {
        type: "example",
        title: "A class that allows brainstorming",
        context: "At school",
        setup: "Lucia's teacher says AI is fine for brainstorming but the essay itself must be hers.",
        steps: [
          "Lucia asks AI for 10 topic ideas and picks one.",
          "She writes the essay herself, and uses a spell checker.",
          "At the end she adds: \"I used AI to brainstorm topic ideas. I wrote and edited the essay myself.\"",
          "The note is short, specific and matches what the teacher allowed.",
        ],
        takeaway: "Follow the class rules and say exactly what you used AI for.",
      },
      {
        type: "example",
        title: "A newsletter for a local club",
        context: "A small community group",
        setup: "Walt writes the monthly newsletter for his hiking club. AI helped him tighten the text and draft two headlines.",
        steps: [
          "He asks: would readers care? The newsletter has his personal voice, and members trust it to be his.",
          "The AI changed wording, not facts, and he checked the trail details himself.",
          "He adds a small footer: \"Drafted by Walt, with AI help on headlines and editing.\"",
          "Nobody complains, and one member asks how he did it.",
        ],
        takeaway: "A one-line footer builds trust and costs nothing.",
      },
      {
        type: "example",
        title: "A false AI quote in an article",
        context: "When it goes wrong",
        setup: "Elif wrote a blog post about local housing. The AI gave a neat quote from a \"city planner,\" and she nearly published it.",
        steps: [
          "She tries to find the planner and cannot. The quote came from nowhere.",
          "Publishing an invented quote as real would deceive readers, whether or not she mentions AI.",
          "She removes the quote and interviews a real planner instead.",
          "She adds a note that AI helped her outline the post, and she verified all the facts and quotes herself.",
        ],
        takeaway: "Disclosure does not excuse made-up facts. Verify first, then say how you used AI.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Your workplace has no AI rule, and you used AI to draft a client report. What is the wisest step?",
        options: [
          "Say nothing and hope it is fine",
          "Check with your manager, and add a note if the client would care how it was written",
          "Hide the AI use by rewording a few sentences",
        ],
        answer: 1,
        explain: "Asking is cheap. Being open prevents trouble later if someone finds out.",
      },
    ],
    recap: [
      "Check the rules of the school, workplace or publisher first.",
      "A good disclosure says what AI did and what you did.",
      "The more AI shaped the ideas or words, the more a note matters.",
      "Always verify facts and quotes.",
    ],
    vocab: [
      { term: "Disclosure", def: "A clear note that tells readers how AI was used." },
      { term: "Attribution", def: "Giving credit to the source of words or ideas." },
    ],
    tryIt: "Write a one-line disclosure for something you made with AI help, saying what it did and what you did.",
  },

  "design-and-presentations/decks-from-an-outline": {
    hook: "A good talk fits on slides you barely need. How do you get from a rough outline to a clean deck fast?",
    goals: [
      "Give AI an outline and audience to get slide drafts",
      "Keep one idea per slide with short bullets",
      "Turn extra detail into speaker notes instead of slide text",
    ],
    examples: [
      {
        type: "example",
        title: "A pitch to the school board",
        context: "At school",
        setup: "Ms. Alvarez, a teacher, has 10 minutes to ask the school board for money for a garden.",
        steps: [
          "She writes a five-line outline: the problem, the idea, the cost, the benefits and the ask.",
          "She asks: \"Make a 6-slide deck from this outline for a school board. One idea per slide, max 3 bullets, plus speaker notes.\"",
          "The AI gives titles like \"Our students have no green space\" instead of \"Background.\"",
          "She moves the numbers onto one clean slide and keeps the long explanation in the speaker notes.",
        ],
        takeaway: "Ask for speaker notes. Slides carry the headline, your voice carries the detail.",
      },
      {
        type: "example",
        title: "A quarterly sales update",
        context: "At work: sales team",
        setup: "Devon leads a sales team and has to present results in a Monday meeting. He has a pile of notes.",
        steps: [
          "He pastes the notes and asks for an outline first, not slides: \"Group this into 4 main messages for a manager audience.\"",
          "He keeps three messages and cuts one that is not important to the audience.",
          "He then asks for slides with a headline that states the takeaway, like \"Renewals grew; new deals slowed.\"",
          "He replaces the AI's numbers with the real ones from his spreadsheet and checks every one.",
        ],
        takeaway: "Decide the messages first, slides second. Always replace numbers with real, checked ones.",
      },
      {
        type: "example",
        title: "The wall of text",
        context: "When it goes wrong",
        setup: "Fatima's AI deck came back with 90-word slides in small type. In her practice run, her team just read the screen.",
        steps: [
          "She counts the words on slide 3: 94. That is a document, not a slide.",
          "She asks: \"Rewrite this slide as a headline and max 3 bullets of 6 words each. Move everything else to speaker notes.\"",
          "The new slide has a headline and three short lines, and the details are in her notes.",
          "In the next run, people look at her and listen, because the screen no longer has the whole talk on it.",
        ],
        takeaway: "If people read the slide, they stop listening to you. Cut words and move detail into notes.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which slide title is strongest for a deck about moving to a four-day meeting limit?",
        options: [
          "Overview",
          "Meetings",
          "Meetings take 11 hours a week, and we can cut that in half",
          "Background and context",
        ],
        answer: 2,
        explain: "A title that states the point tells the audience what to remember, while generic labels do not.",
      },
    ],
    recap: [
      "Give AI an outline, an audience and a slide count.",
      "One idea per slide, a few short bullets.",
      "Put detail in speaker notes.",
      "Check every number and fact before presenting.",
    ],
    vocab: [
      { term: "Speaker notes", def: "Private notes under a slide that only you see while presenting." },
      { term: "Takeaway title", def: "A slide headline that states the point, not just the topic." },
    ],
    tryIt: "Take a presentation you gave and rewrite three slide titles as full-sentence takeaways.",
  },

  "design-and-presentations/mockups-and-wireframes": {
    hook: "Would you build a house without a floor plan? A wireframe is a floor plan for a screen.",
    goals: [
      "Explain what a wireframe is and why it comes before color and style",
      "Ask AI to describe a page layout section by section",
      "Test a wireframe with a real person before building",
    ],
    examples: [
      {
        type: "example",
        title: "A dog-walking landing page",
        context: "A small business",
        setup: "Kim walks dogs and needs a simple website. She asks AI for a wireframe.",
        steps: [
          "Her prompt: \"Describe a wireframe for a one-page website for a dog-walking service. List sections from top to bottom.\"",
          "The AI answers: header with logo and phone number, a hero with one line and a Book button, three service cards, three reviews, a price table, a footer.",
          "Kim notices the Book button appears only at the top and adds a second one after the prices.",
          "She sketches the boxes on paper. No colors yet, just where things go.",
        ],
        takeaway: "A wireframe is boxes and labels. Fix the order and buttons before you think about colors.",
      },
      {
        type: "example",
        title: "A clinic appointment screen",
        context: "In a clinic",
        setup: "Raj, a designer at a clinic, is drawing a phone screen where patients book an appointment.",
        steps: [
          "He asks AI for the steps: choose a doctor, pick a time, confirm. Three screens.",
          "He asks for a wireframe of each screen, with one main button per screen.",
          "He asks the front desk what people call the visit type, and replaces the AI's wording with their words.",
          "He shows a paper version to two patients. One cannot find the Back button, so he moves it.",
        ],
        takeaway: "Test the rough layout with real users early. Changes are cheap on paper.",
      },
      {
        type: "example",
        title: "A pretty mockup that does not work",
        context: "When it goes wrong",
        setup: "Alex asked an image tool for a mockup of a banking app. It looked slick, but a developer said many buttons were unlabeled and the text was gibberish.",
        steps: [
          "Alex looks closely at the image. The labels are made-up letters, because image tools often garble text.",
          "The picture is inspiration, not a real design. He cannot hand it to developers as a spec.",
          "He asks AI for a text wireframe listing each screen, each button label and what it does.",
          "He then redraws the layout in a design tool using that list, with real labels.",
        ],
        takeaway: "Use a generated mockup as inspiration. A real wireframe has real labels and a clear purpose for each part.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Wireframe stage or later stage?",
        bins: ["Wireframe stage", "Later (style) stage"],
        items: [
          { text: "Where the Sign Up button goes on the page", bin: 0 },
          { text: "The exact shade of blue for the header", bin: 1 },
          { text: "The order of the sections", bin: 0 },
          { text: "Which font to use for headings", bin: 1 },
          { text: "How many steps a checkout has", bin: 0 },
          { text: "Adding a drop shadow to cards", bin: 1 },
        ],
        explain: "Wireframes settle structure and flow. Color, fonts and polish come after the structure works.",
      },
    ],
    recap: [
      "A wireframe shows structure, not style.",
      "Ask AI for sections top to bottom with one main action each.",
      "Generated images often have garbled text, so treat them as inspiration.",
      "Test a rough version with real users early.",
    ],
    vocab: [
      { term: "Wireframe", def: "A simple layout showing where things go on a page or screen." },
      { term: "Mockup", def: "A more realistic picture of how a design will look." },
      { term: "Call to action", def: "A button or line that asks the visitor to do one thing, like Book now." },
    ],
    tryIt: "Sketch a wireframe of your favorite app's home screen on paper, using only boxes and labels.",
  },

  "design-and-presentations/brand-kits": {
    hook: "Why can you tell a brand's post from across the room, with the logo covered?",
    goals: [
      "List what goes into a brand kit",
      "Paste brand rules into a prompt so AI output stays on-brand",
      "Spot when an AI result breaks the brand rules",
    ],
    examples: [
      {
        type: "example",
        title: "A bake sale poster",
        context: "A school club",
        setup: "The cooking club at Marcus's school wants posters that look the same each time, even though different members make them.",
        steps: [
          "They write a mini kit: orange #F28C28, cream #FFF6E5, rounded font for headings, friendly short sentences.",
          "They save it in a shared note and paste it at the start of every AI prompt.",
          "Each new poster has the same colors and tone, even from different members.",
          "A \"Don't\" line (no clip art) stops the tool from adding a cartoon cupcake to everything.",
        ],
        takeaway: "A shared kit lets many people make work that looks like one team made it.",
      },
      {
        type: "example",
        title: "A law firm newsletter",
        context: "At work: law office",
        setup: "Priya at a small law firm uses AI to draft layouts for a client newsletter. The firm's style is serious and quiet.",
        steps: [
          "Her kit says: navy #1B2A49, white, one serif font, calm and plain tone, no exclamation marks.",
          "She pastes it with each request: \"Draft a layout and intro for the March newsletter. Follow this brand kit exactly.\"",
          "The AI's first draft has two exclamation marks and a bright orange banner.",
          "She replies: \"Remove the orange and the exclamation marks. Use only the colors and tone in the kit.\" The next version is on-brand.",
        ],
        takeaway: "Check the output against the kit and say specifically what to change.",
      },
      {
        type: "example",
        title: "Brand drift over time",
        context: "When it goes wrong",
        setup: "Omari's food truck posts looked consistent for a month, then slowly started to feel different.",
        steps: [
          "He lines up ten posts. The green gradually shifted from forest green to lime.",
          "Without exact color codes in the prompt, the tool guessed a slightly different green each time.",
          "He adds the hex code and the font name to his reusable prompt header.",
          "He also saves one \"perfect\" example post as a reference to compare against.",
        ],
        takeaway: "Use exact codes and compare against a reference to stop slow drift.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Your kit says \"warm, friendly, short sentences.\" The AI writes a long, stiff paragraph. What should you do?",
        options: [
          "Accept it, because the design is fine",
          "Point out which rule it broke and ask it to redo it following the kit",
          "Delete the kit",
          "Rewrite the kit each time",
        ],
        answer: 1,
        explain: "Name the rule that was broken. The kit only works if you check output against it.",
      },
    ],
    recap: [
      "A brand kit covers colors, fonts, logo, tone and dos and don'ts.",
      "Paste the kit into prompts for consistent output.",
      "Exact color codes beat color names.",
      "Check results against the kit and correct drift.",
    ],
    vocab: [
      { term: "Brand kit", def: "A short set of rules that keeps your work looking and sounding the same." },
      { term: "Hex code", def: "A short code like #1F4D3A that names one exact color." },
    ],
    tryIt: "Write a five-line mini brand kit for yourself or a club: two colors, one font style, one tone word and one don't.",
  },

  "design-and-presentations/making-it-not-look-ai-made": {
    hook: "Some AI decks make people roll their eyes in two seconds. What gives them away?",
    goals: [
      "Name the telltale signs of generic AI design",
      "Replace generic content with real photos, data and stories",
      "Edit an AI draft until it has a clear point of view",
    ],
    examples: [
      {
        type: "example",
        title: "A science fair poster",
        context: "At school",
        setup: "Leo's AI-made poster for a plant experiment has glossy 3D leaves and the headline \"Unlocking Nature's Potential.\"",
        steps: [
          "He asks: what did I actually find? Beans grew 4 cm more with window light than in the closet.",
          "He replaces the headline with \"Beans with window light grew 4 cm more.\"",
          "He deletes the glossy leaves and adds his own phone photos of the plants, labeled day 1 and day 14.",
          "The poster now looks like it was made by someone who did the experiment.",
        ],
        takeaway: "Replace generic claims with what actually happened, and use your own photos.",
      },
      {
        type: "example",
        title: "A customer-story slide",
        context: "At work: software company",
        setup: "Nina's deck for a client meeting has a smiling stock photo and the line \"Delivering value at scale.\"",
        steps: [
          "She replaces the stock photo with a screenshot of the client's actual dashboard, with permission.",
          "She replaces the line with \"Maria's team cut report time from 3 hours to 20 minutes.\" She has this from the client's own message.",
          "She uses the same two colors and one icon style on every slide.",
          "The client recognizes their own work in the deck, and the meeting starts with questions, not polite nods.",
        ],
        takeaway: "Real customer details are more convincing than polish.",
      },
      {
        type: "example",
        title: "Sameness across a whole deck",
        context: "When it goes wrong",
        setup: "Tariq's 12-slide deck has the same glowing abstract background, a different icon style on each slide and every title in Title Case With Buzzwords.",
        steps: [
          "He lists the repeating tells: glowing background, mismatched icons, buzzword headlines.",
          "He picks one plain background and one icon set for the whole deck.",
          "He rewrites each title as a plain sentence: \"Support tickets doubled in March.\"",
          "He cuts three slides that said nothing new, since fewer slides read as more confident.",
        ],
        takeaway: "Consistency, plain language and cutting filler all make work feel human.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Generic AI look or human touch?",
        bins: ["Generic AI look", "Human touch"],
        items: [
          { text: "Headline: \"Transforming Tomorrow, Today\"", bin: 0 },
          { text: "A photo taken by your team last week", bin: 1 },
          { text: "A chart using your own survey results", bin: 1 },
          { text: "Shiny gradient background on every slide", bin: 0 },
          { text: "A sentence in your own plain words", bin: 1 },
          { text: "Perfect stock people shaking hands", bin: 0 },
        ],
        explain: "Specific, real details feel human. Shiny, vague filler feels generated.",
      },
    ],
    recap: [
      "Generic AI design: glossy visuals, gradients, buzzwords, stock people.",
      "Add real photos, your own data and specific stories.",
      "Use one consistent style across the whole piece.",
      "Cut what does not support your point.",
    ],
    vocab: [
      { term: "Stock photo", def: "A ready-made photo licensed for many people to use." },
      { term: "Point of view", def: "A clear opinion or message that tells the audience what you want them to remember." },
    ],
    tryIt: "Pick one slide or poster you made and replace one generic sentence with a specific number or story.",
  },

  "creator-workflows/content-calendars": {
    hook: "Creators who post steadily for a year usually have one thing in common, and it is not more talent.",
    goals: [
      "Ask AI for a content calendar based on topic, platform and rhythm",
      "Match the plan to the time you really have",
      "Adjust the calendar when real life changes the plan",
    ],
    examples: [
      {
        type: "example",
        title: "A school club account",
        context: "A school club",
        setup: "Zainab runs the robotics club's social account. She can spare 30 minutes a week.",
        steps: [
          "She tells the AI: \"2-week calendar, 2 posts a week, photos from practice, one fun fact, short captions. I have 30 minutes a week.\"",
          "The AI gives four posts, with a day, an idea and a caption starter each.",
          "She notices Thursday is the club's competition day and moves the big post there.",
          "She takes the photos in advance on Tuesday so each post takes about 10 minutes.",
        ],
        takeaway: "Tell the AI your real time budget. A plan you can keep beats a big one.",
      },
      {
        type: "example",
        title: "A florist's month",
        context: "A small flower shop",
        setup: "Beatriz owns a flower shop. Her busy seasons are Valentine's Day and Mother's Day, and she has little time then.",
        steps: [
          "She asks for a 4-week calendar around her busy dates, 3 posts a week, mixing behind-the-scenes, tips and offers.",
          "She asks the AI to put prep posts a week early, when she has time, and schedule them ahead.",
          "She removes two posts that feel pushy and adds one about a regular customer, with permission.",
          "She schedules everything on Sunday in one 40-minute sitting.",
        ],
        takeaway: "Plan around busy dates and batch the work into one sitting.",
      },
      {
        type: "example",
        title: "The calendar you abandon",
        context: "When it goes wrong",
        setup: "Callum asked for a daily posting plan for 30 days. By day 9 he was behind and stopped posting entirely.",
        steps: [
          "He sees the problem: 30 posts was more than he can produce alongside a day job.",
          "He asks the AI to rebuild it as 3 posts a week, mostly reusing one video for several formats.",
          "He adds a rule: if he misses a day, he skips it and does not try to catch up.",
          "A week later he has posted three times and feels fine instead of guilty.",
        ],
        takeaway: "Pick a rhythm lower than you think you need. Skipping is allowed, quitting is the real risk.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You can spend about 2 hours a week on content. Which request will give the most useful calendar?",
        options: [
          "Plan a post for every day this month",
          "Give me a 4-week plan for a baking channel, 2 videos a week, each doable in 2 hours total, on a repeating weekly pattern",
          "Tell me what is trending",
        ],
        answer: 1,
        explain: "It states topic, platform rhythm and your real time limit, so the plan fits your life.",
      },
    ],
    recap: [
      "A calendar turns a vague idea into dated tasks.",
      "Tell the AI your real time and rhythm.",
      "Batch work and plan around busy dates.",
      "Choose consistency over volume.",
    ],
    vocab: [
      { term: "Content calendar", def: "A schedule of what you will post, where and when." },
      { term: "Batching", def: "Making several posts in one sitting instead of one at a time." },
    ],
    tryIt: "Ask AI for a 2-week plan using only the time you really have, and cut anything you would not do.",
  },

  "creator-workflows/one-idea-ten-formats": {
    hook: "One good idea can feed a whole month of posts. What changes when it moves from video to email?",
    goals: [
      "Turn one idea into several formats that fit different platforms",
      "Adjust length, tone and hook for each platform",
      "Avoid posting the same text everywhere",
    ],
    examples: [
      {
        type: "example",
        title: "A study tip",
        context: "A student creator",
        setup: "Ravi has one tip: \"Study in 25-minute bursts, then take a 5-minute break.\"",
        steps: [
          "For a short video he asks for a 30-second script with a hook: \"Stop studying for hours. Do this instead.\"",
          "For a post he asks for a three-line caption with an emoji-free, calm tone.",
          "For his newsletter he asks for a short intro paragraph that tells a personal story about failing a test.",
          "He edits each one in his own words so they do not all sound the same.",
        ],
        takeaway: "Same idea, different shape: a hook for video, brevity for posts, a story for email.",
      },
      {
        type: "example",
        title: "A webinar turned into posts",
        context: "At work: marketing team",
        setup: "Joy's team hosted a 45-minute webinar on spotting phishing emails. She has the transcript.",
        steps: [
          "She asks AI for five key tips from the transcript, each in one sentence.",
          "She turns three into short posts, one into a checklist graphic and one into a blog intro.",
          "She asks for a summary email for people who missed the webinar.",
          "She checks every claim against the transcript, since AI can slip in tips nobody said.",
        ],
        takeaway: "Feed AI the real material and check it did not add things.",
      },
      {
        type: "example",
        title: "Copy-paste everywhere",
        context: "When it goes wrong",
        setup: "Mei posted the identical 150-word caption on four platforms. It got attention on one and was ignored on three.",
        steps: [
          "She sees that a long caption works on her blog but looks heavy on a quick-scroll feed.",
          "She asks AI to \"rewrite this for a 10-second skim: one hook line and two short lines, no hashtags.\"",
          "For her newsletter she keeps the long version and adds a personal note.",
          "She tracks which version gets the most replies and keeps doing more of that.",
        ],
        takeaway: "Each platform has its own length and style. Adapt before you post.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Which format fits?",
        bins: ["Short video", "Newsletter", "Quote card"],
        items: [
          { text: "A 20-second tip with a strong first line", bin: 0 },
          { text: "A personal story with background and lessons", bin: 1 },
          { text: "One memorable sentence in big letters", bin: 2 },
          { text: "A quick demo of a before-and-after", bin: 0 },
          { text: "A detailed how-to with links", bin: 1 },
          { text: "A short quote to share", bin: 2 },
        ],
        explain: "Short video loves quick, visual hooks. Newsletters can go deep. Quote cards need one line.",
      },
    ],
    recap: [
      "One idea can become many formats.",
      "Change the length, hook and tone for each platform.",
      "Edit AI drafts so they sound like you.",
      "Check that nothing was added that you did not say.",
    ],
    vocab: [
      { term: "Repurposing", def: "Reshaping one piece of content into different formats." },
      { term: "Hook", def: "The first line or second that makes someone keep watching or reading." },
    ],
    tryIt: "Take one tip you know and write it as a one-line quote, a three-line post and a 20-second spoken script.",
  },

  "creator-workflows/thumbnails-and-captions": {
    hook: "You have about one second to win a click. What does a thumbnail need to say in that second?",
    goals: [
      "Design a thumbnail that is readable at a tiny size",
      "Write a caption with a strong first line for your audience",
      "Write alt text that describes what an image really shows",
    ],
    examples: [
      {
        type: "example",
        title: "A cooking video thumbnail",
        context: "A hobby channel",
        setup: "Dara posts a video about fixing burnt rice. She needs a thumbnail that works at the size of a postage stamp.",
        steps: [
          "She picks one subject: a pot of rice with smoke curling out, and a wide-eyed face.",
          "She uses a bright yellow background and dark outline for high contrast, and two big words: \"BURNT?!\"",
          "She leaves clear space on one side for the text so the image is not cluttered.",
          "She shrinks the image to thumbnail size to check she can still read the word.",
        ],
        takeaway: "One subject, strong contrast, few big words. Test at tiny size.",
      },
      {
        type: "example",
        title: "A caption and alt text",
        context: "At work: shelter",
        setup: "Lauren posts a photo of a rescue dog named Biscuit for an animal shelter's account.",
        steps: [
          "She asks AI for a caption: \"Hook in the first line, friendly tone, under 40 words, mention adoption day Saturday.\"",
          "She picks the draft starting with \"Biscuit has been waiting for you.\"",
          "She asks for alt text and gets: \"A brown and white beagle mix with floppy ears sitting on a blue blanket.\"",
          "She checks the photo: the dog is on a green blanket, so she corrects the alt text.",
        ],
        takeaway: "AI can draft alt text, but you must check it describes what is really in the picture.",
      },
      {
        type: "example",
        title: "A misleading thumbnail",
        context: "When it goes wrong",
        setup: "Wei made a thumbnail with a giant explosion for a video about baking sourdough. Views went up, but many people left after 10 seconds.",
        steps: [
          "He checks his analytics: viewers drop off fast because the video has no explosion.",
          "He realizes the thumbnail made a promise the video did not keep.",
          "He changes it to a close-up of a golden loaf with the words \"First loaf!\", which is true.",
          "Views settle lower, but people watch longer and subscribe more.",
        ],
        takeaway: "Catchy is good. Misleading costs you trust.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which alt text is best for a photo of a child holding a lemonade cup at a stand with a sign?",
        options: [
          "Image",
          "Lemonade photo",
          "A smiling child in a yellow shirt holds a cup of lemonade at a stand with a hand-painted sign reading 50 cents",
        ],
        answer: 2,
        explain: "Good alt text describes what a person who cannot see the image would need to know.",
      },
    ],
    recap: [
      "A thumbnail needs one subject, high contrast and few big words.",
      "A caption needs a hook in its first line.",
      "Alt text and subtitles make posts accessible.",
      "Check AI's descriptions and never mislead with a thumbnail.",
    ],
    vocab: [
      { term: "Thumbnail", def: "The small preview image that represents a video." },
      { term: "Alt text", def: "A short written description of an image for people using screen readers." },
    ],
    tryIt: "Shrink one of your recent thumbnails or images to about 100 pixels wide and check if you can still tell what it is.",
  },

  "creator-workflows/staying-authentic": {
    hook: "If AI can write all your posts, why would anyone follow you instead of the tool?",
    goals: [
      "Decide which creative jobs to keep human and which to hand to AI",
      "Write a short voice guide that AI can follow",
      "Be honest with your audience about reviews, images and voices",
    ],
    examples: [
      {
        type: "example",
        title: "A voice guide for a fitness coach",
        context: "A solo creator",
        setup: "Marcus is a fitness coach who jokes a lot and hates hype words. His AI drafts keep sounding like a motivational poster.",
        steps: [
          "He writes a guide: \"Dry humor. Short sentences. Never use 'crush it' or 'no excuses'. Always mention one real client win.\"",
          "He pastes two captions he loves as examples.",
          "He asks: \"Draft a caption about Monday workouts following my guide.\"",
          "The draft is closer. He still rewrites the joke, since AI humor is rarely his.",
        ],
        takeaway: "A short guide with examples and a few never-do rules gets drafts close to your voice.",
      },
      {
        type: "example",
        title: "A shop owner's reviews page",
        context: "A small business",
        setup: "Lily owns a candle shop. A friend suggests asking AI to write customer reviews for the website because it has none yet.",
        steps: [
          "Lily thinks about it: reviews tell shoppers what real people experienced.",
          "Fake reviews would deceive customers and break many platforms' rules, and in many places laws about advertising.",
          "She asks five real customers for honest feedback instead, and uses AI to help write a friendly request message.",
          "Two weeks later she has three real reviews. They are short, honest and far more convincing.",
        ],
        takeaway: "Reviews and testimonials must come from real people with real experience.",
      },
      {
        type: "example",
        title: "Losing the voice",
        context: "When it goes wrong",
        setup: "Grace let AI write everything for her travel blog. Her readers started commenting, \"This does not sound like you anymore.\"",
        steps: [
          "She rereads her old posts. They had odd details like the smell of fried dough in a street market.",
          "The AI posts were smooth and generic: \"a vibrant tapestry of culture.\"",
          "She goes back to writing the stories herself and uses AI only for packing lists, captions and scheduling.",
          "Comments return, and one reader writes that the blog feels like her again.",
        ],
        takeaway: "Use AI for logistics and formatting. Keep the stories, opinions and details yours.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A brand asks you to post a review of a product you have not tried and says AI can write it. What is the best response?",
        options: [
          "Post it, since AI wrote it and it is their request",
          "Decline until you have really used it, then write your own honest review and disclose any payment or gift",
          "Post it with a five-star rating anyway",
          "Post it without saying it is an ad",
        ],
        answer: 1,
        explain: "Your audience trusts that you really tried it. Honest reviews and disclosure of paid posts protect that trust.",
      },
    ],
    recap: [
      "Hand AI the busywork and keep stories and opinions human.",
      "A voice guide with examples helps drafts sound like you.",
      "Reviews and testimonials must come from real experience.",
      "Be open about AI images and voices where it matters.",
    ],
    vocab: [
      { term: "Authentic", def: "True to who you are and honest about what is real." },
      { term: "Voice guide", def: "A short description of how you write that you can give to an AI tool." },
    ],
    tryIt: "Write three \"always\" and two \"never\" rules for your own voice, and use them in your next AI prompt.",
  },

  "plan-anything/trips-and-itineraries": {
    hook: "Planning a trip can take longer than the trip itself. What if you got a first draft in a minute?",
    goals: [
      "Give AI the details it needs to draft an itinerary",
      "Ask for a backup plan and a realistic pace",
      "Verify hours, prices and travel rules before booking",
    ],
    examples: [
      {
        type: "example",
        title: "A weekend with grandparents",
        context: "A family weekend",
        setup: "Hiroshi wants a two-day visit to a nearby city with his parents, who are in their seventies and tire easily.",
        steps: [
          "His prompt: \"Plan 2 days in Portland for three adults, two in their 70s. Slow pace, little walking, one big meal a day, a rainy-day backup.\"",
          "The AI suggests a morning garden visit, a long lunch, a rest, then a short museum visit.",
          "Hiroshi notices a bridge walk that is too far for his parents and asks for a seated alternative.",
          "The plan gets a rest hour each afternoon, which was the detail that mattered most.",
        ],
        takeaway: "Tell the AI who is going and how they like to travel. Pace is a detail worth stating.",
      },
      {
        type: "example",
        title: "A team offsite",
        context: "At work: small company",
        setup: "Noor needs a one-day offsite for 12 coworkers, with a $60 per person budget, including lunch.",
        steps: [
          "She asks for a schedule with a 9 a.m. start, one workshop, lunch, and a team activity, with costs.",
          "The AI suggests a park pavilion, a catered lunch and a scavenger hunt.",
          "She calls the park office. The pavilion needs a permit and closes at 5, which the AI had not said.",
          "She adjusts the schedule to end at 4:30 and adds the permit to her to-do list.",
        ],
        takeaway: "AI drafts the plan. A phone call to the venue tells you what is true.",
      },
      {
        type: "example",
        title: "A place that does not exist",
        context: "When it goes wrong",
        setup: "Santiago's itinerary included a \"Café Luna\" with a sunset terrace. He could not find it on any map.",
        steps: [
          "He searches the name with the city. No results, no reviews, no photos.",
          "AI can make up places that sound believable, especially smaller ones.",
          "He asks the AI to list only well-known landmarks and tells it he will verify each.",
          "He confirms each stop on a map app and the venue's own page before building the day around it.",
        ],
        takeaway: "If you cannot find a place on a map or official site, treat it as not real.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Check before you book, or fine to trust the draft?",
        bins: ["Check first", "Fine as a draft"],
        items: [
          { text: "Opening hours of a museum", bin: 0 },
          { text: "A rough idea of which neighborhoods are near each other", bin: 1 },
          { text: "A ticket price", bin: 0 },
          { text: "Visa or passport rules", bin: 0 },
          { text: "A suggestion to start the day with a market visit", bin: 1 },
          { text: "A restaurant's reservation policy", bin: 0 },
        ],
        explain: "Anything that costs money or can change, like prices, hours and rules, must be checked. Ideas and order are fine as drafts.",
      },
    ],
    recap: [
      "Give AI the place, days, travelers, budget and preferences.",
      "Ask for a pace that fits and a backup plan.",
      "AI can invent places and be out of date.",
      "Verify hours, prices and rules on official sources.",
    ],
    vocab: [
      { term: "Itinerary", def: "A plan of what you will do each day on a trip." },
      { term: "Backup plan", def: "What you will do if the weather or timing changes." },
    ],
    tryIt: "Ask AI for a one-day plan for a place you could visit this month, then check two stops on their own websites.",
  },

  "plan-anything/meals-and-grocery-lists": {
    hook: "What is for dinner? It might be the most asked question in the world. Can AI answer it for your fridge?",
    goals: [
      "Ask AI for meals using what you have and your time limit",
      "Turn a meal plan into a grocery list sorted by aisle",
      "Handle allergies and diets safely by checking labels yourself",
    ],
    examples: [
      {
        type: "example",
        title: "Fridge clean-out",
        context: "A busy home",
        setup: "Tasha has rice, eggs, spinach and half a lemon, and 20 minutes before her kids' practice.",
        steps: [
          "She types: \"I have rice, eggs, spinach and a lemon. Give me 3 dinners under 20 minutes for 3 people.\"",
          "The AI suggests egg fried rice, a spinach omelet with lemon rice and a rice bowl with a soft egg.",
          "She picks the fried rice and asks for a short shopping list for anything missing.",
          "It lists soy sauce and green onions. She already has soy sauce, so she crosses it off.",
        ],
        takeaway: "List what you really have and your time limit. Edit the shopping list for what you already own.",
      },
      {
        type: "example",
        title: "A week for a food allergy",
        context: "A family with an allergy",
        setup: "Dmitri cooks for his daughter, who is allergic to peanuts and tree nuts. He wants a week of lunches.",
        steps: [
          "He states the allergy clearly: \"No peanuts or tree nuts, and note any risk of cross-contact.\"",
          "The AI suggests a week of lunches and flags sauces and breads that often have nut traces.",
          "Dmitri reads the ingredient label and the allergy statement on each packaged product himself.",
          "He asks his daughter's doctor if any item he is unsure about is fine, rather than relying on the chatbot.",
        ],
        takeaway: "AI can help with ideas, but labels and doctors decide what is safe for an allergy.",
      },
      {
        type: "example",
        title: "A list that wastes money",
        context: "When it goes wrong",
        setup: "Ellie asked for a week of dinners and got a grocery list with 40 items, including three new spices she will use once.",
        steps: [
          "She looks at the total and sees it is double her usual budget.",
          "She asks again: \"Redo the plan using the same 12 ingredients across meals. Budget $70. Use what I have: pasta, canned beans and onions.\"",
          "The new plan reuses ingredients and the list drops to 18 items.",
          "She adds a note: \"Sort by aisle,\" so shopping takes less time.",
        ],
        takeaway: "Give a budget and ask to reuse ingredients so the list stays practical.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You are planning meals for a guest with a serious food allergy. What is the safest approach?",
        options: [
          "Trust the AI's recipe, because it mentioned the allergy",
          "Use AI for ideas, then check every label yourself and ask the guest or their doctor about anything unsure",
          "Skip telling the AI about the allergy",
          "Guess based on how the food looks",
        ],
        answer: 1,
        explain: "For allergies, labels and the person's doctor are the authority. AI can miss hidden ingredients.",
      },
    ],
    recap: [
      "Tell AI your ingredients, time, servings and budget.",
      "Ask for a grocery list sorted by aisle.",
      "Always mention allergies and diets.",
      "Check labels yourself for safety.",
    ],
    vocab: [
      { term: "Allergen", def: "A food or substance that can cause an allergic reaction." },
      { term: "Cross-contact", def: "When a tiny bit of one food gets into another, which can matter for allergies." },
    ],
    tryIt: "Look in your kitchen, list five ingredients and ask AI for two dinners using them. Check that you really have what it says.",
  },

  "plan-anything/events-and-parties": {
    hook: "A party is a small project with a deadline and guests. Which parts should a helper do for you?",
    goals: [
      "Ask AI for a checklist and timeline from the details of an event",
      "Decide which choices are yours and which are for AI to draft",
      "Confirm prices and bookings with the source before paying",
    ],
    examples: [
      {
        type: "example",
        title: "A backyard birthday",
        context: "A kid's birthday",
        setup: "Amara is planning a 7th birthday for 12 kids in her backyard in three weeks with a $150 budget.",
        steps: [
          "Her prompt includes the occasion, 12 kids, $150, the backyard, and \"week-by-week checklist.\"",
          "The AI gives week 1: invitations and cake order. Week 2: games and supplies. Week 3: confirm, buy food.",
          "She changes the cake to cupcakes to save money and adds a rain plan for the garage.",
          "She decides on the guest list herself, because that is a family decision.",
        ],
        takeaway: "AI makes the checklist. You decide the people and the money.",
      },
      {
        type: "example",
        title: "A retirement lunch",
        context: "At work: school office",
        setup: "Gloria must organize a surprise lunch for a retiring secretary, with 30 guests and $400 from the staff fund.",
        steps: [
          "She asks for a timeline working backward from the date, a budget split and a short invitation that does not spoil the surprise.",
          "The AI suggests catering at about $11 per person, a card for everyone to sign and a slide of photos.",
          "She calls two caterers, since the AI's price was a rough guess, and finds one for $12 a person.",
          "She adjusts the budget and adds a coordinator to collect cards.",
        ],
        takeaway: "Ask AI to work backward from the date, then replace its guessed prices with real quotes.",
      },
      {
        type: "example",
        title: "A surprise that was not a surprise",
        context: "When it goes wrong",
        setup: "Yusuf asked AI to write the invitation for a surprise party. It said \"Come celebrate Dad's 50th with a surprise!\" and he sent it to the family group chat, where Dad was a member.",
        steps: [
          "Dad saw the message. The surprise was spoiled.",
          "The AI only did what he asked, since it did not know Dad was in the chat.",
          "Yusuf realizes sending a message was his decision and he should have checked the audience first.",
          "Next time he asks the AI for the wording and sends it to guests individually, after he reviews it himself.",
        ],
        takeaway: "AI does not know who will see a message. Check who gets it before you send.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "The AI suggests a venue \"usually costs about $200 and is often free on Saturdays.\" What should you do?",
        options: [
          "Book it for Saturday and pay $200",
          "Call or check the venue's own page for price and availability before you decide",
          "Ask the AI again until the answer changes",
        ],
        answer: 1,
        explain: "Words like usually and often are a clue that the AI is guessing. Confirm with the venue.",
      },
    ],
    recap: [
      "Give AI the occasion, guest count, budget, place and date.",
      "Ask for a checklist or timeline.",
      "Guests, money and feelings are your decisions.",
      "Confirm prices and bookings before you pay.",
    ],
    vocab: [
      { term: "Timeline", def: "A list of tasks in order, with dates they need to be done." },
      { term: "Quote", def: "A price a business gives you for a job, which you can compare." },
    ],
    tryIt: "Ask AI for a week-by-week checklist for a real or pretend party, then cross out anything you would not do.",
  },

  "plan-anything/weekly-schedules": {
    hook: "Your week has more moving pieces than a train station. Can AI help you find the clashes before they happen?",
    goals: [
      "List the fixed commitments in your week",
      "Ask AI for a table of the week with clashes flagged",
      "Adjust the plan when something changes",
    ],
    examples: [
      {
        type: "example",
        title: "A family of four",
        context: "A busy family",
        setup: "Chen works 8 to 4, his wife Lin works nights on Thursday, and the kids have soccer on Tuesday and a dentist visit on Wednesday.",
        steps: [
          "Chen writes the fixed items first with times: work, Lin's Thursday shift, soccer 5 to 6, dentist 3:30.",
          "He adds flexible items: groceries, laundry and a family movie night.",
          "He asks: \"Make a Mon to Fri table, flag clashes, and say who can do pickups.\"",
          "The AI flags that the dentist visit overlaps with his work, and suggests Lin's afternoon free time instead.",
        ],
        takeaway: "Fixed times first, flexible tasks second, and ask the AI to flag clashes.",
      },
      {
        type: "example",
        title: "Exam week",
        context: "A student's week",
        setup: "Keira, a college student, has three exams, a 12-hour shift at a café and a family dinner on Sunday.",
        steps: [
          "She lists exam times and the shift as fixed, and study blocks as flexible.",
          "She asks AI to schedule 6 study blocks of 90 minutes with a break after each, and sleep before each exam.",
          "The table puts a study block after her long shift. She realizes she will be too tired and moves it.",
          "She keeps Sunday dinner, since rest and family matter, and asks AI to shift the rest around it.",
        ],
        takeaway: "Check the plan against how you will really feel. Rest is part of the schedule.",
      },
      {
        type: "example",
        title: "A plan that breaks on Wednesday",
        context: "When it goes wrong",
        setup: "Rafael's weekly plan was fine until his car broke down on Wednesday and everything slid.",
        steps: [
          "He opens the chat and tells the AI: \"My car is out until Friday. Here is what I missed. Re-plan the rest of the week.\"",
          "The AI suggests moving two errands to Saturday, using a bus for work and dropping a low priority task.",
          "Rafael confirms the bus times himself on the transit website.",
          "He saves the new table on his phone and deletes the old one.",
        ],
        takeaway: "A plan is allowed to change. Ask for a new version when life does.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "What should you give the AI first to make a useful weekly schedule?",
        options: [
          "A list of everything you hope to do someday",
          "Your fixed commitments with exact times",
          "Your favorite colors for the table",
        ],
        answer: 1,
        explain: "Fixed times are the frame. Everything else goes around them.",
      },
    ],
    recap: [
      "List fixed commitments first, then flexible tasks.",
      "Ask for a table and flagged clashes.",
      "Include rest and travel time.",
      "Ask for a re-plan when the week changes.",
    ],
    vocab: [
      { term: "Fixed commitment", def: "Something at a set time that you cannot move, like work or an appointment." },
      { term: "Clash", def: "Two things scheduled at the same time." },
    ],
    tryIt: "Write your fixed commitments for tomorrow and ask AI to place three flexible tasks around them.",
  },

  "money-basics-with-ai/building-a-budget": {
    hook: "Where did your money go this month? A budget answers that before the month ends instead of after.",
    goals: [
      "Sort income and spending into simple categories",
      "Ask AI to draft a budget using made-up or rounded numbers",
      "Keep account numbers and passwords out of the chat",
    ],
    examples: [
      {
        type: "example",
        title: "A first-job budget",
        context: "A teen with a part-time job",
        setup: "Jamal earns about $400 a month from a weekend job and wants to save for a bike.",
        steps: [
          "He tells the AI: \"I earn $400 a month. I spend about $120 on food out, $60 on phone, $50 on fun. I want to save $150 for a bike in 4 months.\"",
          "The AI shows a table with needs, wants and savings, and notes he is $20 short.",
          "Jamal decides to cut food out to $100 himself.",
          "He keeps the table in his notes app and checks it every Sunday.",
        ],
        takeaway: "A budget is a table of income, spending and savings. You decide what to cut.",
      },
      {
        type: "example",
        title: "A family monthly plan",
        context: "A household",
        setup: "Mara and Joel have a combined income of about $4,200 a month and want to understand where $600 is going each month.",
        steps: [
          "They round their numbers and leave out account details.",
          "They ask for categories: housing, food, transport, bills, savings and everything else.",
          "The AI suggests they track the \"everything else\" group for one month, since that is where small purchases hide.",
          "They read their own bank statement, and enter rounded totals by hand, with no logins shared.",
        ],
        takeaway: "Use rounded totals. The chat does not need your account details.",
      },
      {
        type: "example",
        title: "The over-confident advice",
        context: "When it goes wrong",
        setup: "Nolan asked: \"Should I pay off my loan or invest my $5,000?\" The AI gave a confident answer without knowing his interest rate or other debts.",
        steps: [
          "Nolan notices the AI did not ask about his loan's interest rate, his emergency savings or his job.",
          "The right answer depends on those details, so a confident reply was a guess.",
          "He asks instead: \"What questions should I ask a financial advisor about paying a loan versus investing?\"",
          "He uses the list at a free appointment with a nonprofit credit counselor.",
        ],
        takeaway: "For big money choices, use AI to prepare questions and let a qualified person advise.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to share with an AI chat, or keep private?",
        bins: ["Fine to share", "Keep private"],
        items: [
          { text: "\"I earn about $2,000 a month\"", bin: 0 },
          { text: "Your bank password", bin: 1 },
          { text: "A list of categories like rent, food and transport", bin: 0 },
          { text: "Your full card number", bin: 1 },
          { text: "A made-up example budget", bin: 0 },
          { text: "Your social security or national ID number", bin: 1 },
        ],
        explain: "Rounded numbers and categories are fine. Passwords, card numbers and ID numbers should never go into a chat.",
      },
    ],
    recap: [
      "A budget sorts income, spending and savings.",
      "Use rounded or made-up numbers in AI chats.",
      "Never share passwords, card numbers or ID numbers.",
      "Use AI to organize and prepare questions, not to make big decisions.",
    ],
    vocab: [
      { term: "Budget", def: "A plan for how you will use your money each month." },
      { term: "Category", def: "A group of similar spending, like food or transport." },
    ],
    tryIt: "Write down your last month's spending in five rounded categories and ask AI to show it as a simple table.",
  },

  "money-basics-with-ai/bills-and-fine-print": {
    hook: "Almost nobody reads the full terms before clicking agree. What if a helper could point to the parts that cost you?",
    goals: [
      "Ask AI to explain a clause in plain words",
      "Find fees, renewal dates and cancellation rules",
      "Verify a summary against the real document before signing",
    ],
    examples: [
      {
        type: "example",
        title: "A gym contract",
        context: "A gym sign-up",
        setup: "Ibrahim is about to sign a 12-month gym contract. A clause says the plan renews automatically unless he cancels 30 days before.",
        steps: [
          "He copies just that clause, removing his name and number, and asks: \"Explain this in plain words and list questions I should ask.\"",
          "The AI says: if you do nothing, you pay for another year, and you must act a month before the end.",
          "It suggests questions: How do I cancel? Is there a fee? Can I do it online?",
          "He puts the cancel date in his calendar and asks the gym the questions in writing.",
        ],
        takeaway: "AI turns dense text into plain words and questions. Confirm answers with the company.",
      },
      {
        type: "example",
        title: "A hospital bill",
        context: "A medical bill",
        setup: "Doreen got a hospital bill with confusing codes and a total that is higher than she expected.",
        steps: [
          "She removes her name, account and date of birth, and pastes the line items.",
          "She asks: \"Explain what each line means and which might be worth asking about.\"",
          "The AI explains the terms and points out two similar charges that might be duplicates.",
          "She calls the billing office with a list, and asks for an itemized bill and if a payment plan or help is available.",
        ],
        takeaway: "AI can help you form questions. The billing office and a nonprofit counselor can confirm answers.",
      },
      {
        type: "example",
        title: "The summary that missed a fee",
        context: "When it goes wrong",
        setup: "Paulo asked AI to summarize his phone contract. The summary said \"no extra fees,\" but his first bill had a $35 activation fee.",
        steps: [
          "He goes back to the contract and searches the word \"fee.\" The activation fee is in a small table near the end.",
          "The AI had summarized the main text and missed the table.",
          "Paulo contacts the company, shows the clause and asks for a refund of the fee because it was not made clear.",
          "He learns to ask: \"List every fee, charge, renewal and cancellation rule in this text.\" Then he checks each one himself.",
        ],
        takeaway: "Summaries can miss parts. Ask for fees by name and verify them in the document.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Before you paste a contract or bill into an AI chat, what should you do?",
        options: [
          "Include your full name, address and account number so it is accurate",
          "Remove personal details like names and account numbers",
          "Paste only the first line",
        ],
        answer: 1,
        explain: "The AI does not need your identity to explain the wording. Remove personal details first.",
      },
    ],
    recap: [
      "AI can translate fine print into plain words.",
      "Ask it to list fees, renewal and cancellation rules.",
      "Remove personal details before pasting.",
      "Verify in the real document and ask the company in writing.",
    ],
    vocab: [
      { term: "Auto-renewal", def: "A contract that continues automatically unless you cancel in time." },
      { term: "Clause", def: "One section or rule in a contract." },
    ],
    tryIt: "Find one subscription you pay for, check its cancellation rule and write down the date it renews.",
  },

  "money-basics-with-ai/comparing-options": {
    hook: "Plan A is cheaper per month. Plan B is cheaper over a year. Which one really costs less?",
    goals: [
      "Ask AI to compare options using real numbers and one time span",
      "Calculate total cost, not just the monthly price",
      "Confirm important details with the provider",
    ],
    examples: [
      {
        type: "example",
        title: "Two internet plans",
        context: "A household decision",
        setup: "Farah is choosing between two home internet plans. Plan A is $45 a month with a $60 install fee. Plan B is $55 a month with free install.",
        steps: [
          "She asks: \"Compare total cost over 24 months, and what I give up with each.\"",
          "The AI calculates Plan A: 24 x 45 + 60 = $1,140. Plan B: 24 x 55 = $1,320.",
          "It notes Plan B might have faster speed or no contract, which she needs to confirm.",
          "She checks both providers' pages for speeds and contract length, and picks Plan A, since the savings are $180.",
        ],
        takeaway: "Always compare the total over the same time span, including one-time fees.",
      },
      {
        type: "example",
        title: "Choosing a used car",
        context: "A used car lot",
        setup: "Tobias is comparing two used cars. Car A costs $9,000 and uses a lot of gas. Car B costs $10,500 and is efficient. He drives 12,000 miles a year.",
        steps: [
          "He asks AI to make a side-by-side table including yearly fuel, using numbers he looked up himself for each car's fuel economy and local gas prices.",
          "The AI adds up three years of fuel and shows the gap narrowing to a few hundred dollars.",
          "It reminds him to ask about repair history and to get a mechanic's inspection.",
          "He books an inspection for both cars before choosing, since a table cannot see rust or engine problems.",
        ],
        takeaway: "AI can organize costs. A physical check by a professional covers what a table cannot.",
      },
      {
        type: "example",
        title: "Out-of-date prices",
        context: "When it goes wrong",
        setup: "Celine asked, \"What is the cheapest streaming bundle right now?\" The AI named prices that turned out to be old.",
        steps: [
          "She finds the providers' current pages and sees every price is different.",
          "AI models do not reliably know today's prices unless they are given them or can look them up.",
          "She copies the real prices into the prompt and asks for the yearly cost of each combination.",
          "The result is useful because the numbers are hers, and she double-checks the math with a calculator.",
        ],
        takeaway: "Paste current prices into your prompt. Do not ask AI to recall prices from memory.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Plan X costs $20 a month with a $100 setup fee. Plan Y costs $28 a month with no fee. Which is cheaper over 12 months?",
        options: [
          "Plan X: $340",
          "Plan Y: $336",
          "They cost the same",
          "Plan X: $240",
        ],
        answer: 1,
        explain: "Plan X is 12 x 20 + 100 = $340. Plan Y is 12 x 28 = $336. The fee changes the answer, which is why totals matter.",
      },
    ],
    recap: [
      "Give AI the real numbers for each option.",
      "Compare total cost over the same time span.",
      "Include one-time fees and what you give up.",
      "Check the math and the provider's terms yourself.",
    ],
    vocab: [
      { term: "Total cost", def: "Everything you pay over a period, including fees." },
      { term: "Trade-off", def: "Something you give up to get something else." },
    ],
    tryIt: "Pick two real subscriptions or plans you could choose between and calculate the 12-month total for each, then check with AI.",
  },

  "money-basics-with-ai/why-ai-isnt-a-financial-advisor": {
    hook: "An AI can explain compound interest brilliantly. Should it tell you what to do with your savings?",
    goals: [
      "Separate learning about money from making personal money decisions",
      "Prepare good questions for a qualified professional",
      "Recognize scams that use AI or guaranteed returns as bait",
    ],
    examples: [
      {
        type: "example",
        title: "Learning what an index fund is",
        context: "A first-time investor",
        setup: "Hana has $1,000 she wants to understand how to grow, and has never invested.",
        steps: [
          "She asks AI: \"Explain what an index fund is in plain words, with a simple example.\"",
          "The AI explains it is a basket of many companies bought together, so the risk is spread out.",
          "She asks: \"Write 5 questions I should ask a financial advisor about whether it suits me.\"",
          "She brings the list to a free consultation, and the advisor can see her full situation. AI cannot.",
        ],
        takeaway: "Use AI to learn the words and prepare questions. A professional decides what suits you.",
      },
      {
        type: "example",
        title: "Taxes for a freelancer",
        context: "At work: freelancer",
        setup: "Diego started freelancing and does not know what he can deduct from his taxes.",
        steps: [
          "He asks AI to explain general terms like deduction, estimated tax and invoice.",
          "He asks for a list of questions for a tax preparer, and a checklist of documents to bring.",
          "He does not ask the AI how much to claim, since tax rules depend on his country and situation.",
          "The preparer answers his questions in one meeting, and Diego saves time and worry.",
        ],
        takeaway: "AI prepares you for the professional meeting. It does not replace their advice.",
      },
      {
        type: "example",
        title: "The guaranteed-returns message",
        context: "When it goes wrong",
        setup: "Yara got a message: \"Our AI trading bot guarantees 20% a month. Send a deposit today to start.\"",
        steps: [
          "She notices three warning signs: a guaranteed return, urgency and a request to send money.",
          "Real investments carry risk, and no one can honestly guarantee big returns.",
          "She does not reply, and she reports the message to her messaging app and her country's consumer protection agency.",
          "She tells her family about the trick so they do not fall for it either.",
        ],
        takeaway: "Guaranteed returns, urgency and requests for deposits are classic scam signs, even when AI is mentioned.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Good use of AI, or ask a professional?",
        bins: ["Good use of AI", "Ask a professional"],
        items: [
          { text: "Explain what a credit score is", bin: 0 },
          { text: "Decide whether to cash out my retirement account", bin: 1 },
          { text: "Write questions for my bank about a loan", bin: 0 },
          { text: "Decide exactly how much tax I owe", bin: 1 },
          { text: "Explain what inflation means", bin: 0 },
          { text: "Choose which stock to put all my savings in", bin: 1 },
        ],
        explain: "Learning concepts and preparing questions suits AI. Choices with your own real money need a qualified person who knows your situation.",
      },
    ],
    recap: [
      "AI explains money ideas well.",
      "It does not know your full situation and is not accountable for results.",
      "Use it to prepare questions for professionals.",
      "Guaranteed high returns are a scam warning sign.",
    ],
    vocab: [
      { term: "Financial advisor", def: "A qualified person who gives advice about your money based on your situation." },
      { term: "Index fund", def: "A fund that holds many companies at once, to spread risk." },
    ],
    tryIt: "Ask AI to explain one money word you have heard, and write two questions about it for someone who knows your situation.",
  },

  "health-info-carefully/a-diagnosis-in-plain-words": {
    hook: "Medical words can sound scarier than they are. Can AI be a translator without playing doctor?",
    goals: [
      "Use AI to understand medical words you were already given",
      "Prepare questions to bring back to your doctor",
      "Know when to skip the chatbot and get real help",
    ],
    examples: [
      {
        type: "example",
        title: "A word on a lab result",
        context: "After a check-up",
        setup: "Marisol's lab report says \"LDL cholesterol: borderline high,\" and she does not know what that means.",
        steps: [
          "She asks AI: \"What does LDL cholesterol mean in simple words, and what questions could I ask my doctor?\"",
          "The AI explains LDL is one type of cholesterol in the blood, and suggests questions about target levels and food or exercise changes.",
          "She does not ask what medicine to take, because that is the doctor's decision.",
          "She brings the questions to her follow-up and feels less nervous.",
        ],
        takeaway: "AI can translate words you were given. Your doctor interprets what they mean for you.",
      },
      {
        type: "example",
        title: "A parent reads a school nurse note",
        context: "At school",
        setup: "Ahmed received a note from his son's school nurse mentioning \"mild scoliosis screening result.\"",
        steps: [
          "He asks AI to explain scoliosis in plain words and what a screening is.",
          "The AI explains it is a sideways curve of the spine and that screening is only a first check, not a diagnosis.",
          "He writes a list of questions for the pediatrician: Is more testing needed? How often should we check?",
          "He lets the pediatrician decide next steps, rather than relying on the AI's general description.",
        ],
        takeaway: "A screening is not a diagnosis. Take the next step with a professional.",
      },
      {
        type: "example",
        title: "Scary words at midnight",
        context: "When it goes wrong",
        setup: "Lena got her test results online late at night and searched her symptoms in a chatbot, which listed several serious conditions.",
        steps: [
          "She feels panic building as she reads the list.",
          "A chatbot cannot examine her or see her history, so a list of possibilities can scare without helping.",
          "She closes the chat and writes down her questions, then uses the clinic's nurse line or messages her doctor in the morning.",
          "If she felt seriously unwell, such as chest pain or trouble breathing, she would call her emergency number right away.",
        ],
        takeaway: "Lists of scary possibilities are not a diagnosis. Contact a professional, and call emergency services for urgent symptoms.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request is a safe way to use AI with a health word you were given?",
        options: [
          "Tell me which illness I have and which medicine to take",
          "Explain this term in simple words, and give me three questions for my doctor",
          "Tell me if I can skip my appointment",
        ],
        answer: 1,
        explain: "Understanding terms and preparing questions is helpful. Diagnosis and medicine choices belong to professionals.",
      },
    ],
    recap: [
      "AI can explain medical words in plain language.",
      "It cannot examine you or know your history.",
      "Bring your questions back to a doctor, nurse or pharmacist.",
      "For emergencies, call your local emergency number.",
    ],
    vocab: [
      { term: "Diagnosis", def: "A doctor's decision about what illness or condition a person has." },
      { term: "Screening", def: "A quick check that looks for possible problems, not a final answer." },
    ],
    tryIt: "Pick a health word you have heard, ask AI to explain it in plain words, and write one question to ask a professional.",
  },

  "health-info-carefully/questions-for-your-doctor": {
    hook: "Most appointments last a few minutes. How do you make sure you ask what matters?",
    goals: [
      "Turn worries into a short, clear list for your visit",
      "Describe symptoms with when, how long and what helps",
      "Leave personal identifiers out of the chat",
    ],
    examples: [
      {
        type: "example",
        title: "A parent before a pediatric visit",
        context: "A pediatric visit",
        setup: "Sunita's daughter has had a cough at night for two weeks. Sunita has five minutes with the doctor.",
        steps: [
          "She tells AI: \"My 6-year-old has had a night cough for 2 weeks, worse when lying down, no fever. Help me write a short note and 4 questions for her doctor.\"",
          "The AI organizes it: symptom, how long, when worse, what she tried, plus questions about causes and when to come back.",
          "She leaves out her daughter's name and birth date.",
          "She hands the note to the doctor, who gets a clear picture in seconds.",
        ],
        takeaway: "A clear note about when, how long and what changed makes short visits count.",
      },
      {
        type: "example",
        title: "Caring for an older parent",
        context: "Caring for a parent",
        setup: "Tendai takes his mother to her check-up. She has been dizzy in the mornings and takes several medicines.",
        steps: [
          "He writes what he has noticed: dizzy after standing, started 10 days ago, worse in the morning.",
          "He asks AI to turn his notes into a one-page summary and 5 questions about dizziness and medicines.",
          "He brings the real list of medicine names from her bottles, because the doctor needs accurate information.",
          "The doctor reviews the medicines and decides if any need to change. Tendai does not change anything himself.",
        ],
        takeaway: "Bring accurate lists, like medicine names, from the real bottles. The doctor makes any changes.",
      },
      {
        type: "example",
        title: "Questions that are too many",
        context: "When it goes wrong",
        setup: "Brooke asked AI for questions about her back pain and got 25. In the appointment she ran out of time after question 4.",
        steps: [
          "She sees that more questions are not better when time is short.",
          "She asks the AI: \"Pick the top 3 questions for a 10-minute visit, and rank them.\"",
          "She puts the most important one first and keeps the rest as backup.",
          "At the visit she gets answers to all three and writes down the doctor's advice in her own words.",
        ],
        takeaway: "Rank your questions. Put the one that matters most first.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Include in your doctor's note, or leave out of the chat?",
        bins: ["Include in the note", "Leave out of the AI chat"],
        items: [
          { text: "When the symptom started", bin: 0 },
          { text: "Your full name and birth date", bin: 1 },
          { text: "What makes it better or worse", bin: 0 },
          { text: "Your insurance member ID", bin: 1 },
          { text: "What medicines you take (names and doses)", bin: 0 },
          { text: "Your home address", bin: 1 },
        ],
        explain: "Details about the symptom help the doctor. Identity numbers and addresses do not belong in an AI chat.",
      },
    ],
    recap: [
      "Appointments are short, so prepare a clear list.",
      "Describe when it started, how long and what changes it.",
      "Rank your questions and put the key one first.",
      "Keep identity details out of the chat.",
    ],
    vocab: [
      { term: "Symptom", def: "A sign that something may be wrong, like pain or a cough." },
      { term: "Follow-up", def: "A later visit to check on how things are going." },
    ],
    tryIt: "Write three questions for your next check-up and rank them from most to least important.",
  },

  "health-info-carefully/red-flags-when-to-get-help": {
    hook: "Some symptoms cannot wait for a chatbot. Do you know which ones, and who to call?",
    goals: [
      "Recognize signs that need emergency help right away",
      "Choose between asking AI, calling a doctor and calling emergency services",
      "Make a list of important phone numbers before you need them",
    ],
    examples: [
      {
        type: "example",
        title: "Sudden chest pain",
        context: "An emergency at home",
        setup: "Wendell, 58, feels sudden pressure in his chest and shortness of breath while watching TV. His grandson is next to him.",
        steps: [
          "His grandson wants to open a chatbot and ask what it could be.",
          "Wendell's daughter, on the phone, says no: chest pain with trouble breathing means call emergency services now.",
          "They call the local emergency number and follow the operator's instructions.",
          "Every minute matters. A chatbot cannot see him, check his pulse or send help.",
        ],
        takeaway: "For sudden chest pain, trouble breathing or signs of a stroke, call emergency services first.",
      },
      {
        type: "example",
        title: "A rash that stays",
        context: "A doctor's office",
        setup: "Alicia has had an itchy rash on her arm for two weeks that is not improving. She is not in pain and feels fine otherwise.",
        steps: [
          "This is not an emergency, but it has lasted two weeks, which is a reason to see someone.",
          "She asks AI to explain common words doctors use for rashes and to help her write when it started and what she has tried.",
          "She books a regular appointment, or a nurse line call, and brings the notes.",
          "She does not use AI to pick a cream or steroid, since that is for a doctor or pharmacist to advise.",
        ],
        takeaway: "Ongoing symptoms deserve a real appointment. AI helps you prepare for it.",
      },
      {
        type: "example",
        title: "The reassuring chatbot",
        context: "When it goes wrong",
        setup: "Omar had a severe headache and blurry vision. A chatbot told him it was \"probably just stress,\" and he went to bed.",
        steps: [
          "He wakes up with the symptoms worse and a family member insists he seek care.",
          "A chatbot cannot examine him, and \"probably\" is a guess, not a safe answer.",
          "He goes to urgent care, where staff can check him properly.",
          "Omar now keeps a rule: when something feels seriously wrong, call a professional, no matter what a chatbot says.",
        ],
        takeaway: "Trust your body over a chatbot's reassurance. Get a real person involved.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A friend suddenly has a drooping face and slurred speech. What should you do?",
        options: [
          "Ask a chatbot what it could be",
          "Wait to see if it passes",
          "Call the local emergency number right away",
          "Send them to bed",
        ],
        answer: 2,
        explain: "These can be signs of a stroke. Quick emergency care matters more than anything else.",
      },
    ],
    recap: [
      "Chest pain, trouble breathing, stroke signs and severe bleeding need emergency help.",
      "Ongoing symptoms deserve a call to a doctor.",
      "AI is for learning and preparing, not for deciding if it is urgent.",
      "Write down your emergency and doctor numbers now.",
    ],
    vocab: [
      { term: "Emergency", def: "A sudden, serious situation that needs help immediately." },
      { term: "Red flag", def: "A warning sign that means you should get help." },
    ],
    tryIt: "Write your local emergency number, your doctor's phone number and one nurse advice line on a note on your fridge or phone.",
  },

  "health-info-carefully/never-a-replacement-for-a-professional": {
    hook: "AI can help you understand and prepare. So why is it never the one who decides?",
    goals: [
      "Explain why diagnosis and treatment come from a professional",
      "Use AI to organize information for a doctor or pharmacist",
      "Protect your private health details when using AI apps",
    ],
    examples: [
      {
        type: "example",
        title: "A new medicine at the pharmacy",
        context: "At the pharmacy",
        setup: "Walter's doctor prescribed a new medicine, and he wants to be sure it is safe alongside his other pills.",
        steps: [
          "He asks AI: \"What questions should I ask my pharmacist about taking a new medicine with my existing ones?\"",
          "The AI suggests: possible interactions, best time of day, foods to avoid and what side effects to report.",
          "He brings the list and his full medicine list to the pharmacist.",
          "The pharmacist checks his records for interactions, which the chatbot cannot do.",
        ],
        takeaway: "AI writes the questions. The pharmacist checks the actual interactions.",
      },
      {
        type: "example",
        title: "Summarizing your own notes",
        context: "Managing a long-term condition",
        setup: "Chidi has diabetes and tracks his blood sugar. He has 3 weeks of numbers and a visit coming.",
        steps: [
          "He removes his name and ID, then pastes the numbers and asks AI for a simple summary: highs, lows and any pattern by time of day.",
          "The AI notes that readings are higher after dinner on most days.",
          "He writes this down as an observation, not a conclusion, and adds questions for the diabetes nurse.",
          "The nurse reviews the numbers, and decides whether any change to his plan is needed.",
        ],
        takeaway: "AI can spot patterns in your notes. The care team decides what they mean.",
      },
      {
        type: "example",
        title: "A dose change from a chatbot",
        context: "When it goes wrong",
        setup: "Rosa read in a chat that she could halve her blood pressure pill if she felt fine, and was about to try it.",
        steps: [
          "She stops and thinks: the chatbot has not seen her blood pressure, her history or her doctor's reasoning.",
          "Changing or stopping medicine without advice can be dangerous, because some conditions have no symptoms.",
          "She calls her pharmacist and asks if the dose change is sensible. The pharmacist says to keep her dose and talk to her doctor.",
          "She asks her doctor at the next visit if her dose is still right, using her readings.",
        ],
        takeaway: "Never change a dose because of a chat. Ask the pharmacist or doctor.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the safest use of an AI app with your health information?",
        options: [
          "Upload your full records with your name and ID to any free app",
          "Remove identifying details, check the app's privacy settings and share only what you need",
          "Share everything so the AI can diagnose you",
        ],
        answer: 1,
        explain: "Health information is private. Share the minimum, leave out identifiers and read the privacy settings.",
      },
    ],
    recap: [
      "AI can explain, organize and help you prepare.",
      "Diagnosis, treatment and doses come from qualified professionals.",
      "Pharmacists can check medicines and supplements quickly.",
      "Protect your privacy: leave out names and ID numbers.",
    ],
    vocab: [
      { term: "Pharmacist", def: "A trained professional who checks medicines, doses and interactions." },
      { term: "Interaction", def: "When two medicines or supplements affect each other." },
    ],
    tryIt: "Make a list of the medicines or supplements you or a family member take, to show a pharmacist or doctor.",
  },
};

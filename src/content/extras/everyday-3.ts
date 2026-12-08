import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_3: Record<string, LessonExtra> = {
  "photos-cards-and-family-memories/fix-and-clean-up-old-photos": {
    hook: "An AI tool can make a faded face sharp in seconds. Is it still the face of the person you remember?",
    goals: [
      "Scan or photograph an old print well and keep the original untouched",
      "Tell a gentle tidy-up apart from an edit where the AI guesses",
      "Check a restored photo against the original before you share it",
    ],
    examples: [
      {
        type: "example",
        title: "A shoebox of prints before a birthday",
        context: "At home, getting ready for a party",
        setup: "Farida wants twenty old photos of her father for his 70th birthday, but most are curled, faded and stuck in a shoebox.",
        steps: [
          "She lays each print flat on a table by a window, with no lamp on, so there is no glare.",
          "She photographs each one straight from above with her phone and puts them all in an album called 'Dad originals'.",
          "She makes a copy of each and uses the phone's editor to crop, straighten and brighten only the copies.",
          "She leaves the originals album alone, so she can always go back.",
        ],
        takeaway: "A good, flat capture and a saved original make every later fix safe to try.",
      },
      {
        type: "example",
        title: "A restore button that went too far",
        context: "When it goes wrong",
        setup: "Joseph runs his grandmother's blurry 1950s portrait through an AI restore tool. The new version is sharp and clear.",
        steps: [
          "He shows his mother both versions side by side on his phone.",
          "She points out that the eyes are a different shape and there is now a necklace that was never there.",
          "Joseph tries the tool's gentlest setting, which only lifts the fading and leaves the face soft.",
          "He keeps the soft version for the family album and deletes the over-sharpened one.",
        ],
        takeaway: "When a tool invents a face, the people who knew the person are the best check.",
      },
      {
        type: "example",
        title: "A photo for a shop wall",
        context: "For a small family business",
        setup: "Ngozi runs a tailoring shop her mother started, and wants a large print of an old photo of the first shop front.",
        steps: [
          "She asks an AI assistant which simple fixes help a print look good when it is enlarged.",
          "It suggests straightening, gentle sharpening and fixing the colour cast, and warns that heavy upscaling can invent texture.",
          "She checks the enlarged copy at full size, looking closely at the painted sign, which is the detail that matters most.",
          "The lettering has turned into nonsense, so she uses a smaller print size that keeps the real sign readable.",
        ],
        takeaway: "Look hardest at the detail that matters, such as writing or faces, because that is where invented detail shows.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You scanned your parents' wedding photo and fixed a copy with AI. Which file should you keep for the family?",
        options: [
          "Only the fixed copy, because it looks the best and saves space",
          "Both, with the original named clearly so nobody mixes them up",
          "Only the original, since any AI fix spoils an old photograph",
        ],
        answer: 1,
        explain: "Keeping both lets you share the tidy version while the real record stays safe.",
      },
      {
        type: "makeover",
        task: "Rewrite this ask so an AI assistant tells you how to capture an old print well before any fixing.",
        weak: "How do I scan photos?",
        weakReply: "You can scan photos using a scanner or a scanning app. Just place the photo and press scan!",
        check: "The rewrite says what kind of photos they are (such as old prints, curled or faded), what tool they have (a phone or a scanner), and asks for steps to avoid glare and keep a good original.",
        hint: "Say what the photos are like and what you have to scan them with.",
      },
    ],
    recap: [
      "Capture the print flat, in soft light, with no glare, and save it as the original.",
      "Crop, straighten and brighten adjust what is already there.",
      "Restore, sharpen and colourise tools can invent faces and details.",
      "Compare with the original and ask someone who remembers.",
    ],
    vocab: [
      { term: "Original", def: "The first scan or photo of a print, kept untouched so you can always go back to it." },
      { term: "Restore tool", def: "An AI feature that fills in damaged or blurry parts of a photo by guessing what was there." },
      { term: "Colour cast", def: "An overall tint, often yellow or red, that old prints pick up as they age." },
    ],
    tryIt: "Photograph one old print flat by a window, save it as the original, and fix only a copy.",
  },

  "photos-cards-and-family-memories/invitations-and-greeting-cards": {
    hook: "Half the replies to an invitation are usually questions. What if the card answered them first?",
    goals: [
      "Draft invitation words that cover what, when, where and how to reply",
      "Write a greeting card message from one real memory",
      "Keep private details off anything posted in public",
    ],
    examples: [
      {
        type: "example",
        title: "A school reunion invitation",
        context: "Organising for a group",
        setup: "Tunde is gathering his old classmates for a 25-year reunion and wants one invitation he can share in the class chat.",
        steps: [
          "He asks the AI: 'Draft a friendly reunion invitation. Saturday 12 July, 6pm, at a restaurant I'll name. Reply to me by 30 June. Partners welcome.'",
          "The draft is warm but says 'Friday 12 July', so he checks the calendar and corrects the day.",
          "He keeps the restaurant name and leaves out his phone number, asking people to reply in the chat instead.",
          "He reads it once more as a guest would: does it say everything they need without asking?",
        ],
        takeaway: "The AI drafts fast, and you check every fact against your own plan.",
      },
      {
        type: "example",
        title: "An Eid card for an aunt abroad",
        context: "A festival greeting",
        setup: "Salma wants to send an Eid card to her aunt, who moved overseas last year, and wants it to feel personal.",
        steps: [
          "She tells the AI who it is for and one memory: her aunt's sweet vermicelli at every Eid breakfast.",
          "She asks for three short versions: one warm, one playful, one very simple.",
          "She picks the warm one, swaps a phrase for one her aunt always says, and cuts a line that sounded like a shop card.",
          "She makes a picture of crescent moons and lanterns in soft green for the front, with no text in the image.",
        ],
        takeaway: "One real memory makes a card sound like you. Ask for options, then make it yours.",
      },
      {
        type: "example",
        title: "A bake sale flyer that overshared",
        context: "When it goes wrong",
        setup: "Rosalind made a bake sale invitation for her street and asked the AI to include 'all the details'.",
        steps: [
          "The draft printed her full home address and mobile number in large letters.",
          "She was about to post it in a public neighbourhood group online.",
          "She changed it to 'corner of the park, by the gate' and 'message me here for questions'.",
          "Neighbours she knew got her address by private message.",
        ],
        takeaway: "Before posting publicly, take your home address and phone number off the picture and share them privately.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Fine on a public invitation, or send privately?",
        bins: ["Fine in public", "Send privately"],
        items: [
          { text: "The date and start time", bin: 0 },
          { text: "Your home address", bin: 1 },
          { text: "Your mobile number", bin: 1 },
          { text: "The name of a public park or hall", bin: 0 },
          { text: "The code to open your building door", bin: 1 },
          { text: "Please reply in this group by 5 March", bin: 0 },
        ],
        explain: "Anyone can see a public post. Share where you live and how to get in only with the people you invited.",
      },
      {
        type: "quiz",
        question: "Which detail makes an AI-drafted birthday card sound most like you?",
        options: [
          "Asking for a longer message with more warm words in it",
          "Asking for rhymes so it sounds like a proper greeting card",
          "Telling it one real memory and a phrase you always say",
        ],
        answer: 2,
        explain: "A real memory and your own phrase are things only you could add, so the card sounds like you.",
      },
    ],
    recap: [
      "An invitation answers what, when, where and how to reply.",
      "A greeting card needs who it is for and one real memory.",
      "Check the weekday, time and place against your own plan.",
      "Keep your address and number off anything posted publicly.",
    ],
    vocab: [
      { term: "RSVP", def: "A request to reply and say whether you are coming, usually by a date." },
      { term: "Draft", def: "A first version you read, check and change before sending." },
      { term: "Public post", def: "Anything shared where people outside your invited group can see it." },
    ],
    tryIt: "Draft the words for your next family invitation and check every fact against your calendar.",
  },

  "photos-cards-and-family-memories/a-family-slideshow-with-music": {
    hook: "Eighty photos and one long song can feel endless. What turns a pile of pictures into a story people watch to the end?",
    goals: [
      "Ask an AI for a running order with sections and timings",
      "Choose a length and photo count that fit the event",
      "Pick music you are allowed to use where you share it",
    ],
    examples: [
      {
        type: "example",
        title: "An anniversary dinner slideshow",
        context: "A family celebration",
        setup: "Lucia has a week to make a slideshow for her parents' 40th anniversary dinner and about 120 photos.",
        steps: [
          "She asks the AI for a 6-minute plan in five sections, from the wedding to the grandchildren, with photo counts.",
          "The plan allows about 60 photos, so she picks the best ones for each section and leaves the rest out.",
          "She uses two songs her parents danced to, since it will only play on the restaurant's screen for family.",
          "She ends on a photo of everyone at last year's lunch, so the last image is the people in the room.",
        ],
        takeaway: "A running order and a photo limit do most of the work of choosing.",
      },
      {
        type: "example",
        title: "A memorial slideshow",
        context: "A gentle occasion",
        setup: "After his uncle's funeral, Babajide is asked to make a short slideshow for the memorial gathering.",
        steps: [
          "He asks the AI for a calm, 4-minute order that moves through his uncle's life, with no jokes or effects.",
          "He asks his aunt which photos she wants included and which she would rather leave out.",
          "He removes the AI's suggested 'fun transitions' and uses a simple fade between every photo.",
          "He shows his aunt the finished version privately before the day.",
        ],
        takeaway: "For a sad occasion, ask the closest family first and keep the plan quiet and simple.",
      },
      {
        type: "example",
        title: "A reunion video for cousins abroad",
        context: "Sharing online",
        setup: "Mei-Ling wants to post the reunion slideshow publicly on a video site so relatives in three countries can watch it.",
        steps: [
          "Her first version used a famous pop song, and she learns the site may mute or block it.",
          "She picks a track from her slideshow app's built-in music library instead, and reads the note on how it can be used.",
          "She leaves out photos of the young children and shares those only in the private family group.",
          "She posts the video and sends the link to the family chat.",
        ],
        takeaway: "Where you share decides which music and which photos are safe to use.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Ask the AI for a running order for a slideshow you could make for a real family event.",
        check: "The learner names the event and at least two of: the length, roughly how many photos, what the photos cover, or the music, and asks for sections in order.",
        placeholder: "Plan a 4-minute slideshow for my son's graduation party. About 40 photos from baby to now. Give me sections, photo counts and where the music should change.",
        hint: "Say the event, how long, how many photos and what they show.",
      },
    ],
    recap: [
      "Give the AI the event, the length, the number of photos and the chapters.",
      "Ask for sections in order with photo counts and music changes.",
      "End on the people in the room.",
      "Posting publicly? Use music the app or site says you can use.",
    ],
    vocab: [
      { term: "Running order", def: "The list of sections in the order they play, with rough timings." },
      { term: "Music library", def: "Tracks built into a video or slideshow app that come with permission to use them in your videos." },
      { term: "Transition", def: "The way one photo changes to the next, such as a fade or a slide." },
    ],
    tryIt: "Ask the AI for a 3-minute running order for any family event coming up this year.",
  },

  "photos-cards-and-family-memories/write-the-story-behind-the-picture": {
    hook: "Your grandmother can tell you why everyone in that photo is laughing. Can an AI? Only if it makes something up.",
    goals: [
      "Use AI to prepare kind, open questions for an elder",
      "Turn interview notes into a caption that adds nothing new",
      "Mark what you are unsure of instead of guessing",
    ],
    examples: [
      {
        type: "example",
        title: "An afternoon with Dadi",
        context: "Interviewing a grandparent",
        setup: "Harjit is visiting her grandmother with four old photos and wants to write down their stories before they are lost.",
        steps: [
          "She asks the AI for eight gentle, open questions about a photo of a wedding in the 1960s.",
          "At the visit she asks only a few, lets Dadi talk, and writes notes in her own words.",
          "Back home, she pastes the notes and asks for a two-sentence caption using only those facts.",
          "She reads it aloud to Dadi on the phone, who corrects one cousin's name.",
        ],
        takeaway: "The AI prepares and tidies. The facts and the final check come from the person who was there.",
      },
      {
        type: "example",
        title: "A caption with a made-up year",
        context: "When it goes wrong",
        setup: "Owen asks the AI to 'write a caption' for a photo of his grandfather beside a fishing boat, without giving any notes.",
        steps: [
          "The AI writes: 'Grandpa on his first boat, the summer of 1958, proud owner at last.'",
          "Owen checks with his father: it was a friend's boat, and nobody knows the year.",
          "He rewrites it: 'Grandpa on his friend's boat, probably the late 1950s.'",
          "He adds a note that the year is a guess, so later readers know.",
        ],
        takeaway: "An AI with no facts will fill the gaps. Give it your notes, or write the caption yourself.",
      },
      {
        type: "example",
        title: "Stories for a shop's anniversary",
        context: "For a family business",
        setup: "Amadou's family bakery is turning 30, and he wants a small wall of old photos with short stories for customers.",
        steps: [
          "He asks the AI for questions to ask his father about the first oven, the first staff and the hardest year.",
          "He records his father's answers on his phone, with permission, and types up the key facts.",
          "The AI turns each story into a 30-word card, and Amadou removes any line his father did not say.",
          "His father reads every card before it goes on the wall.",
        ],
        takeaway: "When the story will be public, the person whose story it is gets the final say.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You have notes from your uncle about a photo. What is the best way to ask the AI for a caption?",
        options: [
          "Paste the notes and ask for a short caption that uses only those facts",
          "Describe the photo and let it fill in the feelings to make it more moving",
          "Ask it to guess the year and place first, then add your uncle's notes",
        ],
        answer: 0,
        explain: "Giving the notes and limiting it to those facts keeps the caption true.",
      },
      {
        type: "sort",
        title: "Keep it in the caption, or check it first?",
        bins: ["From the interview", "AI added it"],
        items: [
          { text: "'Taken at Auntie Grace's house', which your mother told you", bin: 0 },
          { text: "'A sunny afternoon full of laughter', which nobody mentioned", bin: 1 },
          { text: "'About 1975', which your father guessed", bin: 0 },
          { text: "'Just after they moved to the city', which nobody said", bin: 1 },
        ],
        explain: "Anything nobody told you came from the AI. Take it out or ask someone who knows.",
      },
    ],
    recap: [
      "AI can write good questions and tidy notes, but it cannot know the story.",
      "A caption covers who, where, roughly when, and one real detail.",
      "Write 'about' or 'we think' when you are not sure.",
      "Read the caption back to the person whose story it is.",
    ],
    vocab: [
      { term: "Open question", def: "A question that cannot be answered with yes or no, such as 'What do you remember about that day?'" },
      { term: "Caption", def: "A short line under a photo saying who, where, when and what happened." },
      { term: "Oral history", def: "Memories collected by asking people who lived through them." },
    ],
    tryIt: "Pick one old photo and ask an older relative three open questions about it this week.",
  },

  "photos-cards-and-family-memories/edited-or-real-being-honest": {
    hook: "Grandpa added to this year's family photo looks lovely. In twenty years, will anyone know he was not there?",
    goals: [
      "Tell a small tidy-up from a change to what happened",
      "Write a short, kind note when a picture was changed",
      "Ask before sharing an edited picture of someone else",
    ],
    examples: [
      {
        type: "example",
        title: "Adding a late father to the family photo",
        context: "A tender edit",
        setup: "Leila's father died last spring. For Eid, her sister used an AI editor to place him in this year's family photo.",
        steps: [
          "The family loves it, and Leila wants to share it in the family group.",
          "She asks the AI for a caption that is warm and also says clearly that he was added.",
          "She posts: 'Eid this year, with Baba added in from an older photo. We missed him at the table.'",
          "She saves the untouched group photo too, in a folder called 'Eid originals'.",
        ],
        takeaway: "An edit can be loving and honest at once. One clear line does it.",
      },
      {
        type: "example",
        title: "A smoothed-out face",
        context: "Asking first",
        setup: "Dimitri used an AI filter on a reunion photo that smoothed everyone's skin and whitened their teeth.",
        steps: [
          "His aunt saw the edited version and asked him not to post it, because it did not look like her.",
          "He apologised and posted the original with only a crop and brightness fix.",
          "Next time, he shows people the edited version before sharing it.",
        ],
        takeaway: "Changing how someone looks is their call. Ask before you share.",
      },
      {
        type: "example",
        title: "Before and after for a small business",
        context: "Posting for customers",
        setup: "Grace sells refinished furniture from home and wants to post before and after photos of a chest of drawers.",
        steps: [
          "Her after photo looks dull, and she is tempted to let AI make the wood grain richer.",
          "She realises customers will expect the piece to look like the photo when it arrives.",
          "She uses only brightness and crop on both photos, and takes a better after photo by a window.",
          "She writes 'Real photos, only brightness adjusted' in the post.",
        ],
        takeaway: "When someone will rely on a picture, it should show the real thing.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which of these edits is most important to mention when you share the picture?",
        options: [
          "You cropped a photo to remove the edge of an album page",
          "You brightened a dark photo taken at an evening party",
          "You added a cousin who could not come to the wedding",
        ],
        answer: 2,
        explain: "Adding someone changes what the picture says happened. Crops and brightness do not.",
      },
    ],
    recap: [
      "Crops and brightness keep the moment; adding, removing or rebuilding changes it.",
      "When a picture shows something that did not happen, say so in one line.",
      "Ask before sharing an edited picture of someone, especially a child.",
      "Keep the originals with clear names.",
    ],
    vocab: [
      { term: "Edited", def: "Changed after it was taken, from a small crop to a big change like adding a person." },
      { term: "Disclosure", def: "A short note telling people what was changed in a picture." },
      { term: "Consent", def: "Someone saying yes before you share or change a picture of them." },
    ],
    tryIt: "Look at the last photo you edited and decide whether it needs a note before you share it.",
  },
};

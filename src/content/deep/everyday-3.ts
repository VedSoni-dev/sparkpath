import type { DeepCard } from "@/lib/types";

export const DEEP_EVERYDAY_3: Record<string, DeepCard[]> = {
  "photos-cards-and-family-memories/fix-and-clean-up-old-photos": [
    {
      type: "card",
      title: "Getting a good copy of an old print",
      body: [
        "Most of the quality of a fixed photo comes from the first capture. Take the print out of a plastic album sleeve if it lifts out easily, lay it flat, and use soft daylight from a window rather than an overhead lamp, which reflects off glossy paper. Hold the phone directly above the print so the edges are straight, not at an angle.",
        "If the print is stuck to an album page, leave it there; pulling can tear it. Photograph it in place and crop later. A flatbed scanner gives the sharpest result if you have access to one, and many phone scanning apps also remove glare by combining several shots.",
        "Name the files so the family can find them: who, where and a rough year, such as 'Dad and Uncle Ravi, Nairobi, about 1972'. Keep these originals in their own folder or album and never edit them directly.",
      ],
    },
    {
      type: "card",
      title: "How to check a restored photo",
      body: [
        "Put the original and the fixed copy side by side and zoom in. Look at the places where AI tools most often guess: eyes, teeth, ears, hands, jewellery, and any writing such as a shop sign or a date on a cake. Writing that has turned into shapes that look like letters but say nothing is a clear sign the tool invented it.",
        "Then show it to someone who knew the people. They will notice a nose or a smile that is not quite right long before you do. If they hesitate, choose the gentler version, even if it is softer.",
        "Colourising deserves its own caution. The tool does not know the colour of your grandmother's sari or the paint on the house; it picks likely colours. If you share a colourised version, say so in the caption.",
      ],
      example: [
        { label: "Keep", text: "The fading is gone and the faces look like the people your mother remembers." },
        { label: "Go gentler", text: "The faces are sharper than the original could ever show, and one cousin now has different eyebrows." },
      ],
      mood: "think",
    },
  ],

  "photos-cards-and-family-memories/invitations-and-greeting-cards": [
    {
      type: "card",
      title: "What every invitation needs",
      body: [
        "Before asking the AI for anything, write the facts in one line: what the event is, the date and weekday, the start time and, if it matters, the end time, the place, how to reply and by when. Add anything guests must know, such as food being served, children welcome, or no gifts.",
        "Give the AI those facts and ask for a short, warm draft in your tone. Ask for two or three versions if you are unsure of the tone. Then check the draft against your line of facts, word by word. Weekdays and dates are the most common slip, followed by details the AI adds on its own, like a dress code or 'drinks provided'.",
        "If the invitation goes to people in another language, write it in your main language first, check it, and then translate it. Ask someone who reads that language to look at it before it goes out.",
      ],
    },
    {
      type: "card",
      title: "Cards that sound like you, and pictures without spelling mistakes",
      body: [
        "A greeting card written from nothing comes out sounding like a shop card. Give the AI who it is for, your relationship, one specific memory and how you usually talk. Ask for something short; most cards say more with three sentences than with ten. Then change at least one phrase into words you would really say.",
        "Picture makers often spell words wrongly or produce shapes that look like letters. So ask for the picture with no words in it, and add the names, dates and greetings yourself in your phone's editor or a card app, where you can check the spelling.",
        "For festivals, say which festival and what it looks like in your family. 'Diwali card with diyas and marigolds' or 'Eid card with lanterns and a crescent moon' gives a better result than 'holiday card', and avoids mixing up traditions.",
      ],
      mood: "wave",
    },
  ],

  "photos-cards-and-family-memories/a-family-slideshow-with-music": [
    {
      type: "card",
      title: "Planning the shape before choosing photos",
      body: [
        "Decide the length first. For a party or dinner, a slideshow that runs a few minutes holds the room; much longer and people drift back to talking. At a few seconds per photo, the length tells you roughly how many photos you need, which makes choosing easier.",
        "Then ask the AI for sections. Time works well for a birthday or anniversary: early years, growing up, today. Places or themes can work for a reunion: the old house, weddings, holidays, the cousins. Ask it to put photo counts and rough timings beside each section, and where the music should change.",
        "End on the people who are there. A recent group photo or a picture of the guest of honour today brings the story back into the room, and gives everyone a natural moment to clap.",
      ],
    },
    {
      type: "card",
      title: "Music, privacy and where it will play",
      body: [
        "Where the slideshow will be seen changes what is sensible. Played on a television at home or at a family event, it reaches only the people in the room. Posted publicly online, anyone can watch it, copy it, and the video site will check the music against songs it knows.",
        "For public posts, use the music library inside your slideshow or video app, or tracks marked free to use, and read the short note on how they may be used. A famous song can get the video muted, blocked or taken down, even for a family video.",
        "Think about who appears, too. Photos of young children, a house number or a school uniform badge are better kept to a private family group or a shared album with only invited relatives.",
      ],
      mood: "think",
    },
  ],

  "photos-cards-and-family-memories/write-the-story-behind-the-picture": [
    {
      type: "card",
      title: "Interviewing an elder kindly",
      body: [
        "Bring one or two photos, not a whole album. Ask the AI for open questions that start with 'what', 'who' or 'tell me about', and pick a few. Questions like 'Who took this photo?', 'What happened just before this?' and 'What were you wearing that day?' often bring out more than 'What year was this?'",
        "Let silences sit and follow what they want to talk about. Write down names exactly as they say them, and ask how to spell them. If you want to record, ask first, and tell them who will hear it.",
        "Some memories are painful. If a question brings up loss or something they would rather not share, let it go. The story is theirs, and they decide what goes into the family book.",
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "Turning notes into a caption without adding anything",
      body: [
        "Paste your notes into the AI and give it three rules: use only these facts, keep it under 40 words, and mark anything uncertain with 'about' or 'we think'. Then read the result against your notes line by line.",
        "AI tends to add three kinds of things: feelings ('proudly', 'full of hope'), scene-setting ('on a sunny afternoon') and tidy dates. Each one sounds natural, which is why it slips past. Remove any you cannot trace to what someone told you.",
        "When you can, read the caption back to the person who told the story. They will often add the best detail at that moment, and you will have their blessing to share it.",
      ],
      example: [
        { label: "Notes", text: "Mum, about 8, at Gran's house in Kingston. The dog was called Biscuit. Gran made her wear the itchy Sunday dress." },
        { label: "Caption", text: "Mum, about 8, at Gran's house in Kingston, with Biscuit the dog. Gran made her wear the itchy Sunday dress." },
      ],
      mood: "think",
    },
  ],

  "photos-cards-and-family-memories/edited-or-real-being-honest": [
    {
      type: "card",
      title: "A simple rule for when to say it was edited",
      body: [
        "Ask one question: would someone looking at this believe something happened that did not? Cropping, straightening, brightening and removing dust do not change the answer. Adding or removing a person, changing the place, rebuilding a face or putting everyone on a beach they never visited do.",
        "When the answer is yes, add a short, plain note to the caption: what was changed and how. 'Background added with AI' or 'Grandma's face restored from a torn print' is enough. It does not spoil the picture, and it stops a future cousin treating it as a record of a real day.",
        "Some apps and social sites now add their own labels to images made or changed with AI. Your own caption is still the clearest note, because you know exactly what you changed.",
      ],
    },
    {
      type: "card",
      title: "Other people's faces, and keeping the record straight",
      body: [
        "Editing how someone looks, making them thinner, younger, smiling or smoother, is a choice about their face. Ask them before you share it. For photos of children, think about who will see them and keep them in private family spaces.",
        "Keep a folder of originals and a folder of edited versions, with names that say which is which. Years from now, the person sorting the family photos will be grateful to know what is real.",
        "If you get a picture that seems too good or too strange, such as a relative in a place they never went or a message image asking for money, be careful. Edited pictures are also used in scams, so call the person on a number you already have before you believe it.",
      ],
      mood: "think",
    },
  ],
};

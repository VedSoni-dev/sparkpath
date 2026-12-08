import type { DeepCard } from "@/lib/types";

export const DEEP_EVERYDAY_6: Record<string, DeepCard[]> = {
  "messages-that-land/notes-to-school-and-work": [
    {
      type: "card",
      title: "The four parts of a note people answer",
      body: [
        "Most notes to a teacher, a manager or an office need only four parts: what happened, what you need, by when, and thanks. If any part is missing, the reader has to write back and ask, and the note takes two rounds instead of one. If extra parts are added, the ask gets buried.",
        "Before you open the AI, write those four parts as rough notes, even with spelling mistakes. 'Sick Tues Wed. Homework? Spelling test later? Thx.' is enough. The AI's job is to turn that into polite sentences, not to decide what you want. When you hand it a clear ask, the draft comes back short.",
        "Add a length and a tone to the prompt: 'under 80 words, friendly, no fancy words.' Without them, many assistants default to a formal letter with greetings and closings that nobody at a school office has time to read.",
      ],
    },
    {
      type: "card",
      title: "How to check the draft before you send",
      body: [
        "Read the draft once for facts. Is the day right? Is the ask the one you meant? Did it add a reason, a feeling or a worry you never mentioned? AI often adds a sentence to sound caring, such as a line about your child's progress, and that line can start a conversation you didn't want.",
        "Read it a second time for privacy. You may have used placeholders in the chat, but check the final version too: it should share only what the reader needs. A manager needs to know you have an appointment, not what it is for. A teacher needs to know your child was ill, not the diagnosis.",
        "Last, read it aloud. If a sentence sounds like a letter from a bank, swap it for what you would say at the classroom door. Then put in the real names yourself and send.",
      ],
      example: [
        { label: "Before", text: "Please do not hesitate to contact me should you require any further information regarding this matter." },
        { label: "After", text: "Call or text if you need anything else." },
      ],
    },
  ],

  "messages-that-land/hard-conversations": [
    {
      type: "card",
      title: "A one-page plan for a hard talk",
      body: [
        "A useful plan fits on a card. At the top, what you want, in one line: 'Quiet after 10 on weeknights, and still on good terms.' Under it, your bottom line: what you will do if the talk doesn't work, such as writing to the building manager. Knowing your fallback makes it easier to stay calm.",
        "Next, your opening line. Keep it short and about the problem, not the person: 'I wanted to talk about the noise at night' lands better than 'You're always so loud.' Then two or three points you want to make, each a few words long, so you can glance at them without reading.",
        "Last, two or three likely reactions and a calm reply to each. This is where AI helps most. Ask it how someone in that position might react, including the reactions you're dreading, and write your answers in your own words.",
      ],
    },
    {
      type: "card",
      title: "Getting a useful rehearsal from AI",
      body: [
        "Many assistants are agreeable by default, so a role-play can be too easy: the 'neighbour' apologises at once. Ask it to be realistic. Say 'push back like a tired, defensive parent would' or 'don't agree with me until I've explained it twice.' A harder rehearsal makes the real talk feel easier.",
        "Practise out loud if you can, even quietly. Type what you would say, read the reply, and try again. After a few rounds, ask the AI what part of your answers sounded calm and what sounded like blame. Then put the phone down and say your opening line from memory.",
        "Some talks need more than practice. If the other person has threatened you, or the talk is about money owed, eviction or a legal dispute, a role-play is not enough. Get advice from an official source, a tenant or community advice service, or a lawyer before you speak.",
      ],
    },
    {
      type: "card",
      title: "Why AI shouldn't speak for you here",
      body: [
        "A written script from an AI tends to sound like a formal letter. Read aloud, it makes you sound distant, and the other person may feel managed. Hard talks also go off script quickly: the moment they say something unexpected, a script is no help, but a clear goal still is.",
        "There is also trust. If a relative later learns that an AI wrote the message you sent after a fight, it can feel like you didn't care enough to find your own words. Use AI to think, plan and practise. Then the words people hear are yours.",
      ],
    },
  ],

  "messages-that-land/thank-yous-toasts-and-speeches": [
    {
      type: "card",
      title: "Collect the details before you ask",
      body: [
        "An AI can only be as specific as what you give it. Before you ask for a toast or a speech, spend ten minutes writing down small, real things: something the person always says, a moment you saw them at their best, a habit people tease them about kindly. Ask one or two others for a detail each.",
        "Then choose one story, not five. A short speech has room for one story told well, a thank-you, and an ending. Tell the AI the story in your own messy words, say how long you have, and add 'use only these details, invent nothing.'",
        "Give it the room too: a wedding with young children present, an office party, a memorial where grief is fresh. The same story can be told with more humour or more care depending on who will hear it.",
      ],
      example: [
        { label: "Thin input", text: "Write a retirement speech for my coworker Joan. She worked here 22 years." },
        { label: "Rich input", text: "Joan ran our front office. She kept spare umbrellas in her desk for anyone caught in the rain. 2 minutes, warm, light humour, thank her family. Use only these details." },
      ],
    },
    {
      type: "card",
      title: "Checking a speech before you give it",
      body: [
        "Check facts first. Read every line and ask: did this happen? AI fills gaps with plausible details: a hobby, a place, a phrase the person 'always said.' In a memorial speech an invented detail can hurt a grieving family, so have someone who knew the person well read it before the day.",
        "Then check for anything that could embarrass someone. Old relationships, money, health, weight and private jokes usually come out. A good test is to imagine the person's grandmother in the front row.",
        "Finally, time it. Read it aloud at a slow pace with a timer. Most people speak faster when nervous, so if it runs just under your limit at a calm pace, it is about right. Print it in a large font or write short cue words on a card rather than reading from a phone.",
      ],
    },
  ],

  "messages-that-land/still-sounding-like-you": [
    {
      type: "card",
      title: "What to put in your voice samples",
      body: [
        "Good samples are short messages you sent to real people, not your most polished writing. Pick two or three that sound like you on a normal day: a text to a friend, a reply to a customer, a note to a group chat. They show the AI your sentence length, greetings, sign-offs and how much punctuation you use.",
        "Add a few plain notes about your habits: 'I write short sentences. I sign off with my first initial. I don't use exclamation marks with customers.' Then add a 'never use' list: words you'd never say, like thrilled, kindly, commence or reach out.",
        "Keep the samples and the lists in a note on your phone so you can paste them in seconds. Remove anything private, like addresses or customers' names, before you save them.",
      ],
    },
    {
      type: "card",
      title: "Editing an AI draft into your own",
      body: [
        "Read the draft out loud. Anything that feels awkward in your mouth is probably not your voice. Common signs of a template are long openings ('I hope this message finds you well'), extra politeness ('please do not hesitate'), and too much excitement ('thrilled to announce').",
        "Cut first, then swap. Delete the opening line and see if the message still works; it often does. Swap long phrases for the short ones you'd say: 'at your earliest convenience' becomes 'when you can.' Check the ending matches how you usually sign off.",
        "Check the feeling too. If you asked for 'upbeat' but you're sad or tired, the draft will sound false to people who know you. Tell the AI how you feel and let the tone follow. People who know you will notice when a message doesn't sound like you.",
      ],
      example: [
        { label: "Template", text: "I am delighted to inform you that your order is ready for collection." },
        { label: "Her voice", text: "Your order's ready! Pick up any time after 3." },
      ],
    },
  ],

  "messages-that-land/writing-to-family-in-another-language": [
    {
      type: "card",
      title: "Preparing your message for translation",
      body: [
        "Translation tools do best with short, complete sentences that mean exactly what they say. Before you translate, rewrite your message without idioms, slang or jokes that depend on wordplay. 'We're over the moon' becomes 'We are very happy.' It may feel flat in English, but it arrives clearly.",
        "Then give the AI context. Say which language, and which variety if it matters (for example, the Spanish of a particular country, or a regional dialect your family uses). Say who the reader is, how you're related and whether they're older than you.",
        "Ask about respect forms directly: 'Should this use the formal you for my grandmother?' Many languages show respect through word choice, titles or verb forms, and getting it wrong can sound cold or rude to elders.",
      ],
    },
    {
      type: "card",
      title: "Checking a translation you can't read",
      body: [
        "Ask for a back-translation: the AI translates its own result back into English. If the meaning changed, you'll see it. This catches lost negatives, wrong dates and mistranslated idioms. It doesn't catch everything, especially tone, so it is a first check, not a final one.",
        "For important messages, ask a bilingual person: a relative, a friend, a community group. Grief, health news, money, legal matters and formal invitations to elders all need the right words and the right level of respect. A quick read from someone who speaks the language is worth the wait.",
        "Keep the stakes in mind. 'We landed safely' is fine with AI help alone. For official documents, medical information or anything legal, use a professional translator or the official service, not a chatbot.",
      ],
      example: [
        { label: "Fine with AI help", text: "Happy birthday wishes, travel updates, a photo caption." },
        { label: "Ask a person", text: "Condolences, health news, money, wedding invitations to elders, anything official." },
      ],
    },
  ],
};

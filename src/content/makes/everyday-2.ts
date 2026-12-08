import type { Piece } from "@/lib/types";

const C = "make-content-that-sounds-like-you";

export const MAKES_EVERYDAY_2: Record<string, Piece> = {
  [`${C}/find-what-you-want-to-post-about`]: {
    title: "Your page in three themes",
    goal: "Write down the two or three themes you'll post about, who they're for, which app you'll use, and what you'll keep private.",
    why: "Clear themes make every later step easier: ideas, captions and photos all come from them. A privacy rule written now saves a hard decision later.",
    prompts: [
      "I [what you do or love, like bake at home or grow vegetables]. Ask me 5 questions, one at a time, then suggest 3 themes I could post about every week on [app].",
      "Here are my themes: [paste]. For each, give me 5 quick post ideas so I can check I won't run out.",
    ],
    checklist: [
      "Each theme comes from something I really do or know",
      "I named who I hope will see my posts and which app I'll use",
      "I wrote one privacy rule, like no children's faces or home address",
    ],
    placeholder: "My themes: 1. Cakes I'm selling this week 2. Small baking fixes 3. ...\nFor: neighbours and local families\nOn: Instagram\nPrivate: ...",
    feeds: 0,
  },

  [`${C}/a-month-of-post-ideas-in-one-sitting`]: {
    title: "A month of post ideas",
    goal: "Make a table of next month's posts: date, theme, idea and what photo or video you need, at a rhythm you can keep.",
    why: "Planning once saves deciding every morning. The 'photo needed' column shows which ideas you can really make before the day comes.",
    prompts: [
      "My themes are [themes]. I can post [how many] times a week on [app]. Plan next month as a table: date, theme, idea, photo or video I need. Nothing I'd have to buy.",
      "From this plan, swap out any idea that needs a studio, a prize or a product I haven't used: [paste plan].",
    ],
    checklist: [
      "The plan matches how often I can really post",
      "Every idea is true and something I can photograph or film",
      "I checked any festival or holiday dates myself",
    ],
    placeholder: "Mon 3 | Cakes this week | Lemon drizzle, cut slice | Photo by the window\nThu 6 | Tip | ...",
    feeds: 1,
  },

  [`${C}/captions-in-your-own-voice`]: {
    title: "Two captions in your voice",
    goal: "Write captions for two posts from your plan that sound like you, with true details and one clear next step.",
    why: "Followers know how you talk. Showing the AI your own words, then reading the draft aloud, keeps the caption yours and keeps out promises you never made.",
    prompts: [
      "Here's how I write: [paste 2 or 3 things you wrote]. Write a caption for [what the photo shows], same style, under [number] words. No exclamation marks.",
      "Check this caption for anything I didn't tell you, like prices, delivery or claims, and list it: [paste caption].",
    ],
    checklist: [
      "I read both captions aloud and changed anything I wouldn't say",
      "Every fact, price or promise came from me",
      "Each caption says what to do next, if anything",
    ],
    placeholder: "Post 1: Lemon drizzle again this week, because three of you asked...\nPost 2: ...",
    feeds: 2,
  },

  [`${C}/better-photos-and-simple-graphics`]: {
    title: "One better photo, one graphic",
    goal: "Retake one photo of your work using AI's tips, and make one simple labelled graphic, like a price list or 'orders open' banner.",
    why: "Real photos sell real work. AI can coach the light and angle and make decoration, as long as you check the details and say what AI made.",
    prompts: [
      "Here's a photo I took: [what's in it, the light, the background]. Give me 3 specific fixes I can do with my phone and its photo editor.",
      "Describe a simple background for a [price list or announcement]: [colours and style], with empty space for my own text.",
    ],
    checklist: [
      "My photo shows my real work, only lightly edited",
      "I typed my own words and prices on the graphic and checked them",
      "I checked the edges for faces, school names and addresses, and I'll say what AI made",
    ],
    placeholder: "Photo: samosas by the kitchen window, counter cleared, taken from above.\nGraphic: cream background, small leaves around the edge, 'Orders open' in...",
    feeds: 3,
  },

  [`${C}/short-videos-without-the-fear`]: {
    title: "A 30-second video script",
    goal: "Write a 30-second script with a shot list for one thing you do with your hands, in words you'd really say.",
    why: "A short script with four shots is small enough to film this week. Timing it aloud before you film saves a lot of retakes.",
    prompts: [
      "Write a 30-second script for [app] about [one thing I do]. Hands only, [number] shots. For each: what I film and what I say. Under 70 words spoken.",
      "Here's my script: [paste]. Make the first line clearer and change any words that don't sound like me: [how I talk].",
    ],
    checklist: [
      "I read it aloud with a timer and it fits about 30 seconds",
      "Every shot is something I can film at home with my phone",
      "It's my own voice, or clearly says if an AI voice is used",
    ],
    placeholder: "Shot 1 (hands holding a split tomato): 'One tomato, a year of plants.'\nShot 2: ...",
    feeds: 4,
  },

  [`${C}/grow-without-faking-it`]: {
    title: "An honest growth routine",
    goal: "Write a short weekly routine for replying, asking for reviews and sharing, plus your rule for suspicious messages.",
    why: "Steady, honest habits build a page that brings real customers. A rule for scam messages, written now, is easier to follow when one arrives.",
    prompts: [
      "Help me plan a 15-minute weekly routine to grow my [kind of page] honestly: replying to comments, asking happy customers for reviews, sharing in local groups.",
      "Write a short, polite message I can send to customers who were happy, asking them to leave a review in their own words. My style: [how I talk].",
    ],
    checklist: [
      "Nothing in my routine involves bought followers, fake reviews or auto-comments",
      "I reply to people myself, even when AI drafts the words",
      "I wrote what I'll do if a message asks me to click a link or pay to grow",
    ],
    placeholder: "Every Sunday, 15 minutes: reply to all comments, ...\nScam rule: if a message says my account will be deleted, I don't click...",
    feeds: 5,
  },
};

import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_2: Record<string, Capstone> = {
  "make-content-that-sounds-like-you": {
    name: "a 30-day calendar and five ready posts",
    kind: "project",
    hook: "Leave with next month planned: a 30-day content calendar and five finished posts, each with a real photo or script and a caption in your own voice.",
    goals: [
      "Plan a month of posts around themes from your real life or work",
      "Finish five posts that sound like you, with honest photos and graphics",
      "Keep growing with habits that are real, not bought or faked",
    ],
    brief: [
      "You'll make a calendar for the next 30 days and finish the first five posts so they're ready to publish on Instagram, Facebook, WhatsApp status or YouTube Shorts. It's for the people you hope will see your page: neighbours, customers, family, or people who love the same thing you do.",
      "AI helps you brainstorm, plan, draft and script. You choose the themes, take the photos, and rewrite every caption until it sounds like you. Any image AI made gets a label, and nothing private goes in: no children's faces or school names, no home address, no account details.",
      "Good looks like this: a plan you can keep at your real pace, five posts you'd be happy for a friend to read aloud, and no claim, price or promise you didn't make yourself.",
    ],
    bar: [
      { label: "Weak", text: "\"30 days of content! Day 1: Motivational quote! Day 2: Giveaway! Day 3: Behind the scenes!\"" },
      { label: "Strong", text: "\"Mon 3: This week's cakes, lemon drizzle with a cut slice, photo by the window, caption ready. Thu 6: Tip, why I weigh flour, 30-second hands-only video, script ready.\"" },
    ],
    stages: [
      {
        title: "Your themes and audience",
        goal: "Write your two or three themes, who your posts are for, which app you'll use, and your privacy rule.",
        why: "Everything else in the calendar grows from these. Themes from your real life mean you won't run out of things to say.",
        prompts: [
          "I [what you do or love]. Ask me 5 questions, one at a time, then suggest 3 themes I could post about every week on [app].",
          "Here are my themes: [paste]. Which one is weakest, and why?",
        ],
        checklist: [
          "Each theme is something I really do or know",
          "I named who I'm posting for and where",
          "I wrote what I'll never show, like faces of children or my address",
        ],
        placeholder: "Themes: 1. ... 2. ... 3. ...\nFor: ...\nOn: ...\nNever shown: ...",
      },
      {
        title: "The 30-day calendar",
        goal: "Build a table for the next 30 days: date, theme, idea and the photo or video each post needs, at a pace you can keep.",
        why: "Seeing the whole month at once stops the daily scramble, and the 'photo needed' column shows which ideas are doable.",
        prompts: [
          "My themes are [themes]. I can post [how many] times a week on [app]. Plan the next 30 days as a table: date, theme, idea, photo or video needed.",
          "Mark the five posts in this plan that would be easiest to finish first: [paste plan].",
        ],
        checklist: [
          "The number of posts matches what I can really manage",
          "Every idea is true and something I can make",
          "I checked any festival or holiday dates myself",
        ],
        placeholder: "Mon 3 | Cakes this week | Lemon drizzle | Photo by window\n...",
      },
      {
        title: "Five captions in your voice",
        goal: "Write captions for the five posts you marked, using your own writing as the sample and reading each one aloud.",
        why: "A caption that sounds like you is what makes people feel they know you. Checking for added claims keeps you honest with customers.",
        prompts: [
          "Here's how I write: [paste 2 or 3 things I wrote]. Write captions for these five posts in the same style, each under [number] words: [list the posts].",
          "List anything in these captions that I didn't tell you, like prices, delivery or claims: [paste captions].",
        ],
        checklist: [
          "I read every caption aloud and changed what I wouldn't say",
          "All prices, times and promises came from me",
          "Each caption has one clear next step or none at all",
        ],
      },
      {
        title: "Photos and one graphic",
        goal: "Take or choose a real photo for each photo post, and make one simple labelled graphic if a post needs it.",
        why: "Real photos show real work. A graphic can carry an announcement or a price list, as long as you check its words and say what AI made.",
        prompts: [
          "Here's a photo I plan to use: [describe it]. Give me 3 specific fixes for light, angle or background with just my phone.",
          "Describe a simple background for a [price list or announcement] in [colours], with space for my own text.",
        ],
        checklist: [
          "Each photo is my real work, only lightly edited",
          "I checked every photo's edges for faces, school names and addresses",
          "Any AI-made image is labelled in the caption",
        ],
      },
      {
        title: "One short video script",
        goal: "Write a 30-second script and shot list for at least one of the five posts, then film it or plan when you will.",
        why: "One short video, in your voice and with your hands, is enough to start. Timing it aloud first makes filming much easier.",
        prompts: [
          "Write a 30-second script for [app] about [one thing I do]. Hands only, 4 shots, what I film and what I say for each, under 70 words spoken.",
        ],
        checklist: [
          "It fits about 30 seconds when I read it aloud",
          "Every shot is something I can film at home",
          "It uses my own voice, or clearly says if an AI voice is used",
        ],
      },
      {
        title: "Your honest growth routine",
        goal: "Add a short weekly routine to the calendar for replying, asking for reviews and sharing, and your rule for scam messages.",
        why: "The calendar gets posts out; the routine turns them into conversations and customers, without anything bought or faked.",
        prompts: [
          "Help me plan a 15-minute weekly routine to grow my [kind of page] honestly: replying, asking happy customers for reviews, sharing where allowed.",
          "Write a short rule I can follow if I get a message saying my account will be deleted or offering followers for a fee.",
        ],
        checklist: [
          "No bought followers, fake reviews or automatic comments anywhere",
          "I reply to people myself, even when AI drafts the words",
          "My scam rule says don't click, don't pay, check inside the app",
        ],
      },
    ],
    rubric: [
      "The calendar fits my real week and covers the next 30 days.",
      "Five posts are finished: photo or script, plus a caption I'd say out loud.",
      "Nothing private, invented or unlabelled AI-made is in any post.",
      "I know how I'll reply to people and what I'll do with a scam message.",
    ],
    recap: [
      "Themes from your real life keep you posting for months.",
      "AI drafts and plans; you choose, take the photos and make the words yours.",
      "Honest growth means real photos, labelled AI images and no fake engagement.",
    ],
    tryIt: "Publish the first of your five posts this week, then reply to every comment it gets yourself.",
    badge: "Ready to Post",
  },
};

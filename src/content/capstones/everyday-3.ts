import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_3: Record<string, Capstone> = {
  "photos-cards-and-family-memories": {
    name: "a family memory booklet plan",
    kind: "project",
    hook: "Leave with a plan for a family memory booklet: fixed photos with true captions, one finished card, and a slideshow running order for the next gathering.",
    goals: [
      "Choose and tidy old photos without letting AI invent faces or details",
      "Write captions from what elders told you, plus one card and a slideshow plan",
      "Mark every picture that was changed, so the family record stays honest",
    ],
    brief: [
      "You'll make one document that holds everything for a family memory project: the photos you chose and how you fixed them, a caption for each, one invitation or greeting card, and a running order for a slideshow. It could become a printed booklet, a shared album or the slideshow at the next birthday or reunion.",
      "AI helps you plan, draft questions, tidy notes and lay things out. The faces, names and stories come from your family, and you check every one. Where AI changed a picture beyond a tidy-up, the booklet says so.",
      "Keep it private and kind: no home addresses, phone numbers or children's school details, and ask before you include an edited picture of someone.",
    ],
    bar: [
      { label: "Weak caption", text: "\"A happy day with the whole family together.\"" },
      { label: "Strong caption", text: "\"Nani's 60th, at the old house in Pune, about 2004. Photo restored from a creased print; faces left as they were.\"" },
    ],
    stages: [
      {
        title: "Choose and fix the photos",
        goal: "Pick 5 to 10 photos for the booklet and note how each was captured and fixed, and which ones you checked with family.",
        why: "The photos are the heart of the booklet. A clear list of fixes shows what is original and what was changed.",
        prompts: [
          "I'm making a family memory booklet for [occasion or person]. Help me choose 5 to 10 photos that tell the story from [start] to [now], one or two per chapter.",
          "Here are my photos and their damage: [list]. Which need only a gentle fix, and which need checking with family after an AI restore?",
        ],
        checklist: [
          "Each photo has an untouched original saved",
          "Any rebuilt or colourised photo was checked by someone who knew the people",
          "The photos cover the story from start to today",
        ],
        placeholder: "1. Mum and Dad's wedding, about 1985: crease removed, colours warmed. Original kept.",
      },
      {
        title: "One card for the occasion",
        goal: "Write the words for one invitation or greeting card linked to the booklet, and describe its front picture.",
        why: "A card gives the booklet an occasion: a birthday, a reunion, an anniversary or a festival. It is also the part people receive first.",
        prompts: [
          "Write a warm [invitation or card] for [occasion]. Facts: [weekday, date, time, place, how to reply]. Include this memory: [memory]. Under 60 words.",
          "Describe a front picture for this card in [colours] with [things in it] and no words in the image.",
        ],
        checklist: [
          "Every fact matches my calendar and plan",
          "No home address or phone number is on any version shared publicly",
          "It sounds like me, with at least one line in my own words",
        ],
      },
      {
        title: "The slideshow running order",
        goal: "Write a running order for a slideshow of the booklet's photos: sections, photo counts, timings and music.",
        why: "The same photos can play at the gathering. A running order makes it a story people watch to the end.",
        prompts: [
          "Turn my booklet photos into a [length]-minute slideshow for [event]. Give sections in order, photo counts, timings and where the music changes.",
          "I'll show it [at home only or online]. Suggest how to choose music I'm allowed to use there.",
        ],
        checklist: [
          "It ends on the people who will be in the room",
          "The length fits the event",
          "The music suits where it will be shown",
        ],
        placeholder: "1. Where it began (0:00-0:40, 5 photos, slow song)\n2. ...",
      },
      {
        title: "Captions from the elders",
        goal: "Write a short caption for each photo using what an older relative told you, marking anything uncertain.",
        why: "Captions are what turn photos into memories for the next generation. They only work if they are true.",
        prompts: [
          "Give me 8 gentle, open questions to ask my [relative] about these photos: [short list].",
          "Here are my interview notes: [paste]. Write one caption per photo, under 40 words, using only these facts. Mark guesses with 'about'.",
        ],
        checklist: [
          "Every fact came from someone who was there",
          "Guesses are marked with 'about' or 'we think'",
          "The person read or heard the captions, or I've planned when they will",
        ],
      },
      {
        title: "Edit notes and a final check",
        goal: "Add a short note to every picture that was changed beyond a tidy-up, and do a last check for privacy.",
        why: "A family booklet lasts for years. Honest notes and no private details make it safe to share and trust.",
        prompts: [
          "Here is my booklet plan: [paste]. List every picture where AI added, removed, rebuilt or coloured something, and draft a short note for each.",
          "Check this plan for private details I should remove before sharing it with the wider family: [paste].",
        ],
        checklist: [
          "Every changed picture has a plain note saying what changed",
          "I asked before including an edited picture of anyone",
          "There are no addresses, phone numbers or children's school details",
        ],
      },
    ],
    rubric: [
      "Every face in the booklet is one the family recognises.",
      "Each caption is short, true and traceable to someone who was there.",
      "The card and slideshow plan are ready to use for a real occasion.",
      "Edited pictures are labelled, and no private details are included.",
    ],
    recap: [
      "Keep originals and check AI restores with people who remember.",
      "Stories and facts come from your family; AI only helps ask and tidy.",
      "A short note on every changed picture keeps the record honest.",
    ],
    tryIt: "Show your booklet plan to one relative this week and ask which photo they want added.",
    badge: "Memory Keeper",
  },
};

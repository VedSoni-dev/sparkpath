import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_3: Record<string, Piece> = {
  "photos-cards-and-family-memories/fix-and-clean-up-old-photos": {
    title: "A photo fix list",
    goal: "Pick 5 to 10 old photos for the booklet and write what each needs: a gentle fix, a careful check, or no change at all.",
    why: "Deciding the fix before you open a tool keeps you from over-editing. Marking which photos need checking stops an invented face from slipping into the family record.",
    prompts: [
      "I have [number] old photos, mostly [faded, creased, torn, tilted]. Tell me which fixes are gentle and which make an AI guess, so I know what to check.",
      "Here is my list of photos and their damage: [paste]. Sort them into 'gentle fix', 'check carefully' and 'leave as is', with a reason for each.",
    ],
    checklist: [
      "Every photo on the list has an original saved and untouched",
      "Any photo where AI rebuilds a face or adds colour is marked 'check with family'",
      "I named each file with who, where and a rough year",
    ],
    placeholder: "1. Mum and Dad's wedding, about 1985: faded, crease across corner. Gentle fix only.\n2. Grandad at the shop: torn face. Check with family...",
    feeds: 0,
  },
  "photos-cards-and-family-memories/invitations-and-greeting-cards": {
    title: "One card, words and picture",
    goal: "Write the words for one real invitation or greeting card and make a front picture with no text in it.",
    why: "A finished card you will really send is the best practice. Writing the facts first, then the feeling, then the picture keeps each part right.",
    prompts: [
      "Write a short, warm [invitation or card] for [occasion] for [who]. Facts: [date, weekday, time, place, how to reply]. One memory to include: [memory].",
      "Give me two more versions of this card in a [playful or simple] tone, under 50 words each: [paste draft].",
      "Describe a front picture for a [occasion] card in [colours], with [things in it] and no words in the image.",
    ],
    checklist: [
      "I checked the weekday, date, time and place against my calendar",
      "No home address or phone number appears on anything I'll post publicly",
      "At least one line is in my own words or holds a real memory",
    ],
    placeholder: "Nani turns 80! Join us for lunch on Sunday [date], 12:30, at [place]. Reply to me by [date]...",
    feeds: 1,
  },
  "photos-cards-and-family-memories/a-family-slideshow-with-music": {
    title: "A slideshow running order",
    goal: "Write a running order for a family slideshow: sections, photo counts, rough timings and where the music changes.",
    why: "A running order turns a pile of photos into a story with a start and an end. With the plan in hand, choosing photos and music takes far less time.",
    prompts: [
      "Plan a [length]-minute slideshow for [event]. I have about [number] photos covering [chapters]. Give sections in order with photo counts, timings and music changes.",
      "I'll share this slideshow [at home only or publicly online]. What should I keep in mind about music and which photos to include?",
    ],
    checklist: [
      "It has a clear start, middle and an ending on the people in the room",
      "The photo counts add up to a length that fits the event",
      "The music suits where it will be shown, with a library track if posted publicly",
    ],
    placeholder: "1. The wedding (0:00-0:45, 6 photos, slow song)\n2. The first home (0:45-1:45, 10 photos)\n3. ...",
    feeds: 2,
  },
  "photos-cards-and-family-memories/write-the-story-behind-the-picture": {
    title: "Captions from an interview",
    goal: "Interview an elder about 2 or 3 photos and turn your notes into short, true captions.",
    why: "The stories behind photos disappear when the people who remember are gone. Questions prepared with AI, and captions built only from their answers, keep those stories true.",
    prompts: [
      "I'm going to ask my [relative] about a photo of [what it shows]. Give me 8 gentle, open questions. Leave out anything too personal.",
      "Here are my notes from the interview: [paste]. Write a caption under 40 words using only these facts. Mark anything uncertain with 'about'.",
    ],
    checklist: [
      "Every fact in each caption came from someone who was there",
      "Guesses are marked with 'about' or 'we think'",
      "I read the captions back to the person, or plan to",
    ],
    placeholder: "Uncle Jaswant's wedding, Ludhiana, about 1968. Dadi says the band was two hours late, so the cousins sang instead.",
    feeds: 3,
  },
  "photos-cards-and-family-memories/edited-or-real-being-honest": {
    title: "Edit notes for the booklet",
    goal: "List every picture in your project that was changed beyond a tidy-up, and write the short note that will go with it.",
    why: "A family booklet will be looked at for years. Notes on what was changed keep it a true record, and asking before editing someone's face keeps it kind.",
    prompts: [
      "Here are the edits I made to my photos: [list]. Tell me which ones change what the picture shows, and which are just tidy-ups.",
      "Write a short, warm note for this edited photo that says clearly what was changed: [describe the photo and the edit].",
    ],
    checklist: [
      "Every added, removed, rebuilt or colourised picture has a note",
      "I asked anyone whose face I changed before sharing it",
      "Originals and edited versions are saved with names that say which is which",
    ],
    placeholder: "Grandma's wedding portrait: face restored from a torn print with AI. Colours added with AI; the real colours are not known.",
    feeds: 4,
  },
};

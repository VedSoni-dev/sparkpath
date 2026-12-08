import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_3: Record<string, Lesson[]> = {
  "photos-cards-and-family-memories": [
    lesson("fix-and-clean-up-old-photos", "Fix and clean up old photos", 0, 10, [
      card(
        "Keep the original, then tidy a copy",
        [
          "Before you touch an old photo, scan or photograph it flat, in daylight, with no glare, and save that file as the original. Every fix happens on a copy.",
          "Your phone's photo editor can crop, straighten, brighten and remove a small dust spot. These tools work with what is already in the picture.",
        ],
        "wave",
      ),
      card(
        "Where AI starts inventing",
        [
          "AI restore and sharpen tools go further: when a face is blurry or torn, they guess what it looked like and paint it in. The result can look crisp and still not be your grandfather.",
          "So compare the fixed copy with the original side by side, and look hardest at eyes, teeth, hands and writing. If a detail appeared that was never there, use a gentler setting or keep the softer version.",
        ],
        "think",
        [
          { label: "Tidy fix", text: "Removed a crease, straightened the frame, warmed the faded colours." },
          { label: "Invented detail", text: "A blurred face now has sharp eyes, a new earring and a smile that was not in the scan." },
        ],
      ),
      sort(
        "Safe tidy-up, or check it carefully?",
        ["Safe tidy-up", "Check against the original"],
        [
          ["Cropping out the edge of the album page", 0],
          ["Straightening a photo that was scanned at a slant", 0],
          ["Brightening a photo that has gone dark and yellow", 0],
          ["Letting AI rebuild a face that was half torn away", 1],
          ["Adding colour to a black and white wedding photo", 1],
          ["Sharpening a tiny face in a group shot until it looks clear", 1],
        ],
        "Crop, straighten and brighten only adjust what is there. Rebuilding, colourising and heavy sharpening ask the AI to guess, so compare with the original.",
      ),
      makeover(
        "You want help fixing a faded photo of your parents' wedding. Rewrite this ask so the AI helps without inventing anything.",
        "Make this old photo look new.",
        "Here is your restored photo! I sharpened the faces, filled in the torn corner, added colour and smoothed the skin so it looks like it was taken today.",
        "The rewrite says what is wrong with the photo (for example fading, a crease, a torn corner or a slant), asks for gentle fixes only, and tells the AI not to change faces, add details or colourise unless asked.",
        "Name the damage, ask for small fixes, and say what must stay exactly as it is.",
      ),
      quiz(
        "An AI tool turned a blurry face in your aunt's 1970s photo into a sharp, clear one. Your mother says the nose looks wrong. What is the best next step?",
        [
          "Keep the sharp version, since the tool learned from thousands of real faces",
          "Compare it with the scan and use a gentler setting or the softer original",
          "Ask the AI to fix the nose, then share it so relatives can confirm it later",
        ],
        1,
        "The tool guessed the missing detail, and someone who knew her noticed. Trust the original and the people who remember.",
      ),
      cel("Photo Fixer", 30, "You tidy old photos and keep the real faces real."),
    ]),

    lesson("invitations-and-greeting-cards", "Invitations and greeting cards", 1, 11, [
      card(
        "Words first, picture second",
        [
          "An invitation has one job: people should know what, when, where and how to reply without asking. Get the AI to draft those lines first, then make it pretty.",
          "A greeting card is the opposite: the facts are easy, the feeling is the point. Tell the AI who it is for and one real memory, and it writes something that sounds like you.",
        ],
        "wave",
        [
          { label: "Missing", text: "Come celebrate Nani's 80th! Hope to see you there." },
          { label: "Complete", text: "Nani turns 80! Lunch on Sunday 14 March, 12:30, at the community hall. Reply to Rekha by 5 March. Please no gifts, just your stories." },
        ],
      ),
      card(
        "Share the address privately",
        [
          "If the invitation will be posted in a public group or online, leave your home address and phone number off the picture and send them by message to the people invited.",
          "Read the AI's draft against your plan. It can get a weekday wrong for a date or add a dress code you never mentioned.",
        ],
        "think",
      ),
      chat(
        "Ask the AI to draft the words for an invitation or a greeting card for a real occasion in your family.",
        "The learner names the occasion and who it is for, and gives at least two details such as the date, time, place, how to reply, or a memory or feeling to include. Accept a made-up address or placeholder.",
        "Write a warm invitation for my parents' 40th anniversary lunch on [date] at [place]. Ask people to reply to me by [date]. Keep it under 50 words.",
        "Say the occasion, who it is for, and the details guests need.",
      ),
      picture(
        "Make a picture for the front of your card or invitation: say the occasion, the mood and the colours you want, and keep the text off the picture.",
        "Try: marigolds and small lamps for a Diwali card, warm gold and cream, no words in the picture.",
        ["birthday", "anniversary", "wedding", "reunion", "diwali", "eid", "christmas", "festival", "card", "invitation", "party", "new year", "graduation"],
      ),
      quiz(
        "The AI wrote: 'Join us Saturday 14 March for Nani's 80th!' Your plan says Sunday 14 March. What do you do?",
        [
          "Check the calendar and correct the day before sending it to anyone at all",
          "Leave it, since the date is right and guests will look at the number first",
          "Ask the AI to double-check its own date, then send it if it says it's fine",
        ],
        0,
        "AI often mismatches weekdays and dates. Your calendar is the source, so check it yourself.",
      ),
      cel("Card Maker", 30, "Your invitation answers every question before anyone asks."),
    ]),

    lesson("a-family-slideshow-with-music", "A family slideshow with music", 2, 11, [
      card(
        "A slideshow is a story with an order",
        [
          "A good slideshow has a shape: a start, a middle that moves through time or places, and an ending that lands on the people in the room. Sixty photos in random order is a scroll, not a story.",
          "Ask the AI for a running order: sections, roughly how many photos each, where the music changes and how long it runs. You pick the photos; it helps with the plan.",
        ],
        "wave",
      ),
      card(
        "Music you are allowed to use",
        [
          "Playing a favourite song in your living room is one thing. Posting the video publicly on a video site or social app with that song can get it muted or blocked.",
          "If you plan to post it, use the music library built into your slideshow or video app, or music marked free to use, and check its terms.",
        ],
        "think",
      ),
      compare(
        "Planning a 40th anniversary slideshow",
        [
          "Vague ask",
          "Make a slideshow plan for my parents' anniversary.",
          "Great idea! Start with their wedding photo, add some family pictures, and end with a recent one. Add romantic music and transitions for a magical effect!",
        ],
        [
          "Clear ask",
          "Plan a 5-minute slideshow for my parents' 40th anniversary dinner. I have about 50 photos from their wedding to now: two children, moving cities, grandchildren. Give me sections with photo counts and where the music should change.",
          "1. The wedding (0:00-0:45, 6 photos, slow song). 2. Early years and the first home (0:45-1:45, 10 photos). 3. Two children growing up (1:45-3:00, 14 photos, livelier song). 4. The move (3:00-3:45, 8 photos). 5. Grandchildren and today (3:45-5:00, 12 photos, return to the first song).",
        ],
        "With the length, the number of photos and the chapters of their life, the AI can give a running order you can follow.",
      ),
      makeover(
        "Rewrite this ask so the AI gives you a slideshow plan you can build tonight.",
        "Help me make a slideshow for the family reunion.",
        "Sure! A reunion slideshow is a wonderful way to bring everyone together. Choose your favourite photos, add music, and share it with the family!",
        "The rewrite gives the event, the length of the slideshow, roughly how many photos there are and what they cover, and asks for a running order with sections, timings or photo counts, and where the music changes.",
        "Say how long, how many photos, what they show, and ask for sections in order.",
      ),
      quiz(
        "You want to post the reunion slideshow publicly on a video site so cousins abroad can watch. Which music choice is safest?",
        [
          "A hit song the whole family loves, since it is for a family event",
          "A track from the app's music library that it says you can use",
          "Any song, as long as you put the singer's name in the description",
        ],
        1,
        "Music the app or site offers for this use is the safe choice. A popular song can get the video muted or blocked.",
      ),
      cel("Slideshow Planner", 30, "Your slideshow has an order, a length and music you can use."),
    ]),

    lesson("write-the-story-behind-the-picture", "Write the story behind the picture", 3, 12, [
      card(
        "The story lives with the people, not the AI",
        [
          "An AI can look at a photo of a wedding in a village courtyard and write a lovely paragraph. It will be invented. Only the people who were there know whose wedding it was and why everyone is laughing.",
          "Use the AI for two jobs: writing good questions to ask your elders, and turning their answers into a caption. The facts come from them.",
        ],
        "think",
      ),
      card(
        "A caption that holds up",
        [
          "A good caption answers who, where, roughly when, and one detail nobody would guess. Mark what you are unsure of with 'about' or 'we think'.",
          "Read the AI's caption against your notes. If it added a feeling, a place or a year nobody told you, take it out.",
        ],
        "wave",
        [
          { label: "Invented", text: "A joyful summer day as the whole village gathered to celebrate." },
          { label: "From the interview", text: "Uncle Jaswant's wedding, Ludhiana, about 1968. Dadi says the band was two hours late, so the cousins sang instead." },
        ],
      ),
      chat(
        "Ask the AI for interview questions to ask an older relative about one photo. Say who they are and what the photo shows.",
        "The learner describes the photo or occasion and who they will interview (a relationship such as grandmother or uncle is enough), and asks for questions. No real addresses or private details are needed.",
        "I'm visiting my grandmother on Sunday. I have a photo of her standing outside a shop in the 1960s. Give me 8 gentle questions to get the story behind it.",
        "Say who you will ask and what is in the photo.",
      ),
      makeover(
        "You interviewed your grandfather about a photo. Rewrite this ask so the caption stays true to what he said.",
        "Write a nice caption for this old photo of my grandfather.",
        "A young man full of dreams stands proudly on the shores of a new land, ready to build a better life for his family.",
        "The rewrite includes the facts from the interview (such as who, where, roughly when and one detail), asks for a short caption using only those facts, and tells the AI not to add feelings, places or events that were not mentioned.",
        "Paste your notes, ask for a short caption, and say 'use only these facts'.",
      ),
      quiz(
        "The AI's caption says your grandmother 'proudly opened her shop in 1962'. Your notes say she worked in her uncle's shop 'sometime in the sixties'. What do you change?",
        [
          "Keep it, since 1962 is in the sixties and 'proudly' sounds warmer",
          "Use her words: she worked in her uncle's shop, sometime in the sixties",
          "Ask the AI to look up the shop's opening year to confirm the date",
        ],
        1,
        "The AI turned 'worked in' into 'opened' and invented a year. Your notes from her are the source.",
      ),
      cel("Story Keeper", 35, "You collect the real story and let AI only tidy the words."),
    ]),

    lesson("edited-or-real-being-honest", "Edited or real: being honest", 4, 10, [
      card(
        "Small fixes and big changes are different",
        [
          "Cropping, brightening and removing a scratch keep the moment as it was. Adding someone who was not there, swapping a background or rebuilding a face changes what the picture says happened.",
          "When a picture shows something that did not happen, say so in the caption or the post. A short line like 'Grandpa added to this photo with an AI editor' is enough.",
        ],
        "think",
      ),
      card(
        "Ask before you edit other people",
        [
          "A relative may not want a younger, smoother or smiling version of themselves passed around. Ask before you post an edited picture of someone, and be extra careful with photos of children.",
          "Keep the original files with plain names, so years from now the family can still tell which version is the real one.",
        ],
        "wave",
      ),
      sort(
        "Does this need a note that it was edited?",
        ["No note needed", "Say it was edited"],
        [
          ["Cropped and brightened a scanned birthday photo", 0],
          ["Removed a scratch across the sky in an old beach photo", 0],
          ["Added late Grandpa into this year's family group photo", 1],
          ["Replaced a car park background with a beach", 1],
          ["Let AI rebuild a torn face in a wedding photo", 1],
          ["Straightened a crooked scan of a school photo", 0],
        ],
        "Tidy fixes keep the moment true. When the picture now shows something that did not happen, a short note keeps the family record honest.",
      ),
      chat(
        "Write a caption for a photo you have edited with AI, and ask the AI to help make the note about the edit clear and kind.",
        "The learner describes a photo and what was changed with AI (added, removed, rebuilt, coloured or swapped), and asks for a caption that says it was edited.",
        "I used AI to add my late father into this year's Eid family photo. Help me write a warm caption for the family group that says clearly it was added.",
        "Say what the photo is and exactly what the AI changed.",
      ),
      quiz(
        "Your cousin used AI to put the whole family on a beach none of you visited and posted it as 'Our reunion trip!'. What is the most helpful thing to suggest?",
        [
          "Delete it, since any picture made with AI is dishonest and should come down",
          "Add a short line saying the beach was added with AI, and keep the original too",
          "Nothing, because family members will all know the beach was not real anyway",
        ],
        1,
        "The picture is fun, and a one-line note keeps it from being mistaken for a real trip in years to come.",
      ),
      cel("Honest Editor", 25, "You know when an edit needs a note, and you write it."),
    ]),
  ],
};

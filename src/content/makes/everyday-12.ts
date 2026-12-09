import type { Piece } from "@/lib/types";

export const MAKES_EVERYDAY_12: Record<string, Piece> = {
  "independent-living-with-ai/read-anything-letters-labels-menus": {
    title: "How I get things read to me",
    goal: "A short card of steps for getting any letter, label or menu read back to you, what to cover first, and what to check on the paper.",
    why: "When a letter arrives with small print, you want the steps to hand, not to work them out again. Covering numbers first keeps them private every time.",
    prompts: [
      "Help me write a short card, in large print, of steps for getting a [letter, label or menu] read back to me with my phone's camera and an AI assistant. One line per step.",
      "Add a line on what to cover before the photo, like [reference numbers, signature], and the question I'll always ask: who sent it, what do I do, by when.",
    ],
    checklist: [
      "The steps cover good light, a flat page and the whole page in the photo",
      "It says what to cover before taking the photo",
      "It reminds me to check dates and amounts on the paper myself",
    ],
    placeholder: "1. Lay it flat by the window.\n2. Cover the reference number.\n3. Photo, then ask: who sent it, what do I do, by when?\n4. Check the date on the paper.",
    feeds: 0,
  },
  "independent-living-with-ai/medicines-and-appointments-straight": {
    title: "My medicines and appointments sheet",
    goal: "A blank large-print medicines sheet you fill in by hand, a place for appointments, and a few questions ready for the next visit.",
    why: "One clear page helps you, your family and your pharmacist see the same thing. The AI makes the layout; your medicine details stay on paper, copied from the labels.",
    prompts: [
      "Make me a blank one-page medicines sheet in large print, with columns for name, what it's for, how much and when. Leave every box empty so I can fill it in by hand.",
      "Add a section for upcoming appointments with date, time, place and how I'll get there, also left blank.",
      "Write five short questions for an appointment about [general topic, like my knee or my eyes], with space to write the answers.",
    ],
    checklist: [
      "I filled in the medicine details myself, on paper, not in the chat",
      "Every amount and time matches the label or the pharmacist's printout",
      "My pharmacy and surgery numbers come from a real label or letter",
    ],
    placeholder: "MEDICINES (fill in by hand)\nName | For | How much | When\n____ | ____ | ____ | ____\nAPPOINTMENTS\nDate | Time | Where | Getting there",
    feeds: 1,
  },
  "independent-living-with-ai/getting-around-and-travel": {
    title: "My getting-around plan",
    goal: "A plan for one trip you make often, with stops, times you've checked, spare time, a backup and a number to call if it goes wrong.",
    why: "A plan written down calmly is easier to follow on a busy day. Times checked with the transport company mean you're not relying on a guess.",
    prompts: [
      "Plan my regular trip from [area, not my address] to [place], arriving by [time]. I find [stairs, long walks, standing] hard. Include spare time and a backup.",
      "Turn this plan into a short large-print card I can keep in my bag, with a line for a trusted number to call: [paste plan].",
    ],
    checklist: [
      "The times come from the transport company, not only the AI",
      "It has spare time and a backup if the first option fails",
      "It has a number to call, and no home address on it",
    ],
    placeholder: "Trip: to the market, Tuesdays\nBus from the main road stop, leaves ____ (checked on the company's site)\nBackup: ____\nCall if stuck: ____",
    feeds: 2,
  },
  "independent-living-with-ai/learn-something-new-at-any-age": {
    title: "My learning goal",
    goal: "One thing you want to learn, why, a small weekly plan, how the AI will teach you, and where you'll check the facts that matter.",
    why: "Writing a goal down, with small steps on set days, makes it much more likely to happen. A named second source keeps what you learn accurate.",
    prompts: [
      "Help me write a short learning goal: I want to learn [topic] because [reason]. I already know [what I know]. I have [time] on [days].",
      "Write a prompt I can reuse at the start of each session: teach me [topic] one step at a time, quiz me on last time first, and wait for me before moving on.",
    ],
    checklist: [
      "The goal is small enough to keep on busy weeks",
      "It includes a reusable prompt for one-step-at-a-time lessons",
      "It names a second source for checking facts that matter",
    ],
    placeholder: "I want to learn: Portuguese phrases for my trip\nWhy: to chat with my grandson's friends\nWhen: 15 minutes, Mon, Wed, Fri\nCheck with: ____",
    feeds: 3,
  },
  "independent-living-with-ai/check-before-you-click-or-pay": {
    title: "My stop and check list",
    goal: "The four steps (stop, look, ask, call), the questions to ask the AI, and your trusted numbers, copied from real cards and bills.",
    why: "A routine works best when it's the same every time and written where you can see it. Trusted numbers you found yourself are what make the last step safe.",
    prompts: [
      "Help me write a short large-print card for checking messages before I click or pay: stop, look, ask, call. One line for each step.",
      "Write the question I'll paste with any odd message: list the warning signs, say what you can't check, and how I can check safely without using the message.",
    ],
    checklist: [
      "It says never to share a one-time code or pay with gift cards",
      "My trusted numbers are copied from my bank card and paper bills",
      "It has no passwords, PINs or account numbers on it",
    ],
    placeholder: "STOP: urgent means slow down.\nLOOK: who sent it, what does it want?\nASK: ...\nCALL: Bank (back of card) ____  Family ____",
    feeds: 4,
  },
};

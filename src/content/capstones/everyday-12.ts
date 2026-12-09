import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_12: Record<string, Capstone> = {
  "independent-living-with-ai": {
    name: "a fridge card for doing it yourself",
    kind: "project",
    hook: "Leave with one large-print card for the fridge: how to get anything read to you, your medicines and appointments sheet, a getting-around plan, a learning goal, and a stop and check list.",
    goals: [
      "Use AI to read, plan and learn on your own terms",
      "Keep medicines decisions with your pharmacist or doctor, and your details private",
      "Check before you click or pay, with trusted numbers to hand",
    ],
    brief: [
      "You'll put together one card, or a page folded in two, that lives on the fridge. Each part comes from something you made in this course, tidied up and checked: your steps for getting things read to you, a medicines and appointments sheet, a plan for a trip you make often, a learning goal, and your stop and check list.",
      "The AI helps you lay it out and word it clearly. You fill in the private parts by hand: medicine names and doses from the labels, and trusted numbers from your bank card and paper bills. Times come from the transport company, not from a chat.",
      "Make it large and plain enough to read without glasses if you can. A family member who helps you should be able to pick it up and understand it straight away.",
    ],
    bar: [
      { label: "Weak check rule", text: "\"Be careful online.\"" },
      { label: "Strong check rule", text: "\"Urgent message? Stop. Don't use its link or number. Ring the bank on the number from the back of my card.\"" },
    ],
    stages: [
      {
        title: "Get anything read to me",
        goal: "Your steps for photographing a letter, label or menu, what to cover first, and the question you always ask.",
        why: "Small print turns up every week. Having the steps written down means you just follow them.",
        prompts: [
          "Tidy these steps into four short large-print lines for my fridge card: [paste my steps for getting things read to me].",
        ],
        checklist: [
          "It says what to cover before the photo",
          "It asks: who sent it, what do I do, by when?",
          "It reminds me to check dates and amounts on the paper",
        ],
        placeholder: "1. Flat, good light, whole page.\n2. Cover the numbers.\n3. Ask: who, what, by when?\n4. Check the paper.",
      },
      {
        title: "Medicines and appointments",
        goal: "A blank sheet you've filled in by hand from your labels, a place for appointments, and the pharmacy and surgery numbers.",
        why: "One clear page helps you and anyone who helps you. The AI never decides doses or times; your pharmacist or doctor does.",
        prompts: [
          "Make a blank large-print medicines and appointments section for my fridge card, with columns for name, what it's for, how much and when. Leave the boxes empty.",
          "Add a line that says: 'Before changing anything, ask the pharmacist or doctor', with blank spaces for their numbers.",
        ],
        checklist: [
          "Medicine details are filled in by hand, not typed into the chat",
          "Every amount and time matches the label or pharmacy printout",
          "It says to ask the pharmacist or doctor before changing anything",
        ],
      },
      {
        title: "My getting-around plan",
        goal: "One regular trip with checked times, spare time, a backup and a number to call.",
        why: "A calm plan on paper is easier to follow than working it out at the stop.",
        prompts: [
          "Shorten this trip plan to five large-print lines for my fridge card, keeping the backup and the number to call: [paste plan].",
        ],
        checklist: [
          "Times are checked with the transport company",
          "It has a backup and a number to call",
          "No home address appears on it",
        ],
      },
      {
        title: "What I'm learning next",
        goal: "Your learning goal, the days you'll practise, your reusable teaching prompt and where you'll check facts.",
        why: "A goal you can see every morning is one you're more likely to keep.",
        prompts: [
          "Turn my learning goal into three short lines for my fridge card: what, when, and where I'll check the facts. [paste goal]",
        ],
        checklist: [
          "The goal is small and has set days",
          "It names a second source for checking facts",
        ],
      },
      {
        title: "Stop and check",
        goal: "The four steps, the question to paste into the AI, and your trusted numbers copied from real cards and bills.",
        why: "Scams rely on rushing you. A routine on the fridge, with numbers you found yourself, gives you something to do instead of panic.",
        prompts: [
          "Make my stop and check list fit the bottom of my fridge card: stop, look, ask, call, in one line each, plus blank lines for trusted numbers.",
          "Add two lines that always apply: never share a one-time code, and never pay anyone with gift cards.",
        ],
        checklist: [
          "Trusted numbers come from my bank card, paper bills or family",
          "It says never to share a code or pay with gift cards",
          "No passwords, PINs or account numbers appear anywhere",
        ],
      },
    ],
    rubric: [
      "I can read every line of the card without straining.",
      "A family member could pick it up and understand each part without asking me.",
      "Medicine details, times and numbers were checked against labels, timetables and real bills.",
      "It holds no passwords, PINs, account numbers or home address.",
    ],
    recap: [
      "The AI reads, plans and teaches; you check the paper, the label and the timetable.",
      "Doses and schedules are for your pharmacist or doctor, and your medicines list stays with you.",
      "Stop, look, ask, call: every time, with a number you already trust.",
    ],
    tryIt: "Print the card in large type, put it on the fridge, and show it to one person in the family who helps you.",
    badge: "Doing It Myself",
  },
};

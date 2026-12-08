import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_6: Record<string, Capstone> = {
  "messages-that-land": {
    name: "a personal message kit",
    kind: "project",
    hook: "Leave with your voice notes, five ready templates for the messages you send most, and one finished speech or letter you're proud of.",
    goals: [
      "Get AI drafts that sound like you by giving it your own samples",
      "Keep ready templates for school, work, hard talks, thank-yous and family",
      "Finish one real speech or letter, checked for facts and tone",
    ],
    brief: [
      "You'll put together a kit you can keep in a note on your phone. It starts with your voice notes: a few real messages and a list of words you never use. Then five short templates with blanks, and one finished piece of writing for a real occasion.",
      "AI does the first drafts. You bring the facts, the stories and the final say. Every template uses blanks like [my child] or [my manager] instead of real names, so nothing private goes into the chat.",
      "For hard talks, rules and rights, check with an official source. For important messages in another language, ask a bilingual person to read them before you send.",
    ],
    bar: [
      { label: "Weak template", text: "\"Dear Sir or Madam, I am writing to inform you of my child's absence. Please do not hesitate to contact me.\"" },
      { label: "Strong template", text: "\"Hi [teacher], [my child] was home sick on [day] and is back today. Could you send home [what they missed]? Thanks, [my name]\"" },
    ],
    stages: [
      {
        title: "Your voice notes",
        goal: "Collect two or three real messages you sent, a few notes on your writing habits, and a 'never use' list.",
        why: "Everything else in the kit starts here. Pasting your samples into a chat is the fastest way to get drafts that sound like you.",
        prompts: [
          "Here are three messages I sent: [paste, with private details removed]. Describe my writing habits in five short bullets.",
          "Suggest stiff phrases people often see in AI drafts, so I can pick the ones I'd never say for my 'never use' list.",
        ],
        checklist: [
          "Two or three real samples, with names and addresses removed",
          "A short list of my habits, like sign-off and sentence length",
          "At least four words or phrases I never use",
        ],
        placeholder: "Samples:\n1. ...\nMy habits: ...\nNever use: thrilled, kindly, reach out...",
      },
      {
        title: "Notes for school and work",
        goal: "Make two templates: one note to a school and one to a manager or client, each with blanks for the details.",
        why: "These are the messages you send most, often in a hurry. A short template with the facts, one ask and a thank-you is ready in a minute.",
        prompts: [
          "Using my voice notes: [paste], make a short template for a note to my child's teacher about [absence, a form or a question]. Blanks for details, under 80 words.",
          "Now a template for asking my [manager or client] about [time off, a shift swap or a deadline]. Offer a fix, keep it plain.",
        ],
        checklist: [
          "Each template has the facts, one ask and a thank-you",
          "Blanks replace names, schools and health details",
          "I read both aloud and they sound like me",
        ],
      },
      {
        title: "A hard-talk plan",
        goal: "Make a reusable plan for a hard talk, plus a short, calm follow-up message template to send afterwards.",
        why: "A plan keeps you steady when a talk goes off course. A calm follow-up in writing confirms what was agreed.",
        prompts: [
          "Make a fill-in plan for a hard talk: what I want, my fallback, an opening line, two likely reactions and calm replies.",
          "Write a short follow-up template: 'Thanks for talking. Just to confirm, we agreed [what].' Plain and friendly, in my voice: [paste samples].",
        ],
        checklist: [
          "The plan has my goal, my fallback and an opening line in my words",
          "The follow-up only repeats what was agreed, with no blame",
          "It reminds me to check rules and rights with an official source",
        ],
      },
      {
        title: "Thank-you and family templates",
        goal: "Make a thank-you card template built around one real detail, and a family message template ready to translate.",
        why: "Thank-yous land when they name one specific thing. Family messages in another language travel best as plain sentences with the reader and respect form noted.",
        prompts: [
          "Make a 3-sentence thank-you template with a blank for [what they did] and [one specific detail]. Warm and plain, in my voice: [paste samples].",
          "Make a plain-English family message template with blanks, plus a line I can paste to ask for a translation in [language] with the [respectful] form and a back-translation.",
        ],
        checklist: [
          "The thank-you has a blank for one specific detail",
          "The family template has no idioms and names the reader and respect form",
          "It notes that grief, health and money messages go to a bilingual person first",
        ],
      },
      {
        title: "One finished speech or letter",
        goal: "Finish one real piece: a toast, a retirement or memorial speech, or an important letter, checked and ready to use.",
        why: "The kit is proven when it helps with something that matters. One story, real details and a careful check make a piece people remember.",
        prompts: [
          "Help me write a [toast, speech or letter] for [occasion]. I am their [relationship]. Story: [real memory]. [Length], [tone]. Use only these details.",
          "Here is my draft: [paste]. List any line that isn't from my notes and anything that could embarrass someone.",
        ],
        checklist: [
          "Every fact is true, and someone who knows the person has read it",
          "It sounds like me when I read it aloud",
          "It fits the time or space I have",
        ],
      },
    ],
    rubric: [
      "The voice notes have real samples and a 'never use' list, with private details removed",
      "All five templates are short, have blanks instead of names, and sound like me",
      "The finished piece is built on true details and has been read by someone who knows the person or language",
      "Anything about rights, rules or important translations points to an official source or a real person",
    ],
    recap: [
      "Your own samples are the fastest way to make AI drafts sound like you.",
      "Templates with blanks keep messages quick and keep private details out of the chat.",
      "AI drafts and rehearses; you bring the facts, the stories and the final check.",
    ],
    tryIt: "Use one template from your kit this week for a real message, and fix anything that didn't sound like you.",
    badge: "Message Kit Complete",
  },
};

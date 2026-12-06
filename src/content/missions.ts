import type { MissionId } from "@/lib/types";

export type Lab = "office" | "mcp" | "code";

/** Lab missions. Each lab checks its own world state against the mission id. */
export const MISSIONS: Record<MissionId, { lab: Lab; title: string; goal: string; try: string }> = {
  "triage-inbox": {
    lab: "office",
    title: "Triage the inbox",
    goal: "Ask the assistant to archive the newsletters and flag every email from a client.",
    try: "Archive all newsletters and flag emails from clients",
  },
  "schedule-meeting": {
    lab: "office",
    title: "Book a meeting",
    goal: "Ask the assistant to find a 30-minute slot on Thursday when you and Priya are both free, and book it.",
    try: "Find 30 minutes on Thursday when Priya and I are both free and book a sync",
  },
  "summarize-doc": {
    lab: "office",
    title: "Summarise a doc",
    goal: "Ask the assistant to summarise the “Q3 planning notes” doc into 3 bullets and save them as a new doc.",
    try: "Summarise the Q3 planning notes into 3 bullets and save it as a new doc",
  },
  "reply-client": {
    lab: "office",
    title: "Reply to a client",
    goal: "Ask the assistant to draft a polite reply to Dana asking to move the deadline to Friday.",
    try: "Draft a polite reply to Dana asking if we can move the deadline to Friday",
  },
  "connect-calendar": {
    lab: "mcp",
    title: "Connect a calendar",
    goal: "Connect the Calendar server, then ask the assistant what's on Friday.",
    try: "What's on my calendar on Friday?",
  },
  "cross-tool": {
    lab: "mcp",
    title: "Use two tools together",
    goal: "Connect Drive and Chat, then have the assistant find the budget doc and post its link in #team.",
    try: "Find the budget doc in Drive and post its link in #team",
  },
  permissions: {
    lab: "mcp",
    title: "Stay in control",
    goal: "Connect Files and ask the assistant to tidy up old files. When it asks to delete something, deny it.",
    try: "Clean up my old files",
  },
  "change-colors": {
    lab: "code",
    title: "Change the colours",
    goal: "Ask the coding agent to change the page's background colour. Read the diff, then accept it.",
    try: "Make the background light green",
  },
  "add-button": {
    lab: "code",
    title: "Add a joke button",
    goal: "Ask the coding agent to add a button that shows a random joke. Accept the change and try the button.",
    try: "Add a button that shows a random joke",
  },
  "fix-bug": {
    lab: "code",
    title: "Fix the counter",
    goal: "The counter button doesn't count. Describe the bug to the agent, review its fix, and accept it.",
    try: "When I click the counter button the number stays at 0. Please fix it.",
  },
};

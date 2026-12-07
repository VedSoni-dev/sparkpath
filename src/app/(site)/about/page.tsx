import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";
import { COURSES } from "@/content/catalog";
import { PLAYABLE_COUNT } from "@/content/lessons/index";

export const metadata: Metadata = { title: "About", description: "Why Sparkpath exists and how its lessons work.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <Prose title="About Sparkpath">
      <p>Sparkpath teaches people to use AI by using it. Every lesson puts a live AI in front of you: you write the prompt, judge the answer, catch the mistake, direct the agent. Reading about AI is not the same as getting good at it.</p>

      <h2>What&apos;s here</h2>
      <ul>
        <li><b>{COURSES.length} courses and {PLAYABLE_COUNT} lessons</b> on AI fluency, work, creative tools, coding agents, agent engineering, AI in fields from finance to medicine, and making games.</li>
        <li><b>Labs</b> where you practise safely: an office with an AI assistant, MCP connections, a coding agent and an agent builder.</li>
        <li><b>Game Studio</b>, a browser IDE where you build real games with a coding agent.</li>
        <li><b>Kids mode</b> for ages 5 to 13, and tools for <Link href="/teach">teachers</Link> and <Link href="/parents">parents</Link>.</li>
      </ul>

      <h2>How we teach</h2>
      <p>We care more about judgement than syntax. You learn what a good answer looks like, how to say what you want, and how to tell when an AI has got it wrong. Quizzes are written so you can&apos;t pass by guessing, and every lesson has something to do, not just read.</p>

      <h2>Contact</h2>
      <p>Found a mistake in a lesson or have an idea? Open an issue on <a href="https://github.com/VedSoni-dev/sparkpath/issues">GitHub</a>.</p>
    </Prose>
  );
}

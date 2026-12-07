import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Terms", description: "The rules for using Sparkpath.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Prose title="Terms of use" updated="7 December 2026">
      <p>By using Sparkpath you agree to these terms. They are short on purpose.</p>

      <h2>Using Sparkpath</h2>
      <ul>
        <li>Sparkpath is for learning. Use it in ways that are legal and kind; don&apos;t use the labs or AI features to harass people, make harmful content, or try to break the site or the AI&apos;s safety rules outside a lesson that asks you to.</li>
        <li>Children under 13 should use Sparkpath with a parent, guardian or teacher.</li>
        <li>AI features run on publik. Using them needs a publik account and follows publik&apos;s terms, including any usage limits or plans.</li>
      </ul>

      <h2>AI answers can be wrong</h2>
      <p>The AI in lessons, labs and games can make mistakes. Check anything important, and don&apos;t rely on Sparkpath for medical, legal or financial decisions. The course content explains how AI is used in those fields; it is not advice.</p>

      <h2>What you make</h2>
      <p>Games, lessons and other things you create are yours. You can download your games and use them however you like. You are responsible for what you make and share.</p>

      <h2>Our content</h2>
      <p>Lessons, pictures and code on Sparkpath belong to Sparkpath unless marked otherwise. Teachers may use them with their classes.</p>

      <h2>No warranty</h2>
      <p>Sparkpath is provided as it is. We work to keep it running and correct, but we can&apos;t promise it will always be available or free of errors, and we are not liable for losses from using it, to the extent the law allows.</p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version. Read how we handle data in our <Link href="/privacy">privacy policy</Link>.</p>
    </Prose>
  );
}

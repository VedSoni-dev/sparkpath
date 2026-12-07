import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Privacy", description: "What Sparkpath stores, what it sends to AI models, and what it never does.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Prose title="Privacy" updated="7 December 2026">
      <p>Sparkpath teaches people how to use AI. We keep as little about you as the site needs to work, and we never sell it or show ads.</p>

      <h2>What we store</h2>
      <ul>
        <li><b>Your progress</b> (lessons done, points, settings, lesson drafts and Game Studio projects) lives in your browser&apos;s storage. When you sign in, your progress also syncs to your publik account so it follows you to other devices.</li>
        <li><b>Two cookies.</b> One holds a random ID for your browser. The other holds your sign-in session, sealed so only our server can read it. Both are needed for the site to work. We use no advertising or tracking cookies, so there is no cookie banner.</li>
        <li><b>Classes.</b> If a teacher makes a class, we store the class name, the courses assigned, and for each student a first name and which assigned lessons they finished. Join keys are stored only as one-way hashes.</li>
      </ul>

      <h2>Sign-in</h2>
      <p>Sign-in is run by <a href="https://publikhq.com">publik</a>, which also provides the AI models. publik records that the app was opened and that a session is active, so it can count usage. See publik&apos;s own policy for how it handles your account.</p>

      <h2>What goes to AI models</h2>
      <p>When you chat, make a picture, ask the coding agent for help or play an AI game, the text you send goes to an AI model through publik to get a reply. Before chat, picture and in-game messages leave our server, we remove things that look like email addresses, phone numbers and similar personal details. Please don&apos;t type private information into any AI tool, here or anywhere else; it&apos;s one of the first things we teach.</p>

      <h2>Children</h2>
      <p>Kids mode never asks for a name, school, address or photo, and its AI steps use extra safety filters. Younger children should use Sparkpath with a grown-up; the <Link href="/parents">parents page</Link> has settings and tips. If you think a child shared personal information with us, contact us and we will delete it.</p>

      <h2>What we don&apos;t do</h2>
      <ul>
        <li>No ads, no analytics trackers, no selling or sharing of data for marketing.</li>
        <li>We don&apos;t use your lessons or messages to train AI models.</li>
      </ul>

      <h2>Deleting your data</h2>
      <p>Clearing your browser&apos;s site data removes everything stored on your device. To remove synced progress or class records, contact us and we will delete them.</p>

      <h2>Contact</h2>
      <p>Questions or requests: open an issue on <a href="https://github.com/VedSoni-dev/sparkpath/issues">GitHub</a>. See also our <Link href="/terms">terms</Link>.</p>
    </Prose>
  );
}

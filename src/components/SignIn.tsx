"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { refreshAccount } from "@/lib/account";
import { loadEmbed } from "@/lib/plan";
import { Award, BookOpen, FlaskConical, MessageSquareText } from "lucide-react";
import { Sparky } from "./Sparky";

type Status = { state: "claimed" } | { state: "sign_in"; embedUrl: string | null; claimUrl: string } | { state: "unreachable"; message: string };

const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/signin") ? v : "/learn");
const getStatus = () => fetch("/api/publik/status", { credentials: "same-origin", cache: "no-store" }).then((r) => r.json() as Promise<Status>).catch(() => null);

const PERKS = [
  [BookOpen, "Hundreds of hands-on lessons", "Chatbots, pictures, agents, MCP and AI at work"],
  [FlaskConical, "Live labs", "An office, an MCP playground, a code editor and an agent builder"],
  [MessageSquareText, "Real AI inside lessons", "Chat, get feedback and make pictures as you learn"],
  [Award, "Progress and certificates", "XP, streaks and a certificate for every course"],
] as const;

export function SignIn() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const go = async () => {
    setBusy(true);
    setNote(null);
    try {
      let s = await getStatus();
      if (s?.state === "sign_in") {
        const embed = s.embedUrl ? await loadEmbed() : null;
        if (!embed || !s.embedUrl) {
          location.assign(s.claimUrl + (s.claimUrl.includes("?") ? "&" : "?") + "return_to=" + encodeURIComponent(location.origin + next));
          return;
        }
        await embed.signIn({ embedUrl: s.embedUrl }).catch(() => null);
        s = await getStatus();
      }
      if (s?.state === "claimed") {
        await refreshAccount();
        router.replace(next);
        return;
      }
      setNote(s?.state === "unreachable" ? s.message : "You're not signed in yet. Press Sign in with publik to try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="signin-card">
      <div className="signin-main">
        <Sparky size={72} mood="happy" />
        <h1>Sign in to start learning</h1>
        <p className="sub">Look around as much as you like. To play lessons, use the labs and keep your progress, sign in with your publik account. It&apos;s one account for every publik app.</p>
        <button className="btn go signin-btn" onClick={go} disabled={busy}>
          <span className="pk" aria-hidden>p</span>
          {busy ? "Opening…" : "Sign in with publik"}
        </button>
        {note && <p className="signin-note" role="status">{note}</p>}
        <p className="signin-fine">Sign-in opens right here, over this page. New to publik? You can make an account in the same window. Under 13? Ask a grown-up to sign in for you.</p>
        <Link href="/learn" className="signin-back">← Keep browsing courses</Link>
      </div>
      <ul className="signin-perks">
        {PERKS.map(([Icon, title, text]) => (
          <li key={title}>
            <span aria-hidden className="perk-ico"><Icon size={18} strokeWidth={1.75} /></span>
            <span>
              <b>{title}</b>
              {text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

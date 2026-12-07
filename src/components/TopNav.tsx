"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { modeStore, setKidsMode } from "@/lib/mode";
import { useProgress } from "@/lib/progress";
import { parentStore } from "@/lib/store";
import { AccountMenu } from "./AccountMenu";
import { Sparky } from "./Sparky";

const STD = [
  ["/learn", "Courses"],
  ["/studio", "Game Studio"],
  ["/labs", "Labs"],
  ["/start", "Find a path"],
  ["/teach", "Teachers"],
  ["/me", "Progress"],
] as const;
const KIDS = [
  ["/learn?s=kids", "Kids courses"],
  ["/studio", "Make a game"],
  ["/me", "My stars"],
  ["/parents", "Grown-ups"],
] as const;

export function TopNav() {
  const p = useProgress();
  const path = usePathname();
  const router = useRouter();
  const { kids } = modeStore.use();
  const ps = parentStore.use();
  const [open, setOpen] = useState(false);
  const links = kids ? KIDS : STD;

  const toggle = () => {
    if (kids && ps.pin) {
      const pin = prompt("A grown-up set a PIN. Enter it to leave kids mode.");
      if (pin !== ps.pin) return;
    }
    setKidsMode(!kids);
    setOpen(false);
    router.push("/");
    window.scrollTo({ top: 0 });
  };

  return (
    <header className="top">
      <div className="wrap">
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          {kids ? <Sparky size={30} /> : <Mark />}
          Sparkpath
        </Link>
        <nav aria-label="Main" className={open ? "open" : ""}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <button className="mode-switch" onClick={toggle} aria-pressed={kids}>
            {kids ? "Leave kids mode" : "Kids mode"}
          </button>
        </nav>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            const q = new FormData(e.currentTarget).get("q")?.toString().trim();
            router.push(q ? `/learn?q=${encodeURIComponent(q)}` : "/learn");
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <input name="q" type="search" placeholder={kids ? "Find a game" : "Search courses"} aria-label="Search courses" />
        </form>
        <span className="xpchip" aria-label="Your progress">
          <b>{p.xp}</b> XP{p.streak.count > 0 && <span className="streak"> · {p.streak.count}-day streak</span>}
        </span>
        <AccountMenu />
      </div>
    </header>
  );
}

/** The wordmark: a route through a waypoint, the same magenta line the home map uses. */
function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
      <path d="M3 21c5 0 4-9 10-9s5-8 10-8" fill="none" stroke="var(--route)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="13" cy="12" r="3.4" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2.2" />
    </svg>
  );
}

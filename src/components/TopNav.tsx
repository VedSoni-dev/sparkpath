"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { modeStore, setKidsMode } from "@/lib/mode";
import { useProgress } from "@/lib/progress";
import { parentStore } from "@/lib/store";
import { AccountMenu } from "./AccountMenu";
import { Sparky } from "./Sparky";

const STD = [
  ["/learn", "Courses"],
  ["/studio", "Studio"],
  ["/labs", "Labs"],
  ["/start", "Paths"],
  ["/teach", "Teachers"],
] as const;
const KIDS = [
  ["/learn?s=kids", "Courses"],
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

  // The phone menu is a full-screen sheet; lock the page behind it.
  useEffect(() => {
    document.documentElement.classList.toggle("sheet-open", open);
    return () => document.documentElement.classList.remove("sheet-open");
  }, [open]);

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

  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href.split("?")[0]}/`));

  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          {kids ? <Sparky size={30} /> : <Mark />}
          <span>Sparkpath</span>
        </Link>

        <nav aria-label="Main" className={open ? "open" : ""} id="main-nav">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <button className="mode-switch" onClick={toggle} aria-pressed={kids}>
            {kids ? "Leave kids mode" : "Kids mode"}
          </button>
        </nav>

        <div className="top-tools">
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const q = new FormData(e.currentTarget).get("q")?.toString().trim();
              setOpen(false);
              router.push(q ? `/learn?q=${encodeURIComponent(q)}` : "/learn");
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            <input name="q" type="search" placeholder={kids ? "Find a game" : "Search courses"} aria-label="Search courses" />
          </form>
          <Link href="/me" className="xpchip" aria-label={`Your progress: ${p.xp} XP${p.streak.count > 0 ? `, ${p.streak.count}-day streak` : ""}`}>
            <b className="num">{p.xp}</b>
            <span>XP</span>
            {p.streak.count > 0 && <span className="streak num">{p.streak.count}d</span>}
          </Link>
          <AccountMenu />
          <button className="menu-btn" aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              ) : (
                <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

/** The wordmark: a route through a waypoint, the same magenta line the home map uses. */
function Mark() {
  return (
    <svg width="24" height="24" viewBox="0 0 26 26" aria-hidden>
      <path d="M3 21c5 0 4-9 10-9s5-8 10-8" fill="none" stroke="var(--route)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="13" cy="12" r="3.4" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2.2" />
    </svg>
  );
}

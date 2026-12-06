"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useProgress } from "@/lib/progress";
import { AccountMenu } from "./AccountMenu";
import { Sparky } from "./Sparky";

const LINKS = [
  ["/learn", "Courses"],
  ["/learn?s=kids", "Kids"],
  ["/labs", "Labs"],
  ["/start", "For You"],
  ["/teach", "Teachers"],
  ["/me", "My progress"],
] as const;

export function TopNav() {
  const p = useProgress();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap" style={{ position: "relative" }}>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <Sparky size={30} />
          Sparkpath
        </Link>
        <nav aria-label="Main" className={open ? "open" : ""}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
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
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><circle cx="7" cy="7" r="5" fill="none" stroke="#fff" strokeWidth="2" /><path d="M11 11l3.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
          <input name="q" type="search" placeholder="Search courses" aria-label="Search courses" />
        </form>
        <div className="xpchip" aria-label="Your progress">
          <span>
            <b>{p.xp}</b> XP
          </span>
          <span className="streak">
            <i>{p.streak.count}</i> day streak
          </span>
        </div>
        <AccountMenu />
      </div>
    </header>
  );
}

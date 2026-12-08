"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOutAccount, useAccount } from "@/lib/account";
import { openPlan } from "@/lib/plan";
import { syncNow, useSync, type SyncState } from "@/lib/sync";

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60_000);
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
};
function syncText(s: SyncState): string {
  if (s.phase === "syncing") return "Saving to your account…";
  if (s.phase === "synced") return `Progress saved to your account · ${ago(s.at)}`;
  if (s.phase === "waiting") return "New progress will save to your account soon";
  if (s.phase === "paused") return s.message;
  return "Progress is on this device";
}

export function AccountMenu() {
  const a = useAccount();
  const sync = useSync();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (!a.loaded) return <span className="acct-ph" aria-hidden />;
  if (!a.signedIn) {
    if (path === "/signin") return null;
    return (
      <Link className="btn small white acct-in" href={`/signin?next=${encodeURIComponent(path)}`}>
        Sign in
      </Link>
    );
  }
  const label = a.name || a.email || "publik account";
  const initial = (a.name || a.email || "").trim().charAt(0).toUpperCase();
  const used = a.usedPercent ?? (a.prepaidPercent != null ? 100 - a.prepaidPercent : null);
  return (
    <div className="acct" ref={box}>
      <button className="acct-btn" aria-haspopup="menu" aria-expanded={open} aria-label="Your account" onClick={() => setOpen((o) => !o)}>
        {initial || (
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><circle cx="9" cy="6" r="3.4" fill="currentColor" /><path d="M2.5 16c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5" fill="currentColor" /></svg>
        )}
      </button>
      {open && (
        <div className="acct-pop" role="menu">
          <div className="acct-head">
            <span className="acct-badge">{a.byKey ? "Using your publik API key" : "Signed in with publik"}</span>
            <b>{label}</b>
            {a.name && a.email && <span className="sub">{a.email}</span>}
          </div>
          <div className={`acct-sync ${sync.phase}`}>
            <span>{syncText(sync)}</span>
            {(sync.phase === "waiting" || sync.phase === "paused") && (
              <button className="btn small" onClick={() => void syncNow()}>Save now</button>
            )}
          </div>
          {used != null && (
            <div className="acct-use">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <span>AI use{a.usedPercent != null ? " this month" : ""}</span>
                <b>{Math.round(used)}%</b>
              </div>
              <div className="bar" aria-hidden><i style={{ width: `${Math.min(100, Math.max(0, used))}%` }} /></div>
            </div>
          )}
          <Link role="menuitem" href="/me" onClick={() => setOpen(false)}>My progress</Link>
          <Link role="menuitem" href="/parents" onClick={() => setOpen(false)}>Parent controls</Link>
          <button role="menuitem" onClick={() => { setOpen(false); void openPlan(); }}>{a.plan ? `Plan: ${a.plan}` : "Get a plan"}</button>
          <button
            role="menuitem"
            className="acct-out"
            onClick={async () => {
              setOpen(false);
              await signOutAccount();
              router.push("/");
              router.refresh();
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { useAccount } from "@/lib/account";
import { reportClasses } from "@/lib/classes";
import { useProgress } from "@/lib/progress";
import { seatStore } from "@/lib/store";
import { startSync, stopSync } from "@/lib/sync";

/** Runs account sync, and class progress reports, while someone is signed in with publik. Renders nothing. */
export function SyncAgent() {
  const a = useAccount();
  const p = useProgress();
  const { seats } = seatStore.use();
  const on = a.loaded && a.signedIn;
  // Without publik configured (local development) the class API is open, so reports run too.
  const reporting = a.loaded && (a.signedIn || a.configured === false);

  useEffect(() => {
    if (on) void startSync();
  }, [on]);
  useEffect(() => () => stopSync(), []);

  // A few seconds after progress changes, tell the learner's classes. Unchanged progress isn't re-sent.
  useEffect(() => {
    if (!reporting || !seats.length) return;
    const t = setTimeout(() => void reportClasses(), 4000);
    return () => clearTimeout(t);
  }, [reporting, seats, p.xp, p.done]);

  return null;
}

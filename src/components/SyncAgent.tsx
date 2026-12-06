"use client";

import { useEffect } from "react";
import { useAccount } from "@/lib/account";
import { startSync, stopSync } from "@/lib/sync";

/** Runs account sync while someone is signed in with publik. Renders nothing. */
export function SyncAgent() {
  const a = useAccount();
  useEffect(() => {
    if (a.loaded && a.signedIn) void startSync();
  }, [a.loaded, a.signedIn]);
  useEffect(() => () => stopSync(), []);
  return null;
}

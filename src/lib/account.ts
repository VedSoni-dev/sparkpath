"use client";

import { useSyncExternalStore } from "react";
import { forgetDevice, syncNow } from "./sync";

/** The publik account as the header sees it. The key itself never reaches the browser. */
export type Account = {
  loaded: boolean;
  signedIn: boolean;
  configured?: boolean;
  /** True when AI runs on a publik API key the person pasted, not a sign-in. */
  byKey?: boolean;
  name?: string | null;
  email?: string | null;
  plan?: string | null;
  usedPercent?: number | null;
  prepaidPercent?: number | null;
  resetsAt?: string | null;
};

const EMPTY: Account = { loaded: false, signedIn: false };
let state: Account = EMPTY;
let started = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export async function refreshAccount() {
  const r = (await fetch("/api/publik/me", { credentials: "same-origin", cache: "no-store" }).then((x) => x.json()).catch(() => null)) as Omit<Account, "loaded"> | null;
  state = { ...(r ?? { signedIn: false }), loaded: true };
  emit();
}

export async function signOutAccount() {
  const saved = await syncNow().catch(() => false);
  await fetch("/api/publik/signout", { method: "POST", credentials: "same-origin" }).catch(() => null);
  forgetDevice(saved);
  state = { loaded: true, signedIn: false, configured: true };
  emit();
}

export function useAccount(): Account {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      if (!started) {
        started = true;
        void refreshAccount();
      }
      return () => subs.delete(f);
    },
    () => state,
    () => EMPTY,
  );
}

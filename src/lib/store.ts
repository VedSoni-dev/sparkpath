"use client";

import { useSyncExternalStore } from "react";
import { changed, reloaders } from "./local";

/** Small localStorage-backed store with a React hook. */
export function makeStore<T>(key: string, empty: T) {
  let cache: T | null = null;
  const listeners = new Set<() => void>();
  const read = (): T => {
    if (cache) return cache;
    try {
      const raw = localStorage.getItem(key);
      cache = raw ? ({ ...empty, ...JSON.parse(raw) } as T) : empty;
    } catch {
      cache = empty;
    }
    return cache as T;
  };
  const set = (fn: (v: T) => T) => {
    cache = fn(read());
    try {
      localStorage.setItem(key, JSON.stringify(cache));
    } catch {}
    listeners.forEach((l) => l());
    changed(key);
  };
  reloaders.set(key, () => {
    cache = null;
    listeners.forEach((l) => l());
  });
  const use = () =>
    useSyncExternalStore(
      (cb) => {
        listeners.add(cb);
        return () => listeners.delete(cb);
      },
      read,
      () => empty,
    );
  return { use, set, read };
}

export type ParentSettings = { liveChat: boolean; pictures: boolean; minutes: number; band: "all" | "sprouts" | "explorers" | "makers"; pin: string };
export const parentStore = makeStore<ParentSettings>("sparkpath:parents", { liveChat: true, pictures: true, minutes: 0, band: "all", pin: "" });

export type ClassData = { name: string; code: string; assigned: string[]; created: string; ownerKey?: string } | null;
export const classStore = makeStore<{ cls: ClassData }>("sparkpath:class", { cls: null });

export const usageStore = makeStore<{ day: string; minutes: number }>("sparkpath:usage", { day: "", minutes: 0 });

/** Classes this learner has joined. The member key proves the seat is theirs when progress is reported. */
export type Seat = { code: string; memberId: string; memberKey: string; name: string; className: string; assigned: string[] };
export const seatStore = makeStore<{ seats: Seat[] }>("sparkpath:seats", { seats: [] });

/** Talking buddy in lessons. `voice` null means the default: read aloud in kids mode, quiet otherwise. */
export const buddyStore = makeStore<{ voice: boolean | null }>("sparkpath:buddy", { voice: null });

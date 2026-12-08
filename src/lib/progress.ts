"use client";

import { useSyncExternalStore } from "react";
import { changed, reloaders } from "./local";

export type Profile = { role: string; path: string[] };

/** Best first-try result for a lesson: checks right on the first try, out of `total` checked steps. */
export type Score = { first: number; total: number };

export type Progress = {
  xp: number;
  streak: { count: number; last: string };
  done: Record<string, string>;
  badges: string[];
  profile: Profile | null;
  /** Lessons opened, by first day opened. */
  started: Record<string, string>;
  scores: Record<string, Score>;
};

const KEY = "sparkpath:v1";
const EMPTY: Progress = { xp: 0, streak: { count: 0, last: "" }, done: {}, badges: [], profile: null, started: {}, scores: {} };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage may be unavailable; progress stays in memory */
  }
  listeners.forEach((l) => l());
  changed(KEY);
}

reloaders.set(KEY, () => {
  cache = null;
  listeners.forEach((l) => l());
});

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const yesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function useProgress(): Progress {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
}

export const ratio = (s: Score | undefined) => (s ? (s.total ? s.first / s.total : 1) : 0);

export function markStarted(id: string) {
  const p = read();
  if (p.started[id]) return;
  write({ ...p, started: { ...p.started, [id]: today() } });
}

export function completeLesson(id: string, xp: number, badge: string, score?: Score) {
  const p = read();
  const t = today();
  const firstTime = !p.done[id];
  const streak =
    p.streak.last === t
      ? p.streak
      : { count: p.streak.last === yesterday() ? p.streak.count + 1 : 1, last: t };
  write({
    ...p,
    xp: p.xp + (firstTime ? xp : Math.round(xp / 4)),
    streak,
    done: { ...p.done, [id]: t },
    badges: p.badges.includes(badge) ? p.badges : [...p.badges, badge],
    scores: score && (!p.scores[id] || ratio(score) >= ratio(p.scores[id])) ? { ...p.scores, [id]: score } : p.scores,
  });
  return firstTime;
}

export function setProfile(profile: Profile) {
  write({ ...read(), profile });
}

export function resetProgress() {
  write(EMPTY);
}

/** Current progress outside React. */
export const readProgress = (): Progress => read();

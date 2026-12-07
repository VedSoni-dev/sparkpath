"use client";

import { makeStore } from "./store";

/** Kids mode is per device (a family tablet stays in kids mode), so it is not synced to the account. */
export const modeStore = makeStore<{ kids: boolean }>("sparkpath:mode", { kids: false });

export function setKidsMode(kids: boolean) {
  modeStore.set(() => ({ kids }));
  document.documentElement.dataset.mode = kids ? "kids" : "std";
}

"use client";

/** Ties the localStorage stores to account sync: each store says when it changed and can re-read itself. */
export const reloaders = new Map<string, () => void>();

export function changed(key: string) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("sp:changed", { detail: key }));
}

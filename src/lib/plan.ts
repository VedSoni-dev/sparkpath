"use client";

/** Get a plan: asks the server for a fresh plans page and shows it in publik's frame over the page (no new tab). */
type PublikEmbed = { signIn(o: { embedUrl: string }): Promise<unknown> };

export function loadEmbed(): Promise<PublikEmbed | null> {
  const w = window as unknown as { Publik?: PublikEmbed };
  if (w.Publik) return Promise.resolve(w.Publik);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://publikhq.com/embed.js";
    s.onload = () => resolve(w.Publik ?? null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}

export async function openPlan(fallbackUrl?: string) {
  const p = (await fetch("/api/publik/plan", { credentials: "same-origin" }).then((r) => r.json()).catch(() => null)) as { insideUrl?: string | null; url?: string | null } | null;
  const embed = p?.insideUrl ? await loadEmbed() : null;
  if (p?.insideUrl && embed) await embed.signIn({ embedUrl: p.insideUrl }).catch(() => null);
  else if (p?.url || fallbackUrl) location.assign((p?.url || fallbackUrl)!);
}

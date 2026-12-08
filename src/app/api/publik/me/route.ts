import { NextResponse, type NextRequest } from "next/server";
import { gateEnabled, ownKey, personKey } from "@/lib/server/publik-session";

const ORIGIN = "https://publikhq.com";
type Named = { name?: unknown; email?: unknown };
type Wallet = Named & {
  display_name?: unknown; user?: Named; account?: Named; plan?: { kind?: string; label?: unknown };
  used_percent?: unknown; prepaid_remaining_percent?: unknown; resets_at?: unknown;
};
const pick = (...v: unknown[]) => v.find((x) => typeof x === "string" && x.trim()) as string | undefined;

/** The account menu's data. Only shares, never money (publik's rule), and never the key. */
export async function GET(req: NextRequest) {
  const headers = { "cache-control": "no-store" };
  const byKey = !!ownKey(req.cookies);
  if (!gateEnabled() && !byKey) return NextResponse.json({ signedIn: false, configured: false }, { headers });
  const key = personKey(req.cookies);
  if (!key) return NextResponse.json({ signedIn: false, configured: true }, { headers });
  const w = (await fetch(`${ORIGIN}/api/v1/wallet`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(10_000) })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)) as Wallet | null;
  return NextResponse.json(
    {
      signedIn: true,
      configured: true,
      byKey: byKey && key === ownKey(req.cookies),
      name: pick(w?.name, w?.display_name, w?.user?.name, w?.account?.name) ?? null,
      email: pick(w?.email, w?.user?.email, w?.account?.email) ?? null,
      plan: w?.plan?.kind && w.plan.kind !== "none" ? (pick(w.plan.label) ?? (w.plan.kind === "pack" ? "Pack" : "Plan")) : null,
      usedPercent: typeof w?.used_percent === "number" ? w.used_percent : null,
      prepaidPercent: typeof w?.prepaid_remaining_percent === "number" ? w.prepaid_remaining_percent : null,
      resetsAt: pick(w?.resets_at) ?? null,
    },
    { headers },
  );
}

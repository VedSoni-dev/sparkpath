import { NextResponse, type NextRequest } from "next/server";
import { personKey } from "@/lib/server/publik-session";

/**
 * Account sync over publik kept files (publikhq.com/developers#files). One small JSON file per person, kept on
 * their publik account under PATH, so their progress follows them to any device they sign in on.
 * publik charges each upload once ($0.13 a GB, in 0.1 GB steps), so the browser saves rarely.
 */
const API = "https://publikhq.com/api/v1";
const PATH = "sparkpath/progress.json";
const MAX_BYTES = 256 * 1024;
const NO_STORE = { "cache-control": "no-store" };

type FileRow = { id: string; path?: string | null; status?: string; created_at?: number };

async function publik(key: string, path: string, init?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${key}`, ...(init?.body ? { "content-type": "application/json" } : {}) },
    signal: AbortSignal.timeout(20_000),
  });
  const body = await res.json().catch(() => null);
  return { res, body };
}

function fail(status: number, body: { error?: { type?: string; message?: string } } | null) {
  console.error("sync: publik answered", status, body?.error?.type ?? "");
  if (status === 402) return NextResponse.json({ error: "plan", message: body?.error?.message ?? "Your publik account has no credit left." }, { status: 402, headers: NO_STORE });
  if (status === 401 || status === 403) return NextResponse.json({ error: "sign_in" }, { status: 401, headers: NO_STORE });
  return NextResponse.json({ error: "unavailable", message: body?.error?.message ?? "publik storage is not reachable right now." }, { status: 503, headers: NO_STORE });
}

async function ours(key: string): Promise<{ files: FileRow[] } | { status: number; body: unknown }> {
  const { res, body } = await publik(key, "/files");
  if (!res.ok) return { status: res.status, body };
  const b = body as { data?: FileRow[]; files?: FileRow[] } | null;
  const rows = (b?.data ?? b?.files ?? []).filter((f) => f.path === PATH && f.status !== "deleted");
  return { files: rows.sort((a, z) => (z.created_at ?? 0) - (a.created_at ?? 0)) };
}

/** The person's saved snapshot, or null when they have none yet. */
export async function GET(req: NextRequest) {
  const key = personKey(req.cookies);
  if (!key) return NextResponse.json({ error: "sign_in" }, { status: 401, headers: NO_STORE });
  const list = await ours(key);
  if (!("files" in list)) return fail(list.status, list.body as never);
  for (const f of list.files) {
    const { res, body } = await publik(key, `/files/${encodeURIComponent(f.id)}`);
    const url = res.ok ? (body as { status?: string; download_url?: string } | null) : null;
    if (url?.status !== "ready" || !url.download_url) continue;
    const snap = await fetch(url.download_url, { signal: AbortSignal.timeout(20_000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (snap && typeof snap === "object") return NextResponse.json({ snapshot: snap }, { headers: NO_STORE });
  }
  return NextResponse.json({ snapshot: null }, { headers: NO_STORE });
}

/** Saves a new snapshot, then deletes the older copies. */
export async function PUT(req: NextRequest) {
  const key = personKey(req.cookies);
  if (!key) return NextResponse.json({ error: "sign_in" }, { status: 401, headers: NO_STORE });
  const text = await req.text();
  const bytes = Buffer.byteLength(text, "utf8");
  if (!bytes || bytes > MAX_BYTES) return NextResponse.json({ error: "too_big" }, { status: 413, headers: NO_STORE });
  try {
    JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400, headers: NO_STORE });
  }
  const before = await ours(key);

  const made = await publik(key, "/files", {
    method: "POST",
    body: JSON.stringify({ filename: "progress.json", content_type: "application/json", bytes, keep: true, path: PATH }),
  });
  const file = made.body as { id?: string; upload_url?: string } | null;
  if (!made.res.ok || !file?.id || !file.upload_url) return fail(made.res.status, made.body);

  // The upload URL is the permission: no publik header goes to that host.
  const put = await fetch(file.upload_url, { method: "PUT", headers: { "content-type": "application/json" }, body: text, signal: AbortSignal.timeout(20_000) }).catch(() => null);
  if (!put?.ok) return NextResponse.json({ error: "unavailable", message: "The upload didn't finish." }, { status: 503, headers: NO_STORE });

  // The first read that sees the whole file makes it ready (and charges it); a file left pending expires in 2 hours.
  const check = await publik(key, `/files/${encodeURIComponent(file.id)}`);
  if ((check.body as { status?: string } | null)?.status !== "ready") return NextResponse.json({ error: "unavailable", message: "publik hasn't confirmed the upload yet." }, { status: 503, headers: NO_STORE });

  if ("files" in before) {
    await Promise.all(before.files.filter((f) => f.id !== file.id).map((f) => publik(key, `/files/${encodeURIComponent(f.id)}`, { method: "DELETE" }).catch(() => null)));
  }
  return NextResponse.json({ ok: true, savedAt: Date.now() }, { headers: NO_STORE });
}

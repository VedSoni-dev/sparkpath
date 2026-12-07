import { del, get, list, put } from "@vercel/blob";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { courseBySlug } from "@/content/catalog";
import { lessonsFor } from "@/content/lessons/index";
import { gateEnabled, personKey } from "@/lib/server/publik-session";

/**
 * Live classes. A class and each of its members are small JSON files in a private Vercel Blob store:
 *   classes/{CODE}/meta.json        name, assigned courses, hash of the teacher's key
 *   classes/{CODE}/m/{memberId}.json first name, hash of the member's key, lessons done in assigned courses
 * The teacher's key and each member's key live only in their own browser storage (which syncs through their
 * publik account), and the server keeps only SHA-256 hashes. Only first names and lesson completion are stored.
 */
const NO_STORE = { "cache-control": "no-store" };
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_MEMBERS = 60;

type Meta = { name: string; assigned: string[]; owner: string; created: string };
type Member = { id: string; name: string; key: string; done: string[]; xp: number; joined: string; updated: string };

const hash = (s: string) => createHash("sha256").update(`sparkpath-class\n${s}`).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const token = () => randomBytes(24).toString("base64url");
const today = () => new Date().toISOString().slice(0, 10);
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });
const bad = (message: string, status = 400) => json({ error: message }, status);

const cleanCode = (v: unknown) => (typeof v === "string" ? v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) : "");
const cleanName = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max) : "");
const cleanId = (v: unknown) => (typeof v === "string" && /^[A-Za-z0-9_-]{8,40}$/.test(v) ? v : "");
const cleanCourses = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((s): s is string => typeof s === "string" && !!courseBySlug(s)))].slice(0, 40) : []);

async function readJson<T>(path: string): Promise<T | null> {
  const r = await get(path, { access: "private", useCache: false }).catch(() => null);
  if (!r || r.statusCode !== 200) return null;
  try {
    return JSON.parse(await new Response(r.stream).text()) as T;
  } catch {
    return null;
  }
}
const writeJson = (path: string, data: unknown) =>
  put(path, JSON.stringify(data), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json", cacheControlMaxAge: 60 });

const metaPath = (code: string) => `classes/${code}/meta.json`;
const memberPath = (code: string, id: string) => `classes/${code}/m/${id}.json`;

async function members(code: string): Promise<Member[]> {
  const { blobs } = await list({ prefix: `classes/${code}/m/`, limit: MAX_MEMBERS + 10 });
  const rows = await Promise.all(blobs.map((b) => readJson<Member>(b.pathname)));
  return rows.filter((m): m is Member => !!m);
}

async function ownerMeta(code: string, ownerKey: unknown): Promise<Meta | null> {
  if (!code || typeof ownerKey !== "string") return null;
  const meta = await readJson<Meta>(metaPath(code));
  return meta && same(meta.owner, hash(ownerKey)) ? meta : null;
}

/** Lesson IDs ("course/lesson") in the class's assigned courses, so nothing else about the learner is sent on. */
function assignedLessonIds(assigned: string[]) {
  return new Set(assigned.flatMap((c) => lessonsFor(c).map((l) => `${c}/${l.slug}`)));
}

/** Join page: what the class is called and what it covers. Knowing the code is enough to see this. */
export async function GET(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return bad("Live classes are not set up on this server.", 503);
  const code = cleanCode(req.nextUrl.searchParams.get("code"));
  if (code.length !== 6) return bad("That code doesn't look right. Codes have 6 letters and numbers.");
  const meta = await readJson<Meta>(metaPath(code));
  if (!meta) return bad("No class has that code. Check it with your teacher.", 404);
  return json({ code, name: meta.name, assigned: meta.assigned });
}

export async function POST(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return bad("Live classes are not set up on this server.", 503);
  if (gateEnabled() && !personKey(req.cookies)) return bad("Sign in first.", 401);
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body.action !== "string") return bad("Bad request.");
  const code = cleanCode(body.code);

  try {
    switch (body.action) {
      case "create": {
        const name = cleanName(body.name, 40);
        if (!name) return bad("Give the class a name.");
        let fresh = "";
        for (let i = 0; i < 6 && !fresh; i++) {
          const c = Array.from(randomBytes(6), (b) => CODE_CHARS[b % 32]).join("");
          if (!(await readJson<Meta>(metaPath(c)))) fresh = c;
        }
        if (!fresh) return bad("Couldn't make a code. Try again.", 503);
        const ownerKey = token();
        const meta: Meta = { name, assigned: cleanCourses(body.assigned), owner: hash(ownerKey), created: today() };
        await writeJson(metaPath(fresh), meta);
        return json({ code: fresh, ownerKey, name: meta.name, assigned: meta.assigned, created: meta.created });
      }

      case "update": {
        const meta = await ownerMeta(code, body.ownerKey);
        if (!meta) return bad("This class can't be changed from here.", 403);
        const next: Meta = { ...meta, name: cleanName(body.name, 40) || meta.name, assigned: Array.isArray(body.assigned) ? cleanCourses(body.assigned) : meta.assigned };
        await writeJson(metaPath(code), next);
        return json({ ok: true });
      }

      case "roster": {
        const meta = await ownerMeta(code, body.ownerKey);
        if (!meta) return bad("This class can't be opened from here.", 403);
        const rows = (await members(code))
          .map(({ id, name, done, xp, joined, updated }) => ({ id, name, done, xp, joined, updated }))
          .sort((a, z) => a.name.localeCompare(z.name));
        return json({ name: meta.name, assigned: meta.assigned, members: rows });
      }

      case "remove": {
        const meta = await ownerMeta(code, body.ownerKey);
        const id = cleanId(body.memberId);
        if (!meta || !id) return bad("Couldn't remove that learner.", 403);
        await del(memberPath(code, id));
        return json({ ok: true });
      }

      case "delete": {
        const meta = await ownerMeta(code, body.ownerKey);
        if (!meta) return bad("This class can't be deleted from here.", 403);
        const { blobs } = await list({ prefix: `classes/${code}/`, limit: 1000 });
        if (blobs.length) await del(blobs.map((b) => b.pathname));
        return json({ ok: true });
      }

      case "join": {
        const name = cleanName(body.name, 20);
        if (!name) return bad("Type your first name.");
        const meta = await readJson<Meta>(metaPath(code));
        if (!meta) return bad("No class has that code. Check it with your teacher.", 404);
        const { blobs } = await list({ prefix: `classes/${code}/m/`, limit: MAX_MEMBERS + 1 });
        if (blobs.length >= MAX_MEMBERS) return bad("This class is full. Ask your teacher.", 409);
        const id = randomBytes(9).toString("base64url");
        const memberKey = token();
        const m: Member = { id, name, key: hash(memberKey), done: [], xp: 0, joined: today(), updated: today() };
        await writeJson(memberPath(code, id), m);
        return json({ code, memberId: id, memberKey, className: meta.name, assigned: meta.assigned });
      }

      case "report": {
        const id = cleanId(body.memberId);
        if (!id || typeof body.memberKey !== "string") return bad("Bad request.");
        const [meta, m] = await Promise.all([readJson<Meta>(metaPath(code)), readJson<Member>(memberPath(code, id))]);
        if (!meta) return json({ gone: true }, 404);
        if (!m) return json({ gone: true, removed: true }, 404);
        if (!same(m.key, hash(body.memberKey))) return bad("Not your seat in this class.", 403);
        const allowed = assignedLessonIds(meta.assigned);
        const done = Array.isArray(body.done) ? [...new Set(body.done.filter((d): d is string => typeof d === "string" && allowed.has(d)))] : [];
        const xp = Math.max(0, Math.min(1e7, Math.floor(Number(body.xp) || 0)));
        await writeJson(memberPath(code, id), { ...m, done, xp, updated: today() });
        return json({ ok: true, className: meta.name, assigned: meta.assigned });
      }

      case "leave": {
        const id = cleanId(body.memberId);
        const m = id ? await readJson<Member>(memberPath(code, id)) : null;
        if (m && typeof body.memberKey === "string" && same(m.key, hash(body.memberKey))) await del(memberPath(code, id));
        return json({ ok: true });
      }
    }
    return bad("Unknown action.");
  } catch (e) {
    console.error("class:", body.action, e instanceof Error ? e.name : "error");
    return bad("Class storage isn't reachable right now. Try again in a minute.", 503);
  }
}

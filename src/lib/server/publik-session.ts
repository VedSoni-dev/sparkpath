import { AsyncLocalStorage } from "node:async_hooks";
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from "node:crypto";
import { useStore as bindStore, type PublikUser } from "./publik.server";

/**
 * Sparkpath has no accounts of its own, so each browser gets an anonymous ID (cookie sp_uid) and that ID is the
 * "user ID" the publik module signs in. The module's record for that person (install ID, publik key, claim state)
 * lives in an httpOnly cookie sealed with AES-256-GCM under PUBLIK_INSTALL_SECRET, so it survives serverless cold
 * starts without a database, and the browser can't read the key. Each request runs inside AsyncLocalStorage so
 * concurrent requests never share a record.
 */
export const UID_COOKIE = "sp_uid";
export const REC_COOKIE = "sp_pub";
const YEAR = 60 * 60 * 24 * 365;

type Ctx = { rec: PublikUser | null; dirty: boolean };
const als = new AsyncLocalStorage<Ctx>();
bindStore({
  get: async () => {
    const c = als.getStore();
    return c?.rec ? { ...c.rec } : null;
  },
  set: async (_id, u) => {
    const c = als.getStore();
    if (c) Object.assign(c, { rec: { ...u }, dirty: true });
  },
  delete: async () => {
    const c = als.getStore();
    if (c) Object.assign(c, { rec: null, dirty: true });
  },
});

const cipherKey = () => createHash("sha256").update(`sparkpath-session\n${process.env.PUBLIK_INSTALL_SECRET ?? ""}`).digest();

function seal(u: unknown): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", cipherKey(), iv);
  const body = Buffer.concat([c.update(JSON.stringify(u), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString("base64url");
}
function unseal<T = PublikUser>(v: string | undefined): T | null {
  if (!v) return null;
  try {
    const b = Buffer.from(v, "base64url");
    const d = createDecipheriv("aes-256-gcm", cipherKey(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8")) as T;
  } catch {
    return null;
  }
}

export const gateEnabled = () => !!process.env.PUBLIK_APP_TOKEN && (process.env.PUBLIK_INSTALL_SECRET ?? "").length >= 32;

type CookieReader = { get(name: string): { value: string } | undefined };
type CookieWriter = { set(name: string, value: string, opts: Record<string, unknown>): unknown; delete(name: string): unknown };

/** Runs `fn` for this browser's user ID with the module's store bound to its cookie record. */
export async function withPublik<T>(read: CookieReader, fn: (userId: string) => Promise<T>) {
  const existing = read.get(UID_COOKIE)?.value;
  const userId = existing && /^[0-9a-f-]{36}$/.test(existing) ? existing : randomUUID();
  const ctx: Ctx = { rec: unseal(read.get(REC_COOKIE)?.value), dirty: false };
  const result = await als.run(ctx, () => fn(userId));
  const apply = (out: CookieWriter) => {
    const opts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: YEAR };
    if (userId !== existing) out.set(UID_COOKIE, userId, opts);
    if (ctx.dirty) {
      if (ctx.rec) out.set(REC_COOKIE, seal(ctx.rec), opts);
      else out.delete(REC_COOKIE);
    }
  };
  return { result, apply };
}

/**
 * Bring your own key (for now): a person can paste their own publik API key instead of signing in. It is kept
 * in its own httpOnly cookie, sealed like the record, so the browser never reads it back.
 */
export const KEY_COOKIE = "sp_key";
export const KEY_SHAPE = /^pk_[A-Za-z0-9_-]{16,200}$/;

export function ownKey(read: CookieReader): string | null {
  const k = unseal<{ k?: unknown }>(read.get(KEY_COOKIE)?.value)?.k;
  return typeof k === "string" && KEY_SHAPE.test(k) ? k : null;
}

export function setOwnKey(out: CookieWriter, key: string) {
  out.set(KEY_COOKIE, seal({ k: key }), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: YEAR });
}

/** The person's publik key for a server-side AI call (signed in, else their own pasted key), or null. Never send it to the browser. */
export function personKey(read: CookieReader): string | null {
  const rec = unseal(read.get(REC_COOKIE)?.value);
  return rec?.claimed ? rec.key : ownKey(read);
}

/** True when this browser's sealed record says the person signed in with publik (no network call). */
export function signedIn(read: CookieReader): boolean {
  return !!unseal(read.get(REC_COOKIE)?.value)?.claimed;
}

/** Sign out: forget this browser's ID and record. The next sign-in starts a fresh install. */
export function signOut(out: CookieWriter) {
  out.delete(REC_COOKIE);
  out.delete(UID_COOKIE);
  out.delete(KEY_COOKIE);
}

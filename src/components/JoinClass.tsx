"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { courseBySlug } from "@/content/catalog";
import { classApi, classInfo, leaveClass, reportClasses } from "@/lib/classes";
import { setProfile } from "@/lib/progress";
import { seatStore, type Seat } from "@/lib/store";
import { Sparky } from "./Sparky";

const clean = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

export function JoinClass() {
  const sp = useSearchParams();
  const { seats } = seatStore.use();
  const [code, setCode] = useState(clean(sp.get("code") ?? ""));
  const [info, setInfo] = useState<{ code: string; name: string; assigned: string[] } | null>(null);
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [joined, setJoined] = useState<Seat | null>(null);

  const look = async (c: string) => {
    setErr("");
    setBusy(true);
    try {
      setInfo(await classInfo(c));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  useEffect(() => {
    const c = clean(sp.get("code") ?? "");
    if (c.length !== 6) return;
    const t = setTimeout(() => void look(c), 0);
    return () => clearTimeout(t);
  }, [sp]);

  if (joined) {
    const first = courseBySlug(joined.assigned[0] ?? "");
    return (
      <div className="panel" style={{ padding: 24, textAlign: "center", display: "grid", gap: 12, justifyItems: "center" }}>
        <Sparky mood="cheer" size={90} />
        <h1 style={{ fontSize: 28 }}>Welcome to {joined.className}, {joined.name}!</h1>
        <p className="lead">Your class path is ready. Your teacher will see which lessons you finish.</p>
        {first ? <Link className="btn go" href={`/learn/${first.slug}`}>Start {first.title}</Link> : <Link className="btn go" href="/learn">Go to courses</Link>}
      </div>
    );
  }

  const already = info && seats.find((s) => s.code === info.code);
  const courses = (info?.assigned ?? []).map(courseBySlug).filter((c) => !!c);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      {!info ? (
        <form className="panel" style={{ padding: 24, display: "grid", gap: 12 }} onSubmit={(e) => { e.preventDefault(); if (code.length === 6) void look(code); }}>
          <span className="eyebrow">Join a class</span>
          <h1 style={{ fontSize: 28 }}>Type your class code</h1>
          <p className="sub" style={{ margin: 0 }}>Your teacher has a code with 6 letters and numbers.</p>
          <input
            className="field"
            value={code}
            onChange={(e) => setCode(clean(e.target.value))}
            placeholder="ABC123"
            aria-label="Class code"
            autoComplete="off"
            style={{ font: "900 28px ui-monospace, Menlo, monospace", letterSpacing: ".2em", textAlign: "center" }}
          />
          <button className="btn go" disabled={code.length !== 6 || busy}>{busy ? "Looking…" : "Find my class"}</button>
          {err && <p className="note" role="alert">{err}</p>}
        </form>
      ) : already ? (
        <div className="panel" style={{ padding: 24, display: "grid", gap: 12 }}>
          <span className="eyebrow">Class {info.code}</span>
          <h1 style={{ fontSize: 28 }}>You&apos;re already in {info.name}</h1>
          <p className="sub" style={{ margin: 0 }}>You joined as {already.name}.</p>
          {courses[0] && <Link className="btn go" style={{ justifySelf: "start" }} href={`/learn/${courses[0].slug}`}>Continue {courses[0].title}</Link>}
        </div>
      ) : (
        <form
          className="panel"
          style={{ padding: 24, display: "grid", gap: 12 }}
          onSubmit={async (e) => {
            e.preventDefault();
            if (!name.trim() || busy) return;
            setBusy(true);
            setErr("");
            try {
              const r = await classApi<{ code: string; memberId: string; memberKey: string; className: string; assigned: string[] }>("join", { code: info.code, name: name.trim() });
              const seat: Seat = { code: r.code, memberId: r.memberId, memberKey: r.memberKey, name: name.trim(), className: r.className, assigned: r.assigned };
              seatStore.set((v) => ({ seats: [...v.seats.filter((s) => s.code !== seat.code), seat] }));
              setProfile({ role: `Class: ${r.className}`, path: r.assigned });
              void reportClasses(true);
              setJoined(seat);
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <span className="eyebrow">Join class {info.code}</span>
          <h1 style={{ fontSize: 28 }}>{info.name}</h1>
          <p className="sub" style={{ margin: 0 }}>Your teacher picked: {courses.map((c) => c.title).join(", ") || "courses coming soon"}</p>
          <label className="lab">
            Your first name only
            <input className="field" value={name} onChange={(e) => setName(e.target.value.slice(0, 20))} autoComplete="off" />
          </label>
          <p className="sub" style={{ margin: 0 }}>Your teacher will see your first name and which of these lessons you finish. Nothing else.</p>
          <div className="row">
            <button className="btn go" disabled={!name.trim() || busy}>{busy ? "Joining…" : "Join"}</button>
            <button type="button" className="btn" onClick={() => { setInfo(null); setErr(""); }}>Different code</button>
          </div>
          {err && <p className="note" role="alert">{err}</p>}
        </form>
      )}

      {!!seats.length && (
        <div className="panel" style={{ padding: 0 }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)" }}><b>My classes</b></div>
          <table className="t">
            <tbody>
              {seats.map((s) => (
                <tr key={s.code}>
                  <td><b>{s.className}</b><span className="sub" style={{ display: "block" }}>as {s.name} · code {s.code}</span></td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn small" onClick={() => confirm(`Leave ${s.className}? Your teacher will stop seeing your progress.`) && void leaveClass(s)}>Leave</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

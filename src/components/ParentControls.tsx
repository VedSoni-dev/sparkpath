"use client";

import Link from "next/link";
import { useState } from "react";
import { parentStore, type ParentSettings } from "@/lib/store";

export function ParentControls() {
  const s = parentStore.use();
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const locked = !!s.pin && !unlocked;
  const set = <K extends keyof ParentSettings>(k: K, v: ParentSettings[K]) => parentStore.set((x) => ({ ...x, [k]: v }));

  if (locked)
    return (
      <form className="panel" style={{ padding: 24, maxWidth: 420, display: "grid", gap: 10 }} onSubmit={(e) => { e.preventDefault(); if (pin === s.pin) setUnlocked(true); }}>
        <b>Enter your parent PIN</b>
        <input className="field" type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} aria-label="PIN" />
        <button className="btn go">Unlock</button>
      </form>
    );

  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", alignItems: "start" }}>
      <div className="panel" style={{ padding: "6px 20px" }}>
        <Toggle label="Live AI chat in kids lessons" hint="Off: chat steps are skipped and kids do the other activities." checked={s.liveChat} onChange={(v) => set("liveChat", v)} />
        <Toggle label="Picture Maker" hint="Off: picture steps are skipped." checked={s.pictures} onChange={(v) => set("pictures", v)} />
        <div className="toggle">
          <span><b>Daily time limit</b><span className="sub" style={{ display: "block" }}>A friendly reminder to take a break.</span></span>
          <select className="field" style={{ width: 130 }} value={s.minutes} onChange={(e) => set("minutes", Number(e.target.value))} aria-label="Daily time limit">
            <option value={0}>No limit</option><option value={15}>15 min</option><option value={30}>30 min</option><option value={45}>45 min</option><option value={60}>60 min</option>
          </select>
        </div>
        <div className="toggle" style={{ borderBottom: 0 }}>
          <span><b>Age band on the home page</b><span className="sub" style={{ display: "block" }}>Shows only that band&apos;s world map.</span></span>
          <select className="field" style={{ width: 150 }} value={s.band} onChange={(e) => set("band", e.target.value as ParentSettings["band"])} aria-label="Age band">
            <option value="all">All kids bands</option><option value="sprouts">Sprouts 5–7</option><option value="explorers">Explorers 8–10</option><option value="makers">Makers 11–13</option>
          </select>
        </div>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        <div className="panel" style={{ padding: 20, display: "grid", gap: 10 }}>
          <b>Parent PIN</b>
          <p className="sub" style={{ margin: 0 }}>{s.pin ? "A PIN protects these settings." : "Add a PIN so only you can change these settings."}</p>
          <PinForm current={s.pin} onSave={(p) => set("pin", p)} />
        </div>
        <div className="info">
          <b>How we keep kids safe</b>
          <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
            <li>The kids chat buddy has strict rules: short, kind, age-appropriate answers.</li>
            <li>Names, emails, phone numbers and addresses are removed before anything is sent to the AI.</li>
            <li>Picture prompts are checked twice: a word list, then an AI safety check.</li>
            <li>Lessons never ask children for personal information.</li>
          </ul>
          <p style={{ margin: "8px 0 0" }}>Want to learn alongside them? Try <Link href="/learn/parents-guide-to-ai">A parent&apos;s guide to AI</Link>.</p>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="toggle">
      <span><b>{label}</b><span className="sub" style={{ display: "block" }}>{hint}</span></span>
      <input type="checkbox" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

function PinForm({ current, onSave }: { current: string; onSave: (p: string) => void }) {
  const [v, setV] = useState("");
  return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (/^\d{4}$/.test(v)) { onSave(v); setV(""); } }}>
      <input className="field" style={{ width: 140 }} type="password" inputMode="numeric" maxLength={4} value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, ""))} placeholder="4 digits" aria-label="New PIN" />
      <button className="btn" disabled={v.length !== 4}>{current ? "Change PIN" : "Set PIN"}</button>
      {current && <button type="button" className="btn ghost" onClick={() => onSave("")}>Remove</button>}
    </form>
  );
}

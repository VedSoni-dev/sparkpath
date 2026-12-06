"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { courseBySlug } from "@/content/catalog";
import { setProfile } from "@/lib/progress";
import { Sparky } from "./Sparky";

export function JoinClass() {
  const sp = useSearchParams();
  const className = sp.get("n") ?? "";
  const courses = (sp.get("c") ?? "").split(",").map(courseBySlug).filter((c) => !!c);
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  if (!courses.length)
    return (
      <div className="panel" style={{ padding: 24 }}>
        <h1 style={{ fontSize: 28 }}>Join a class</h1>
        <p className="lead" style={{ marginTop: 8 }}>Ask your teacher for the full join link. It has the class&apos;s courses inside it.</p>
      </div>
    );
  if (joined)
    return (
      <div className="panel" style={{ padding: 24, textAlign: "center", display: "grid", gap: 12, justifyItems: "center" }}>
        <Sparky mood="cheer" size={90} />
        <h1 style={{ fontSize: 28 }}>Welcome, {name}!</h1>
        <p className="lead">Your class path is ready.</p>
        <Link className="btn go" href={`/learn/${courses[0].slug}`}>Start {courses[0].title}</Link>
      </div>
    );
  return (
    <form className="panel" style={{ padding: 24, display: "grid", gap: 12 }} onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; setProfile({ role: `Class: ${className || sp.get("code")}`, path: courses.map((c) => c.slug) }); setJoined(true); }}>
      <span className="eyebrow">Join class {sp.get("code")}</span>
      <h1 style={{ fontSize: 28 }}>{className || "Your class"}</h1>
      <p className="sub" style={{ margin: 0 }}>Your teacher picked: {courses.map((c) => c.title).join(", ")}</p>
      <label className="lab">
        Your first name only
        <input className="field" value={name} onChange={(e) => setName(e.target.value.slice(0, 20))} autoComplete="off" />
      </label>
      <button className="btn go" disabled={!name.trim()}>Join</button>
    </form>
  );
}

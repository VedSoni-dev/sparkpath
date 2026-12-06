"use client";

import Link from "next/link";
import { useState } from "react";
import { COURSES, courseBySlug } from "@/content/catalog";
import { lessonFor, lessonId, lessonsFor } from "@/content/lessons/index";
import { resetProgress, useProgress } from "@/lib/progress";
import { Sparky } from "@/components/Sparky";

export default function MePage() {
  const p = useProgress();
  const [confirm, setConfirm] = useState(false);
  const [cert, setCert] = useState<string | null>(null);
  const [name, setName] = useState("");
  const done = Object.entries(p.done)
    .map(([id, day]) => {
      const [c, l] = id.split("/");
      return { id, day, course: courseBySlug(c), lesson: lessonFor(c, l) };
    })
    .filter((x) => x.course && x.lesson)
    .sort((a, b) => b.day.localeCompare(a.day));
  const started = COURSES.map((c) => {
    const ls = lessonsFor(c.slug);
    const n = ls.filter((l) => p.done[lessonId(c.slug, l.slug)]).length;
    return { c, n, total: ls.length };
  }).filter((x) => x.n > 0);
  const finished = started.filter((x) => x.total > 0 && x.n === x.total);
  const certCourse = cert ? courseBySlug(cert) : null;

  return (
    <main>
      <section className="band phead no-print">
        <div className="wrap row" style={{ gap: 18 }}>
          <Sparky mood={p.xp ? "cheer" : "happy"} size={76} />
          <div>
            <h1>My progress</h1>
            <p className="lead" style={{ marginTop: 6 }}>
              {p.profile ? `Your path: ${p.profile.role}. ` : "No path yet. "}
              <Link href="/start">{p.profile ? "Change path" : "Find my path"}</Link>
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="grid no-print" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
            {[["XP", p.xp], ["Day streak", p.streak.count], ["Badges", p.badges.length], ["Lessons done", done.length], ["Certificates", finished.length]].map(([label, n]) => (
              <div key={label as string} className="panel" style={{ padding: 16 }}>
                <span style={{ font: "900 32px var(--display)", color: "var(--navy)" }}>{n}</span>
                <span className="sub" style={{ display: "block" }}>{label}</span>
              </div>
            ))}
          </div>

          {certCourse && (
            <div style={{ marginTop: 28 }}>
              <div className="row no-print" style={{ marginBottom: 12 }}>
                <input className="field" style={{ maxWidth: 280 }} value={name} onChange={(e) => setName(e.target.value)} placeholder="Name to print on it" aria-label="Name for the certificate" />
                <button className="btn go" onClick={() => window.print()}>Print or save as PDF</button>
                <button className="btn" onClick={() => setCert(null)}>Close</button>
              </div>
              <div className="cert">
                <span className="eyebrow">Certificate of completion</span>
                <h2>{name.trim() || "Your name"}</h2>
                <p style={{ margin: 0 }}>finished every lesson in</p>
                <h3 style={{ fontSize: 24 }}>{certCourse.title}</h3>
                <p className="sub" style={{ margin: 0 }}>{certCourse.units.length} units · Sparkpath · {new Date().toLocaleDateString()}</p>
                <Sparky size={60} mood="cheer" />
              </div>
            </div>
          )}

          <div className="no-print">
            <h2 style={{ marginTop: 34 }}>Courses</h2>
            {started.length ? (
              <div className="grid" style={{ marginTop: 14 }}>
                {started.map(({ c, n, total }) => (
                  <div key={c.slug} className="ccard" style={{ ["--c" as string]: n === total ? "#00a60e" : "#1865f2" }}>
                    <Link href={`/learn/${c.slug}`} style={{ textDecoration: "none" }}><h3>{c.title}</h3></Link>
                    <span className="sub">{n} of {total} lessons</span>
                    <div className="bar" style={{ flex: "none" }}><i style={{ width: `${Math.round((n / total) * 100)}%` }} /></div>
                    {n === total ? <button className="btn small ok" style={{ marginTop: 6 }} onClick={() => { setCert(c.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}>View certificate</button> : <Link className="btn small" style={{ marginTop: 6 }} href={`/learn/${c.slug}`}>Continue</Link>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="lead" style={{ marginTop: 8 }}>Nothing started yet. <Link href="/learn">Browse courses</Link></p>
            )}

            <h2 style={{ marginTop: 34 }}>Badges</h2>
            {p.badges.length ? (
              <div className="row" style={{ marginTop: 14, gap: 14 }}>
                {p.badges.map((b) => <div key={b} className="badge sm">{b}</div>)}
              </div>
            ) : (
              <p className="lead" style={{ marginTop: 8 }}>Finish a lesson to earn your first badge.</p>
            )}

            <h2 style={{ marginTop: 34 }}>Recent lessons</h2>
            {done.length ? (
              <table className="t" style={{ marginTop: 10 }}>
                <tbody>
                  {done.slice(0, 20).map((d) => (
                    <tr key={d.id}>
                      <td><Link href={`/play/${d.id}`}>{d.lesson!.title}</Link></td>
                      <td className="sub">{d.course!.title}</td>
                      <td className="sub">{d.day}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="lead" style={{ marginTop: 8 }}>Nothing yet.</p>
            )}
            <p className="sub" style={{ marginTop: 30 }}>Progress is saved in this browser. Accounts come with Sign in with publik.</p>
            {confirm ? (
              <div className="row">
                <span>Erase all XP, badges and progress?</span>
                <button className="btn small danger" onClick={() => { resetProgress(); setConfirm(false); }}>Yes, erase</button>
                <button className="btn small" onClick={() => setConfirm(false)}>Keep it</button>
              </div>
            ) : (
              <button className="btn small ghost" onClick={() => setConfirm(true)}>Reset progress</button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

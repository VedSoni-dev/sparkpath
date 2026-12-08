"use client";

import Link from "next/link";
import type { Course, Step } from "@/lib/types";
import { lessonId, lessonsFor } from "@/content/lessons/index";
import { useProgress } from "@/lib/progress";
import { LEVELS, courseMastery, levelInfo, levelOf, nextBar, type Level } from "@/lib/mastery";

const KIND: Partial<Record<Step["type"], string>> = {
  chat: "Live chat", makeover: "Prompt makeover", compare: "Side by side", picture: "Picture Maker", sort: "Sorting game",
  tokens: "Token slicer", mission: "Lab mission", maze: "Robot maze", quiz: "Quiz", build: "Game Studio build", project: "Make it, part by part",
};

function Check() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Play() {
  return <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M4 2.5v9l7.5-4.5z" fill="currentColor" /></svg>;
}

export function CourseSidebar({ course }: { course: Course }) {
  const p = useProgress();
  const lessons = lessonsFor(course.slug);
  return (
    <aside className="side" aria-label="Units">
      <h4>Course contents</h4>
      <ol>
        {course.units.map((u, i) => {
          const l = lessons.find((x) => x.unit === i);
          const done = l && p.done[lessonId(course.slug, l.slug)];
          return (
            <li key={u}>
              <a href={`#unit-${i + 1}`}>
                <span className={`num${done ? " done" : ""}`}>{done ? "✓" : i + 1}</span>
                <span style={{ color: l ? "var(--ink)" : "var(--mute)" }}>{u}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

export function CourseMeter({ course }: { course: Course }) {
  const p = useProgress();
  const lessons = lessonsFor(course.slug);
  const ids = lessons.map((l) => lessonId(course.slug, l.slug));
  const pct = courseMastery(p, ids);
  return (
    <div className="mastery">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <b>Course mastery: {pct}%</b>
        <span className="sub">{lessons.filter((l) => p.done[lessonId(course.slug, l.slug)]).length} of {lessons.length || course.units.length} lessons done</span>
      </div>
      <ol className="squares" aria-label="Lesson levels">
        {course.units.map((u, i) => {
          const l = lessons.find((x) => x.unit === i);
          const lv: Level = l ? levelOf(p, lessonId(course.slug, l.slug)) : "new";
          return (
            <li key={u} className={`sq lvl-${lv}${l ? "" : " soon"}${l?.slug === "capstone" ? " cap" : ""}`} title={`${u}: ${l ? levelInfo(lv).label : "Coming soon"}`}>
              <span className="sr-only">{u}: {l ? levelInfo(lv).label : "Coming soon"}</span>
            </li>
          );
        })}
      </ol>
      <ul className="levels-key" aria-hidden>
        {LEVELS.filter((x) => x.id !== "new").map((x) => (
          <li key={x.id}><i className={`sq lvl-${x.id}`} />{x.label}</li>
        ))}
      </ul>
    </div>
  );
}

export function CourseUnits({ course }: { course: Course; color?: string }) {
  const p = useProgress();
  const lessons = lessonsFor(course.slug);
  const upNext = lessons.find((l) => !["proficient", "mastered"].includes(levelOf(p, lessonId(course.slug, l.slug))));
  return (
    <div>
      {course.units.map((u, i) => {
        const l = lessons.find((x) => x.unit === i);
        const done = l && p.done[lessonId(course.slug, l.slug)];
        const lv: Level = l ? levelOf(p, lessonId(course.slug, l.slug)) : "new";
        const isNext = !!l && l === upNext;
        const final = l?.slug === "capstone";
        const kinds = l ? [...(final ? [] : ["Worked examples"]), ...new Set(l.steps.map((s) => KIND[s.type]).filter(Boolean))] : [];
        return (
          <section key={u} id={`unit-${i + 1}`} className={`unit${final ? " final" : ""}${isNext ? " next" : ""}`}>
            <div className="head">
              <div>
                <span className="eyebrow">{isNext ? "Up next for you" : final ? "Final project" : `Unit ${i + 1}`}</span>
                <h3 style={{ marginTop: 2 }}>{u}</h3>
              </div>
              {l && (
                <Link className={`btn small ${isNext ? "route" : done ? "" : "go"}`} href={`/play/${course.slug}/${l.slug}`}>
                  {done ? "Practice again" : "Start"}
                </Link>
              )}
            </div>
            {l ? (
              <Link className="les" href={`/play/${course.slug}/${l.slug}`}>
                <span className={`ico${done ? " done" : ""}`}>{done ? <Check /> : <Play />}</span>
                <span style={{ display: "grid" }}>
                  <b>{l.title}</b>
                  <span className="sub">
                    {l.minutes} min{kinds.length ? ` · ${kinds.join(", ")}` : ""}
                  </span>
                </span>
                <span className={`lvl lvl-${lv}`}>{levelInfo(lv).label}</span>
              </Link>
            ) : (
              <span className="sub">Lesson coming soon.</span>
            )}
            {isNext && l && lv !== "mastered" && (
              <p className="sub next-bar">{nextBar(lv, p.scores?.[lessonId(course.slug, l.slug)]?.total)}</p>
            )}
          </section>
        );
      })}
    </div>
  );
}

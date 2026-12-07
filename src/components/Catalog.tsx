"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BANDS, COURSES, ROLES, SUBJECTS } from "@/content/catalog";
import { CourseCard } from "./CourseCard";

/** Reads ?s=<subject> so links like /learn?s=kids open pre-filtered. */
export function CatalogFromURL() {
  const sp = useSearchParams();
  const s = sp.get("s") ?? "all";
  const q = sp.get("q") ?? "";
  return <Catalog key={s + q} initial={s} initialQ={q} />;
}

export function Catalog({ initial, initialQ = "" }: { initial: string; initialQ?: string }) {
  const [s, setS] = useState(SUBJECTS.some((x) => x.id === initial) ? initial : "all");
  const [q, setQ] = useState(initialQ);
  const match = (text: string) => !q.trim() || text.toLowerCase().includes(q.trim().toLowerCase());
  const shown = COURSES.filter((c) => (s === "all" || c.subject === s) && match(`${c.title} ${c.units.join(" ")} ${c.widget} ${c.level}`));
  // Kids courses come last for everyone else; kids mode links straight to ?s=kids.
  const subjects = [...SUBJECTS.filter((x) => x.id !== "kids"), ...SUBJECTS.filter((x) => x.id === "kids")].filter((x) => shown.some((c) => c.subject === x.id));

  return (
    <>
      <div className="row" style={{ margin: "18px 0" }}>
        <input className="field" style={{ maxWidth: 380 }} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: pictures, MCP, email, safety…" aria-label="Search courses" />
      </div>
      <div className="chips" role="group" aria-label="Filter by subject">
        {[{ id: "all", name: "All" }, ...SUBJECTS.filter((x) => x.id !== "kids"), ...SUBJECTS.filter((x) => x.id === "kids")].map((x) => (
          <button key={x.id} className="btn small" aria-pressed={s === x.id} onClick={() => setS(x.id)}>
            {x.name}
          </button>
        ))}
      </div>

      {subjects.map((sub) => (
        <section key={sub.id} style={{ marginTop: 34 }}>
          <h2 className="row" style={{ gap: 12 }}>
            {sub.name}
          </h2>
          <p className="sub" style={{ marginTop: 4 }}>{sub.who}</p>
          {sub.id === "kids" ? (
            BANDS.map((b) => {
              const list = shown.filter((c) => c.band === b.id);
              if (!list.length) return null;
              return (
                <div key={b.id} style={{ marginTop: 18 }}>
                  <h3>
                    {b.name} <span className="sub">· {b.ages}</span>
                  </h3>
                  <div className="grid" style={{ marginTop: 10 }}>
                    {list.map((c) => <CourseCard key={c.slug} course={c} />)}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="grid" style={{ marginTop: 14 }}>
              {shown.filter((c) => c.subject === sub.id).map((c) => <CourseCard key={c.slug} course={c} />)}
            </div>
          )}
          {sub.id === "work" && (
            <>
              <h3 style={{ marginTop: 22 }}>Role tracks</h3>
              <p className="sub" style={{ margin: "4px 0 10px" }}>Each role track is practised inside the <Link href="/labs/office">Acme Co. Office Sim</Link>.</p>
              <div className="grid">
                {ROLES.filter(([r, d]) => match(r + d)).map(([r, d]) => (
                  <div key={r} className="ccard" style={{ ["--c" as string]: sub.color }}>
                    <h3>{r}</h3>
                    <span className="sub">{d}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      ))}
      {!subjects.length && <p className="lead" style={{ marginTop: 30 }}>No courses match that. Try &ldquo;picture&rdquo;, &ldquo;agent&rdquo; or &ldquo;email&rdquo;.</p>}
    </>
  );
}

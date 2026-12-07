import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Catalog, CatalogFromURL } from "@/components/Catalog";
import { COURSES } from "@/content/catalog";

export const metadata: Metadata = { title: "All courses", description: "108 courses on using AI: fluency, work, creativity, coding agents, agent engineering, AI in your field, game making and kids courses.", alternates: { canonical: "/learn" } };

export default function LearnPage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>All courses</h1>
          <p className="lead" style={{ marginTop: 8 }}>
            {COURSES.length} courses, from your first prompt to agents in production. Jump into anything, or let <Link href="/start">Find a path</Link> pick for you.
          </p>
        </div>
      </section>
      <div className="band wrap" style={{ paddingTop: 8 }}>
        <Suspense fallback={<Catalog initial="all" />}>
          <CatalogFromURL />
        </Suspense>
      </div>
    </main>
  );
}

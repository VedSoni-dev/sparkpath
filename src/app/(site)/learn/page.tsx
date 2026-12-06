import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Catalog, CatalogFromURL } from "@/components/Catalog";
import { COURSES } from "@/content/catalog";

export const metadata: Metadata = { title: "All courses" };

export default function LearnPage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>All courses</h1>
          <p className="lead" style={{ marginTop: 8 }}>
            {COURSES.length} courses from age 5 to the office. Jump into anything, or let <Link href="/start">For You</Link> pick a path.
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

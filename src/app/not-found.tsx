import Link from "next/link";
import type { Metadata } from "next";
import { TopNav } from "@/components/TopNav";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <TopNav />
      <main className="band" style={{ minHeight: "60vh" }}>
        <div className="wrap" style={{ maxWidth: 640 }}>
          <p className="eyebrow">Error 404</p>
          <h1 style={{ marginTop: 8 }}>This page is off the map</h1>
          <p className="lead" style={{ marginTop: 12 }}>The link may be old, or the course may have moved. Everything Sparkpath has is one of these three places.</p>
          <div className="row" style={{ marginTop: 20 }}>
            <Link className="btn go" href="/learn">Browse courses</Link>
            <Link className="btn" href="/studio">Open Game Studio</Link>
            <Link className="btn ghost" href="/">Go home</Link>
          </div>
        </div>
      </main>
    </>
  );
}

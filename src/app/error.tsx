"use client";

import Link from "next/link";

/** Shown when a page throws. No error details reach the visitor; the digest lets us find it in the logs. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="band" style={{ minHeight: "60vh" }}>
      <div className="wrap" style={{ maxWidth: 640 }}>
        <p className="eyebrow">Something broke</p>
        <h1 style={{ marginTop: 8 }}>This page hit an error</h1>
        <p className="lead" style={{ marginTop: 12 }}>Your progress is saved. Try loading the page again; if it keeps happening, tell us on GitHub and include the code below.</p>
        {error.digest && <p className="sub">Error code: <code>{error.digest}</code></p>}
        <div className="row" style={{ marginTop: 20 }}>
          <button className="btn go" onClick={reset}>Try again</button>
          <Link className="btn" href="/">Go home</Link>
          <a className="btn ghost" href="https://github.com/VedSoni-dev/sparkpath/issues">Report it</a>
        </div>
      </div>
    </main>
  );
}

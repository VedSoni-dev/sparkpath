"use client";

/** Last resort when the root layout itself fails: plain HTML, no app styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 40, color: "#13242e" }}>
        <h1>Sparkpath hit an error</h1>
        <p>Your progress is saved. Try again in a moment.</p>
        <button onClick={reset} style={{ minHeight: 44, padding: "0 18px", fontSize: 16 }}>Try again</button>
      </body>
    </html>
  );
}

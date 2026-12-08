"use client";

import { useEffect, useRef } from "react";
import type { Toolbox as TB } from "@/lib/types";

/** The lesson's reading, kept to one side: open it when you want it, not before you're allowed to start. */
export function Toolbox({ box, kids, open, onClose }: { box: TB; kids: boolean; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="toolbox" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={kids ? "Help book" : "Toolbox"}>
      <div className="toolbox-in">
        <div className="toolbox-head">
          <h2>{kids ? "Help book" : "Toolbox"}</h2>
          <button className="btn small ghost" onClick={onClose} aria-label="Close">Close</button>
        </div>
        {!!box.cards.length && (
          <section>
            <h3>{kids ? "Ideas" : "The ideas"}</h3>
            {box.cards.map((c, i) => (
              <details key={i} open={i === 0}>
                <summary>{c.title}</summary>
                {c.body.map((p, j) => <p key={j}>{p}</p>)}
                {c.example?.map((e, j) => (
                  <div key={j} className="tb-ex"><b>{e.label}</b><p>{e.text}</p></div>
                ))}
              </details>
            ))}
          </section>
        )}
        {!!box.examples.length && (
          <section>
            <h3>{kids ? "See how it's done" : "Worked examples"}</h3>
            {box.examples.map((e, i) => (
              <details key={i}>
                <summary>{e.title} <span className="sub">· {e.context}</span></summary>
                <p>{e.setup}</p>
                <ol>{e.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
                <p><b>{kids ? "Remember: " : "Takeaway: "}</b>{e.takeaway}</p>
              </details>
            ))}
          </section>
        )}
        {!!box.points?.length && (
          <section>
            <h3>{kids ? "Remember" : "Key points"}</h3>
            <ul>{box.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        )}
        {!!box.vocab?.length && (
          <section>
            <h3>{kids ? "New words" : "Key terms"}</h3>
            <dl>{box.vocab.map((v) => <div key={v.term}><dt>{v.term}</dt><dd>{v.def}</dd></div>)}</dl>
          </section>
        )}
        {box.tryIt && (
          <section>
            <h3>{kids ? "Try it at home" : "Try it this week"}</h3>
            <p>{box.tryIt}</p>
          </section>
        )}
      </div>
    </dialog>
  );
}

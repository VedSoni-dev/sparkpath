"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/types";
import { Coach, type Report } from "./steps";

type Props<T extends Step["type"]> = { step: Extract<Step, { type: T }>; kids: boolean; report: Report };

/** "Today's lesson": a hook question, then what the learner will be able to do. */
export function GoalsStep({ step, kids, report }: Props<"goals">) {
  useEffect(() => report("good"), [report]);
  return (
    <div className="goals">
      <Coach mood="wave">
        <span className="eyebrow">{kids ? "Today's adventure" : "Today's lesson"}</span>
        <h2>{step.hook}</h2>
      </Coach>
      <div className="panel goals-box">
        <b>{kids ? "By the end, you can:" : "By the end of this lesson you will be able to:"}</b>
        <ol>
          {step.goals.map((g) => <li key={g}>{g}</li>)}
        </ol>
      </div>
    </div>
  );
}

/** A worked example, shown one step at a time like a teacher at the board. */
export function ExampleStep({ step, kids, report }: Props<"example">) {
  const [shown, setShown] = useState(0);
  const end = useRef<HTMLDivElement>(null);
  const done = shown >= step.steps.length;
  useEffect(() => {
    if (done) report("good");
    else report("pending", kids ? "Tap Next step to see how it works." : "Reveal each step to continue.");
  }, [done, kids, report]);
  useEffect(() => {
    if (shown > 0) end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [shown]);
  return (
    <div className="ex">
      <Coach mood={done ? "cheer" : "think"}>
        <span className="eyebrow">Worked example · {step.context}</span>
        <h2>{step.title}</h2>
      </Coach>
      <div className="panel ex-setup">{step.setup}</div>
      <ol className="ex-steps">
        {step.steps.slice(0, shown).map((s, i) => (
          <li key={i} className="pop-in">
            <span className="ex-n">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <div ref={end}>
        {done ? (
          <div className="ex-take pop-in">
            <b>{kids ? "Remember" : "Takeaway"}</b>
            <p>{step.takeaway}</p>
          </div>
        ) : (
          <button className="btn go" onClick={() => setShown((n) => n + 1)}>
            {shown === 0 ? "Show step 1" : `Next step (${shown + 1} of ${step.steps.length})`}
          </button>
        )}
      </div>
    </div>
  );
}

/** Lesson summary: main points, key words and one thing to try. */
export function RecapStep({ step, kids, report }: Props<"recap">) {
  useEffect(() => report("good"), [report]);
  return (
    <div className="recap">
      <Coach mood="cheer">
        <span className="eyebrow">{kids ? "What we learned" : "Lesson summary"}</span>
        <h2>{kids ? "Let's remember" : "Key points"}</h2>
      </Coach>
      <ul className="recap-points">
        {step.points.map((p) => <li key={p}>{p}</li>)}
      </ul>
      {!!step.vocab?.length && (
        <div className="panel recap-vocab">
          <b>{kids ? "New words" : "Key terms"}</b>
          <dl>
            {step.vocab.map((v) => (
              <div key={v.term}>
                <dt>{v.term}</dt>
                <dd>{v.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {step.tryIt && (
        <div className="ex-take">
          <b>{kids ? "Try it at home" : "Try it this week"}</b>
          <p>{step.tryIt}</p>
        </div>
      )}
    </div>
  );
}

/** Opening of a studio lesson: the challenge, the piece you'll make, and the one idea you need to start. */
export function BriefStep({ step, kids, report }: Props<"brief">) {
  useEffect(() => report("good"), [report]);
  return (
    <div className="goals brief">
      <Coach mood={step.idea?.mood ?? "wave"}>
        <span className="eyebrow">{kids ? "Today's mission" : "Today's challenge"}</span>
        <h2>{step.hook}</h2>
      </Coach>
      {step.make && (
        <div className="brief-make">
          <span>{kids ? "You'll make" : "By the end you'll have made"}</span>
          <b>{step.make}</b>
        </div>
      )}
      {step.idea && (
        <div className="panel brief-idea">
          <span className="eyebrow">{kids ? "The big idea" : "The one idea you need"}</span>
          <h3>{step.idea.title}</h3>
          {step.idea.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}
      <p className="sub">{kids ? "Stuck? Tap Help book at the top." : "You'll learn by doing. Stuck at any point? Open the Toolbox at the top for worked examples and the full explanation."}</p>
    </div>
  );
}

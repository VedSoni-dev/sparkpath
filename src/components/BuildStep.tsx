"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/lib/types";
import { templateById } from "@/lib/studio/templates";
import { atStage, missionStore, type Mission } from "@/lib/studio/projects";
import { Coach, type Report } from "./steps";

type Build = Extract<Step, { type: "build" }>;

/** A Game Studio build: open the studio on a starter game with this goal, then tick off the checklist. */
export function BuildStep({ step, kids, report }: { step: Build; kids: boolean; report: Report }) {
  if (step.stages?.length) return <StagedBuild step={step} kids={kids} report={report} />;
  return <SingleBuild step={step} kids={kids} report={report} />;
}

const lessonPath = () => location.pathname.replace(/^\/play\//, "");

function SingleBuild({ step, kids, report }: { step: Build; kids: boolean; report: Report }) {
  const [local, setLocal] = useState<boolean[]>(() => step.checklist.map(() => false));
  const [opened, setOpened] = useState(false);
  // Ticks made in the studio's checklist count here too.
  const { mission } = missionStore.use();
  const done = mission?.title === step.title && !mission.stages && mission.done?.length === local.length ? mission.done : local;
  const all = done.every(Boolean);
  useEffect(() => {
    report(all ? "good" : "pending", all ? (kids ? "Awesome build!" : "Nice work. Keep that project: the next lessons build on it.") : undefined);
  }, [all, kids, report]);

  const open = () => {
    missionStore.set(() => ({ mission: { title: step.title, goal: step.goal, prompts: step.prompts, checklist: step.checklist, template: step.template, lesson: lessonPath(), done } }));
    window.open("/studio?mission=1", "_blank", "noopener");
    setOpened(true);
  };
  const tick = (i: number) => {
    const next = done.map((d, j) => (j === i ? !d : d));
    setLocal(next);
    missionStore.set((s) => (s.mission?.title === step.title ? { mission: { ...s.mission, done: next } } : s));
  };

  return (
    <div className="build-step">
      <Coach mood="cheer">
        <span className="eyebrow">{kids ? "Build time" : "Build it in Game Studio"}</span>
        <h2>{step.title}</h2>
      </Coach>
      <p style={{ fontSize: kids ? 20 : 18, fontWeight: 600 }}>{step.goal}</p>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <button className="btn go" onClick={open}>{opened ? "Open Game Studio again" : "Open Game Studio"} ↗</button>
        <span className="sub">Starts from: {templateById(step.template)?.name ?? step.template}. Opens in a new tab.</span>
      </div>
      <h3 style={{ marginTop: 22, fontSize: 17 }}>{kids ? "Try asking the agent:" : "Things to ask the coding agent"}</h3>
      <div className="build-prompts">
        {step.prompts.map((p) => <div key={p}>{p}</div>)}
      </div>
      <h3 style={{ marginTop: 18, fontSize: 17 }}>{kids ? "Tick these when they work:" : "Check your game"}</h3>
      <ul className="build-list">
        {step.checklist.map((c, i) => (
          <li key={i}>
            <label><input type="checkbox" checked={done[i]} onChange={() => tick(i)} /> <span>{c}</span></label>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A whole game from a blank page, one stage at a time. Progress lives in the studio's mission bar; this step follows it. */
function StagedBuild({ step, kids, report }: { step: Build; kids: boolean; report: Report }) {
  const stages = step.stages ?? [];
  const { mission } = missionStore.use();
  const mine = mission?.title === step.title && mission.stages?.length === stages.length ? mission : null;
  const at = mine?.stage ?? 0;
  const finished = !!mine?.finished;
  useEffect(() => {
    report(finished ? "good" : "pending", finished ? (kids ? "You made a whole game!" : "Finished, from a blank page. Download it and send it to someone.") : undefined);
  }, [finished, kids, report]);

  const open = () => {
    if (!mine) {
      const fresh: Mission = { title: step.title, goal: "", prompts: [], checklist: [], template: step.template, lesson: lessonPath(), stages };
      missionStore.set(() => ({ mission: atStage(fresh, 0) }));
    }
    window.open("/studio?mission=1", "_blank", "noopener");
  };
  const restart = () => {
    if (!confirm("Start the build over at stage 1? Your game in the studio stays as it is.")) return;
    missionStore.set(() => ({ mission: null }));
  };

  return (
    <div className="build-step">
      <Coach mood="cheer">
        <span className="eyebrow">{kids ? "Your big build" : "Capstone build"}</span>
        <h2>{step.title}</h2>
      </Coach>
      <p style={{ fontSize: kids ? 20 : 18, fontWeight: 600 }}>{step.goal}</p>
      <p className="sub">
        {kids
          ? "You start with an empty game. Each stage adds one thing. Tick the checklist in Game Studio, then press Next stage."
          : "You start from an empty page. Each stage adds one piece, and you play-test it before moving on. The checklist and the Next stage button live in Game Studio, above the game."}
      </p>
      <ol className="stage-list">
        {stages.map((s, i) => (
          <li key={i} className={finished || i < at ? "past" : mine && i === at ? "now" : ""}>
            <div>
              <b>{s.title}</b>
              <span>{s.goal}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="row" style={{ gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <button className="btn go" onClick={open}>{finished ? "Open my finished game" : mine ? `Continue at stage ${at + 1}` : "Start building in Game Studio"} ↗</button>
        {mine && <button className="btn ghost small" onClick={restart}>Start over</button>}
        <span className="sub">{finished ? "Done. Use Download in Game Studio to keep it." : "Opens in a new tab. Come back here when the last stage is done."}</span>
      </div>
    </div>
  );
}

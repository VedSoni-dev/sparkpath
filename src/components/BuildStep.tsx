"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/lib/types";
import { templateById } from "@/lib/studio/templates";
import { missionStore } from "@/lib/studio/projects";
import { Coach, type Report } from "./steps";

/** A Game Studio build: open the studio on a starter game with this goal, then tick off the checklist. */
export function BuildStep({ step, kids, report }: { step: Extract<Step, { type: "build" }>; kids: boolean; report: Report }) {
  const [local, setLocal] = useState<boolean[]>(() => step.checklist.map(() => false));
  const [opened, setOpened] = useState(false);
  // Ticks made in the studio's checklist count here too.
  const { mission } = missionStore.use();
  const done = mission?.title === step.title && mission.done?.length === local.length ? mission.done : local;
  const all = done.every(Boolean);
  useEffect(() => {
    report(all ? "good" : "pending", all ? (kids ? "Awesome build!" : "Nice work. Keep that project: the next lessons build on it.") : undefined);
  }, [all, kids, report]);

  const open = () => {
    const lesson = location.pathname.replace(/^\/play\//, "");
    missionStore.set(() => ({ mission: { title: step.title, goal: step.goal, prompts: step.prompts, checklist: step.checklist, template: step.template, lesson, done } }));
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

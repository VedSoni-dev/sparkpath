"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/types";
import { MISSIONS } from "@/content/missions";
import { OfficeSim } from "./labs/OfficeSim";
import { McpLab } from "./labs/McpLab";
import { CodeLab } from "./labs/CodeLab";
import { Sparky } from "./Sparky";
import type { Report } from "./steps";

type Props<T extends Step["type"]> = { step: Extract<Step, { type: T }>; kids: boolean; report: Report };

/** A lab task embedded in a lesson. The lab reports when its mission check passes. */
export function MissionStep({ step, kids, report }: Props<"mission">) {
  const m = MISSIONS[step.mission];
  useEffect(() => {
    report("pending", "Finish the mission to continue.");
  }, [report]);
  const onDone = useCallback(() => report("good", "Mission complete! Nice work."), [report]);
  return (
    <div>
      <h2 style={{ marginBottom: 6 }}>{m.title}</h2>
      <p className="lead" style={{ marginBottom: 14 }}>Everything here is pretend practice data. Nothing real is sent or deleted.</p>
      {m.lab === "office" && <OfficeSim mission={step.mission} onDone={onDone} compact />}
      {m.lab === "mcp" && <McpLab mission={step.mission} onDone={onDone} compact />}
      {m.lab === "code" && <CodeLab mission={step.mission} onDone={onDone} kids={kids} />}
    </div>
  );
}

type Dir = "up" | "down" | "left" | "right";
type Level = { start: [number, number]; goal: [number, number]; walls: [number, number][]; max: number; repeat?: boolean; say: string };
const N = 6;
const LEVELS: Record<number, Level> = {
  1: { start: [0, 2], goal: [4, 2], walls: [], max: 6, say: "Help Sparky reach the star. Tap arrows to make a plan, then press Go." },
  2: { start: [0, 4], goal: [3, 1], walls: [[1, 1], [1, 2]], max: 8, say: "This time Sparky has to turn once." },
  3: { start: [0, 5], goal: [5, 1], walls: [[3, 2], [3, 3], [3, 4], [3, 5], [5, 3]], max: 12, say: "Two turns! Plan the whole path before you press Go." },
  4: { start: [0, 2], goal: [4, 2], walls: [[2, 1], [2, 2], [2, 3]], max: 12, say: "A wall is in the way. Can you go around it?" },
  5: { start: [0, 5], goal: [5, 0], walls: [[2, 5], [4, 3], [0, 0]], max: 2, repeat: true, say: "Only 2 arrows allowed! Use the Repeat button to do your plan again and again." },
};
const ARROW: Record<Dir, string> = { up: "↑", down: "↓", left: "←", right: "→" };
const MOVE: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export function MazeStep({ step, report }: Props<"maze">) {
  const lv = LEVELS[step.level] ?? LEVELS[1];
  const [prog, setProg] = useState<Dir[]>([]);
  const [times, setTimes] = useState(1);
  const [pos, setPos] = useState<[number, number]>(lv.start);
  const [now, setNow] = useState(-1);
  const [mood, setMood] = useState<"happy" | "oops" | "cheer" | "think">("happy");
  const running = useRef(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    report("pending");
  }, [report]);

  const isWall = (x: number, y: number) => lv.walls.some(([a, b]) => a === x && b === y);
  const run = async () => {
    if (running.current || !prog.length) return;
    running.current = true;
    setBusy(true);
    setMood("think");
    let [x, y] = lv.start;
    setPos([x, y]);
    await sleep(300);
    const plan = Array.from({ length: lv.repeat ? times : 1 }, () => prog).flat();
    for (let i = 0; i < plan.length; i++) {
      setNow(i % prog.length);
      const [dx, dy] = MOVE[plan[i]];
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= N || ny >= N || isWall(nx, ny)) {
        setMood("oops");
        report("bad", "Bump! Sparky hit a wall. Change your plan and try again.");
        running.current = false;
        setBusy(false);
        setNow(-1);
        return;
      }
      x = nx; y = ny;
      setPos([x, y]);
      await sleep(380);
      if (x === lv.goal[0] && y === lv.goal[1]) break;
    }
    setNow(-1);
    running.current = false;
    setBusy(false);
    if (x === lv.goal[0] && y === lv.goal[1]) {
      setMood("cheer");
      report("good", lv.repeat ? "You did it with a repeat! That's a loop, just like real code." : "Sparky made it to the star!");
    } else {
      setMood("oops");
      report("bad", "Not quite at the star yet. Add more arrows or change them.");
    }
  };

  const cell = 100 / N;
  return (
    <div>
      <div className="coach">
        <Sparky mood={mood === "cheer" ? "cheer" : mood === "oops" ? "oops" : "happy"} size={80} />
        <div className="bubble">{lv.say}</div>
      </div>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", alignItems: "start" }}>
        <div className="maze" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }} aria-label={`Maze, level ${step.level}`}>
          {Array.from({ length: N * N }, (_, i) => {
            const x = i % N, y = Math.floor(i / N);
            const goal = x === lv.goal[0] && y === lv.goal[1];
            return <div key={i} className={`c${isWall(x, y) ? " w" : ""}${goal ? " g" : ""}`}>{goal ? "⭐" : ""}</div>;
          })}
          <div className="bot" style={{ left: `calc(8px + (100% - 16px) * ${pos[0] * cell / 100})`, top: `calc(8px + (100% - 16px) * ${pos[1] * cell / 100})`, width: `calc((100% - 16px) / ${N})`, height: `calc((100% - 16px) / ${N})` }}>
            <Sparky size={44} mood={mood === "cheer" ? "cheer" : "happy"} />
          </div>
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <div>
            <b>Arrows</b> <span className="sub">({prog.length} of {lv.max} used)</span>
            <div className="row" style={{ marginTop: 6 }}>
              {(Object.keys(ARROW) as Dir[]).map((d) => (
                <button key={d} className="blk" aria-label={`Add ${d}`} disabled={prog.length >= lv.max || busy} onClick={() => { setProg((p) => [...p, d]); setPos(lv.start); setMood("happy"); }} style={{ fontSize: 22, minWidth: 52 }}>
                  {ARROW[d]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <b>Your plan</b> <span className="sub">(tap an arrow to take it out)</span>
            <div className="blocks" style={{ marginTop: 6 }}>
              {!prog.length && <span className="sub">Empty. Add some arrows!</span>}
              {prog.map((d, i) => (
                <button key={i} className={`blk${now === i ? " now" : ""}`} aria-label={`Remove ${d}`} onClick={() => setProg((p) => p.filter((_, j) => j !== i))}>
                  {ARROW[d]}
                </button>
              ))}
            </div>
          </div>
          {lv.repeat && (
            <div className="row">
              <span className="blk rep" style={{ cursor: "default" }}>Repeat ×{times}</span>
              <button className="btn small" onClick={() => setTimes((t) => Math.max(1, t - 1))} aria-label="Fewer repeats">−</button>
              <button className="btn small" onClick={() => setTimes((t) => Math.min(9, t + 1))} aria-label="More repeats">+</button>
            </div>
          )}
          <div className="row">
            <button className="btn go" onClick={run} disabled={!prog.length || busy}>Go!</button>
            <button className="btn" onClick={() => { setProg([]); setPos(lv.start); setMood("happy"); report("pending"); }}>Start over</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

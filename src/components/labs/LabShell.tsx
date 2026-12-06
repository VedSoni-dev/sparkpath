"use client";

import { useState } from "react";
import type { MissionId } from "@/lib/types";
import { MISSIONS, type Lab } from "@/content/missions";
import { OfficeSim } from "./OfficeSim";
import { McpLab } from "./McpLab";
import { CodeLab } from "./CodeLab";
import { AgentBuilder } from "./AgentBuilder";

export function LabShell({ lab }: { lab: Lab | "agent" }) {
  const [mission, setMission] = useState<MissionId | "">("");
  const list = (Object.keys(MISSIONS) as MissionId[]).filter((m) => MISSIONS[m].lab === lab);
  return (
    <>
      {list.length > 0 && (
        <div className="row" style={{ marginBottom: 14 }}>
          <b>Practice mission:</b>
          <button className="btn small" aria-pressed={mission === ""} onClick={() => setMission("")}>Free play</button>
          {list.map((m) => (
            <button key={m} className="btn small" aria-pressed={mission === m} onClick={() => setMission(m)}>{MISSIONS[m].title}</button>
          ))}
        </div>
      )}
      <div key={mission}>
        {lab === "office" && <OfficeSim mission={mission || undefined} />}
        {lab === "mcp" && <McpLab mission={mission || undefined} />}
        {lab === "code" && <CodeLab mission={mission || undefined} />}
        {lab === "agent" && <AgentBuilder />}
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { motion } from "motion/react";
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
        <div className="labx-seg-row">
          <span className="labx-seg-label">Mission</span>
          <div className="labx-seg" role="group" aria-label="Practice mission">
            {(["", ...list] as (MissionId | "")[]).map((m) => (
              <button key={m || "free"} aria-pressed={mission === m} onClick={() => setMission(m)}>
                {mission === m && <motion.span layoutId={`seg-${lab}`} className="seg-pill" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                <span>{m ? MISSIONS[m].title : "Free play"}</span>
              </button>
            ))}
          </div>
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

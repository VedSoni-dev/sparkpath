"use client";

import { setKidsMode } from "@/lib/mode";

export function KidsModeButton() {
  return (
    <button className="btn" style={{ marginTop: 8 }} onClick={() => { setKidsMode(true); window.scrollTo({ top: 0 }); }}>
      Switch to kids mode
    </button>
  );
}

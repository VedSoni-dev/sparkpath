import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "Game Studio",
  description: "Make real browser games with a coding agent: code editor, live preview, console, sliders and in-game AI.",
};

export default function StudioPage() {
  return <StudioClient />;
}

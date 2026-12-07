import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find my path",
  description: "Pick your age or role and get a starting set of Sparkpath courses.",
  alternates: { canonical: "/start" },
};

export default function StartLayout({ children }: { children: React.ReactNode }) {
  return children;
}

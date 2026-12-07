import type { Metadata, Viewport } from "next";
import { Fredoka, Overpass } from "next/font/google";
import "./globals.css";
import { SyncAgent } from "@/components/SyncAgent";
import { MODE_SCRIPT } from "@/lib/mode-script";

const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"], weight: ["400", "600", "800"] });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  title: { default: "Sparkpath: learn to use AI", template: "%s · Sparkpath" },
  description: "Hands-on lessons on using AI well: prompting, research, school, work, coding and agents. For high school, college and early-career people, with a kids mode.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-mode="std" className={`${overpass.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body>
        {children}
        <SyncAgent />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Fredoka, Lato } from "next/font/google";
import "./globals.css";
import { SyncAgent } from "@/components/SyncAgent";

const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700", "900"] });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  title: { default: "Sparkpath: learn to use AI", template: "%s · Sparkpath" },
  description: "Free, hands-on lessons on using AI: chatbots, pictures, agents, MCP and AI at work. For kids, teens, grown-ups and builders, all in your browser.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b2149" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} ${fredoka.variable}`}>
      <body>
        {children}
        <SyncAgent />
      </body>
    </html>
  );
}

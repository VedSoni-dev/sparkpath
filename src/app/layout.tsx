import { OG_IMAGE, SITE } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Fredoka, Funnel_Display, Funnel_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/base.css";
import "@/styles/shell.css";
import "@/styles/site.css";
import "@/styles/lesson.css";
import "@/styles/labs.css";
import "@/styles/studio.css";
import "@/styles/kids.css";
import { SyncAgent } from "@/components/SyncAgent";
import { MODE_SCRIPT } from "@/lib/mode-script";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });
// Dealt by the taste skill for a software page: Funnel Display + Funnel Sans, Geist Mono for numbers and code.
const funnelDisplay = Funnel_Display({ variable: "--font-funnel-display", subsets: ["latin"], weight: ["400", "500", "600"] });
const funnelSans = Funnel_Sans({ variable: "--font-funnel-sans", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: learn to use AI by using it`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US", images: [OG_IMAGE], title: `${SITE.name}: learn to use AI by using it`, description: SITE.description },
  twitter: { card: "summary_large_image", images: [OG_IMAGE], title: `${SITE.name}: learn to use AI by using it`, description: SITE.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: SITE.ink };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-mode="std" className={`${funnelDisplay.variable} ${funnelSans.variable} ${fredoka.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <SyncAgent />
      </body>
    </html>
  );
}

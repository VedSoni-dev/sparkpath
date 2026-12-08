import { OG_IMAGE, SITE } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Fredoka, Geist, Geist_Mono, Overpass } from "next/font/google";
import "./globals.css";
import { SyncAgent } from "@/components/SyncAgent";
import { MODE_SCRIPT } from "@/lib/mode-script";

const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"], weight: ["400", "600", "800"] });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600"] });
// Labs use Geist for a crisper, tool-like UI. Not preloaded: only lab screens reference it.
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], preload: false });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });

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
    <html lang="en" data-mode="std" className={`${overpass.variable} ${fredoka.variable} ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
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

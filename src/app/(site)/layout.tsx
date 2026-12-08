import Link from "next/link";
import { TopNav } from "@/components/TopNav";

const COLS: [string, [string, string][]][] = [
  ["Learn", [["/learn", "All courses"], ["/learn?s=kids", "Kids"], ["/start", "Find my path"], ["/me", "My progress"]]],
  ["Labs", [["/studio", "Game Studio"], ["/labs/office", "Office Sim"], ["/labs/mcp", "MCP Lab"], ["/labs/code", "Code Lab"], ["/labs/agent", "Agent Builder"]]],
  ["Adults", [["/teach", "Teachers"], ["/parents", "Parents"], ["/create", "Make a lesson"]]],
  ["Sparkpath", [["/about", "About"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
];

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TopNav />
      <div id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
      <footer className="closing">
        <div className="wrap closing-grid">
          <div className="closing-brand">
            <b>Sparkpath</b>
            <p>Hands-on lessons on using AI well, for school, college and work. Kids mode for younger learners.</p>
          </div>
          {COLS.map(([h, links]) => (
            <nav key={h} aria-label={h} className="closing-col">
              <b>{h}</b>
              {links.map(([href, label]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="wrap closing-legal">
          <p>AI features run on publik API. Sign in with publik to play lessons and use the labs; your progress follows you to any device.</p>
          <p>© 2026 Sparkpath · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></p>
        </div>
      </footer>
    </>
  );
}

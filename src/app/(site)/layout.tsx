import Link from "next/link";
import { TopNav } from "@/components/TopNav";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TopNav />
      <div id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
      <footer className="band" style={{ background: "var(--navy)", color: "#c9d3ea" }}>
        <div className="wrap" style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", fontSize: 14 }}>
          <div>
            <b style={{ color: "#fff", fontSize: 18 }}>Sparkpath</b>
            <p style={{ marginTop: 6 }}>Hands-on lessons on using AI well, for school, college and work. Kids mode for younger learners.</p>
          </div>
          {[
            ["Learn", [["/learn", "All courses"], ["/learn?s=kids", "Kids"], ["/start", "Find my path"], ["/me", "My progress"]]],
            ["Labs", [["/labs/office", "Office Sim"], ["/labs/mcp", "MCP Lab"], ["/labs/code", "Code Lab"], ["/labs/agent", "Agent Builder"]]],
            ["Adults", [["/teach", "Teachers"], ["/parents", "Parents"], ["/create", "Make a lesson"]]],
            ["Sparkpath", [["/about", "About"], ["/studio", "Game Studio"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
          ].map(([h, links]) => (
            <div key={h as string} style={{ display: "grid", gap: 6, alignContent: "start" }}>
              <b style={{ color: "#fff" }}>{h as string}</b>
              {(links as string[][]).map(([href, label]) => (
                <Link key={href} href={href} style={{ textDecoration: "none" }}>{label}</Link>
              ))}
            </div>
          ))}
        </div>
        <p className="wrap" style={{ marginTop: 24, fontSize: 13 }}>AI features run on publik API. Sign in with publik to play lessons and use the labs. Your progress is saved to your publik account, so it follows you to any device.</p>
        <p className="wrap" style={{ marginTop: 8, fontSize: 13 }}>© 2026 Sparkpath · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></p>
      </footer>
    </>
  );
}

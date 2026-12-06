export default function Loading() {
  return (
    <div className="band" aria-busy="true" aria-label="Loading">
      <div className="wrap" style={{ display: "grid", gap: 14 }}>
        <div style={{ height: 34, width: "50%", borderRadius: 6, background: "var(--card)" }} />
        <div style={{ height: 18, width: "70%", borderRadius: 6, background: "var(--card)" }} />
        <div style={{ height: 220, borderRadius: 8, background: "var(--card)" }} />
      </div>
    </div>
  );
}

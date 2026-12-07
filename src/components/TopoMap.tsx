/**
 * The home page picture: a survey map with a magenta route through the main stops of learning AI.
 * Drawn once on the server from a seeded random, stretched to its box (the stations are HTML at the same % positions).
 */
const W = 1200;
const H = 420;

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A closed wobbly ring around (cx, cy). */
function ring(cx: number, cy: number, rx: number, ry: number, phase: number[], amp: number) {
  const pts: [number, number][] = [];
  for (let k = 0; k < 72; k++) {
    const a = (k / 72) * Math.PI * 2;
    const wob = 1 + amp * (Math.sin(3 * a + phase[0]) * 0.5 + Math.sin(5 * a + phase[1]) * 0.3 + Math.sin(2 * a + phase[2]) * 0.4 + Math.sin(9 * a + phase[0] * 2) * 0.12);
    pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
  }
  return smooth(pts, true);
}

/** Catmull-Rom through points as cubic Béziers. */
export function smooth(p: [number, number][], closed = false) {
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return closed ? d + "Z" : d;
}

const HILLS = [
  { x: 230, y: 170, r: 190, n: 6 },
  { x: 620, y: 300, r: 210, n: 7 },
  { x: 1010, y: 150, r: 200, n: 6 },
];

export function TopoMap({ stops }: { stops: { x: number; y: number }[] }) {
  const r = rng(7);
  const ph = () => [r() * 6.28, r() * 6.28, r() * 6.28];
  const coast = ph();
  const land = ring(600, 225, 600, 230, coast, 0.32);
  const depth = [1.08, 1.18, 1.3].map((k, i) => ring(600, 225, 600 * k, 230 * k, coast.map((c) => c + i * 0.4), 0.28));
  const contours = HILLS.flatMap((h) => {
    const base = ph();
    return Array.from({ length: h.n }, (_, i) => {
      const k = 1 - i / (h.n + 0.5);
      return { d: ring(h.x, h.y, h.r * k, h.r * 0.62 * k, base.map((b) => b + i * 0.35), 0.16), index: i % 3 === 0 };
    });
  });
  const route = smooth(stops.map((s) => [(s.x / 100) * W, (s.y / 100) * H]));
  const grid = [...Array.from({ length: 11 }, (_, i) => `M${(i + 1) * 100} 0V${H}`), ...Array.from({ length: 3 }, (_, i) => `M0 ${(i + 1) * 105}H${W}`)];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
      {depth.map((d, i) => <path key={i} d={d} fill="none" stroke="#8cc6d6" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
      <defs>
        <clipPath id="land-clip"><path d={land} /></clipPath>
      </defs>
      <path d={land} fill="var(--land)" stroke="#9c8f6a" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <g clipPath="url(#land-clip)">
        {contours.map((c, i) => (
          <path key={i} d={c.d} fill="none" stroke="var(--contour)" strokeOpacity={c.index ? 0.55 : 0.28} strokeWidth={c.index ? 1.4 : 1} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <path d={grid.join("")} stroke="#13242e" strokeOpacity=".07" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path d={route} fill="none" stroke="var(--land)" strokeWidth="10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={route} fill="none" stroke="var(--route)" strokeWidth="4.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

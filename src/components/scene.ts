/** Draws a simple picture locally (demo mode for the Picture Maker). Returns SVG markup for a 400×300 box. */
export type Scene = { who: "dragon" | "cat" | "robot"; where: "space" | "beach" | "forest"; when: "day" | "night" };

export function sceneFromText(text: string): Scene {
  const t = text.toLowerCase();
  const who = t.includes("dragon") ? "dragon" : t.includes("cat") || t.includes("kitten") ? "cat" : "robot";
  const where = /space|moon|planet|rocket/.test(t) ? "space" : /forest|tree|wood|jungle/.test(t) ? "forest" : "beach";
  const when = /night|dark|moon|star/.test(t) ? "night" : "day";
  return { who, where, when };
}

function stars(n: number, seed: number, maxY: number) {
  let s = seed, o = "";
  for (let i = 0; i < n; i++) {
    s = (s * 16807) % 2147483647; const x = s % 400;
    s = (s * 16807) % 2147483647; const y = s % maxY;
    o += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.6}" fill="#fff" opacity="${0.5 + (i % 4) * 0.12}"/>`;
  }
  return o;
}

export function drawScene({ who, where, when }: Scene): string {
  const n = when === "night";
  let o = "";
  if (where === "space") {
    o += `<rect width="400" height="300" fill="#0c1030"/>${stars(70, 7, 230)}<circle cx="330" cy="62" r="30" fill="#ff8a5c"/><ellipse cx="330" cy="62" rx="48" ry="9" fill="none" stroke="#ffd43b" stroke-width="4"/><ellipse cx="200" cy="345" rx="330" ry="100" fill="#b9bccf"/><ellipse cx="90" cy="272" rx="22" ry="6" fill="#9a9db3"/><ellipse cx="315" cy="280" rx="30" ry="7" fill="#9a9db3"/>`;
  } else {
    const sky = where === "beach" ? (n ? "#1b2350" : "#8fd3ff") : n ? "#16203f" : "#a6e3ff";
    o += `<rect width="400" height="300" fill="${sky}"/>`;
    if (n) o += stars(40, 11, 150);
    o += n
      ? `<circle cx="62" cy="55" r="22" fill="#fff6c8"/><circle cx="72" cy="48" r="20" fill="${sky}"/>`
      : `<circle cx="62" cy="55" r="36" fill="#ffd43b" opacity=".25"/><circle cx="62" cy="55" r="26" fill="#ffd43b"/>`;
    if (where === "beach") {
      o += `<rect y="165" width="400" height="80" fill="${n ? "#1d3d7a" : "#2f8fd8"}"/><path d="M0 185q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="M0 235q100-18 200-4t200-6V300H0z" fill="${n ? "#8a7a52" : "#f3d58a"}"/><circle cx="335" cy="272" r="9" fill="${n ? "#c9a7b5" : "#ff9bb3"}"/>`;
    } else {
      o += `<path d="M0 232q100-20 200-6t200-4V300H0z" fill="${n ? "#245a35" : "#4cbb5e"}"/>`;
      for (const [x, k] of [[40, 1], [95, 0.8], [315, 0.9], [365, 1.1], [262, 0.65]]) {
        o += `<rect x="${x - 6 * k}" y="${228 - 50 * k}" width="${12 * k}" height="${55 * k}" fill="#7a4a2a"/><circle cx="${x}" cy="${218 - 70 * k}" r="${30 * k}" fill="${n ? "#1d4a2b" : "#2e9b4a"}"/><circle cx="${x - 12 * k}" cy="${208 - 58 * k}" r="${16 * k}" fill="${n ? "#2a6a3c" : "#4cc365"}"/>`;
      }
    }
  }
  o += `<g transform="translate(0 40)"><ellipse cx="200" cy="232" rx="62" ry="9" fill="#000" opacity=".22"/>`;
  if (who === "cat") {
    o += `<path d="M240 210q40-10 30-60" stroke="#e88a2e" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="200" cy="200" rx="48" ry="33" fill="#ff9f43"/><ellipse cx="200" cy="210" rx="26" ry="18" fill="#ffd2a1"/><circle cx="200" cy="148" r="32" fill="#ff9f43"/><path d="M174 132l6-30 18 20zM226 132l-6-30-18 20z" fill="#ff9f43"/><path d="M178 126l4-16 9 11zM222 126l-4-16-9 11z" fill="#ffb7c5"/><circle cx="188" cy="145" r="5" fill="#15183a"/><circle cx="212" cy="145" r="5" fill="#15183a"/><path d="M196 156h8l-4 5z" fill="#f2553a"/><path d="M170 158h-18M170 164h-16M230 158h18M230 164h16" stroke="#15183a" stroke-width="2"/>`;
  } else if (who === "dragon") {
    o += `<path d="M175 175l-60-55 30 70z" fill="#2a9d63"/><path d="M225 175l60-55-30 70z" fill="#2a9d63"/><path d="M245 215q55 0 60-30" stroke="#3ccf7a" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="200" cy="198" rx="50" ry="36" fill="#3ccf7a"/><ellipse cx="200" cy="208" rx="30" ry="22" fill="#c8f5d6"/><circle cx="200" cy="146" r="33" fill="#3ccf7a"/><ellipse cx="200" cy="162" rx="22" ry="14" fill="#5fe08f"/><path d="M180 118l-6-22 16 14zM220 118l6-22-16 14z" fill="#ffd43b"/><circle cx="188" cy="140" r="6" fill="#fff"/><circle cx="212" cy="140" r="6" fill="#fff"/><circle cx="189" cy="141" r="3" fill="#15183a"/><circle cx="213" cy="141" r="3" fill="#15183a"/><circle cx="193" cy="162" r="2.5" fill="#15183a"/><circle cx="207" cy="162" r="2.5" fill="#15183a"/><path d="M222 166q16 0 22-8q-2 12-12 16q8 2 14 0q-8 8-24 2z" fill="#ff6b4a"/>`;
  } else {
    o += `<line x1="200" y1="112" x2="200" y2="94" stroke="#15183a" stroke-width="4"/><circle cx="200" cy="90" r="7" fill="#ff6b4a"/><rect x="165" y="165" width="70" height="60" rx="12" fill="#c7cde8"/><rect x="180" y="180" width="40" height="22" rx="6" fill="#2457e6"/><circle cx="190" cy="191" r="4" fill="#ffd43b"/><circle cx="210" cy="191" r="4" fill="#43d59a"/><rect x="172" y="112" width="56" height="48" rx="12" fill="#dfe3f5"/><rect x="180" y="124" width="40" height="20" rx="8" fill="#15183a"/><rect x="186" y="129" width="9" height="10" rx="3" fill="#7ff0ff"/><rect x="205" y="129" width="9" height="10" rx="3" fill="#7ff0ff"/><path d="M165 180l-22 18M235 180l22-18" stroke="#9aa2c8" stroke-width="9" stroke-linecap="round"/><circle cx="257" cy="160" r="7" fill="#9aa2c8"/>`;
  }
  return o + "</g>";
}

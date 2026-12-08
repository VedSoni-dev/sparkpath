import type { Mood } from "@/lib/types";

const MOUTH: Record<Mood, string> = {
  happy: "M50 68q10 7 20 0",
  wave: "M50 67q10 8 20 0",
  cheer: "M46 64q14 16 28 0z",
  think: "M52 70h16",
  oops: "M50 72q10 -7 20 0",
};

/**
 * Sparky, the mascot. Mood changes the face and the animation; `talking` flaps the mouth
 * (the talking buddy in lessons sets it while a line types out or is read aloud).
 */
export function Sparky({ mood = "happy", size = 110, talking = false }: { mood?: Mood; size?: number; talking?: boolean }) {
  const eyeY = mood === "think" ? 51 : 54;
  return (
    <svg className={`sparky ${mood}${talking ? " talking" : ""}`} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Sparky looks ${mood}`}>
      <ellipse className="shadow" cx="60" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.18)" />
      <g className="ant">
        <line x1="60" y1="22" x2="60" y2="8" stroke="#15183a" strokeWidth="4" strokeLinecap="round" />
        <path className="star" d="M60 0l3 6 6 1-5 4 2 6-6-3-6 3 2-6-5-4 6-1z" fill="#ffd43b" stroke="#15183a" strokeWidth="2" />
      </g>
      <g className="arm">
        <rect x="100" y="52" width="14" height="10" rx="5" fill="#ff6b4a" stroke="#15183a" strokeWidth="3" />
      </g>
      <rect x="6" y="52" width="14" height="10" rx="5" fill="#ff6b4a" stroke="#15183a" strokeWidth="3" />
      <rect x="18" y="22" width="84" height="70" rx="26" fill="#ff6b4a" stroke="#15183a" strokeWidth="4" />
      <rect x="24" y="26" width="40" height="8" rx="4" fill="#fff" opacity=".28" />
      <rect x="28" y="34" width="64" height="44" rx="16" fill="#15183a" />
      {mood === "cheer" ? (
        <>
          <path d="M40 56q7 -9 14 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M66 56q7 -9 14 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse className="eye" cx="47" cy={eyeY} rx="7" ry="9" fill="#fff" />
          <ellipse className="eye" cx="73" cy={eyeY} rx="7" ry="9" fill="#fff" />
          <circle cx="49" cy={eyeY - 3} r="2.2" fill="#15183a" opacity=".55" />
          <circle cx="75" cy={eyeY - 3} r="2.2" fill="#15183a" opacity=".55" />
        </>
      )}
      <ellipse cx="36" cy="68" rx="5" ry="3" fill="#ff8fa3" opacity=".55" />
      <ellipse cx="84" cy="68" rx="5" ry="3" fill="#ff8fa3" opacity=".55" />
      {talking ? (
        <ellipse className="mouth-talk" cx="60" cy="68" rx="8" ry="5" fill="#7ff0c8" />
      ) : (
        <path d={MOUTH[mood]} stroke="#7ff0c8" strokeWidth="4" fill={mood === "cheer" ? "#7ff0c8" : "none"} strokeLinecap="round" />
      )}
      <rect x="40" y="92" width="40" height="16" rx="7" fill="#2457e6" stroke="#15183a" strokeWidth="4" />
    </svg>
  );
}

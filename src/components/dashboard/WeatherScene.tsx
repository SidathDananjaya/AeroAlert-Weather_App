import type { CSSProperties } from "react";
import type { SceneKind } from "@/lib/scene";
import { cn } from "@/utils/cn";

/* Deterministic pseudo-random numbers (mulberry32), so particles are identical on every render. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r = seeded(7);
const DROPS = Array.from({ length: 90 }, () => ({
  left: r() * 120 - 10,
  delay: -r() * 3,
  speed: 0.75 + r() * 0.5,
  length: 0.7 + r() * 0.6,
  opacity: 0.3 + r() * 0.5,
}));
const SPLASHES = Array.from({ length: 10 }, () => ({ left: 5 + r() * 90, delay: -r() * 2, bottom: 3 + r() * 6 }));
const FLAKES = Array.from({ length: 45 }, () => ({
  left: r() * 100,
  delay: -r() * 14,
  duration: 9 + r() * 8,
  size: 2 + r() * 4,
  sway: 2.5 + r() * 3,
  opacity: 0.45 + r() * 0.5,
}));
const STARS = Array.from({ length: 42 }, () => ({
  left: r() * 100,
  top: r() * 75,
  size: r() > 0.85 ? 2.5 : 1.5,
  delay: -r() * 5,
  duration: 2.5 + r() * 3.5,
}));
const CLOUDS = Array.from({ length: 4 }, (_, i) => ({
  top: [4, 22, 40, 12][i],
  width: [44, 34, 52, 28][i],
  duration: [70, 95, 120, 85][i],
  delay: -[10, 50, 30, 75][i],
}));

/* Rain density and speed per scene. */
const RAIN = {
  drizzle: { count: 35, duration: 1.15, width: 1, length: 14 },
  rain: { count: 60, duration: 0.8, width: 1.5, length: 24 },
  "heavy-rain": { count: 90, duration: 0.6, width: 1.5, length: 30 },
  storm: { count: 90, duration: 0.55, width: 1.5, length: 32 },
} as const;

/* Background tint for each scene, behind everything else. */
const GLOW: Record<SceneKind, string> = {
  "clear-day": "from-amber-300/45 via-orange-200/20 to-transparent dark:from-amber-400/25 dark:via-orange-400/10",
  "clear-night": "from-indigo-400/35 via-violet-400/10 to-transparent dark:from-indigo-500/30 dark:via-violet-500/10",
  "clouds-day": "from-sky-300/35 via-slate-300/20 to-transparent dark:from-sky-400/15 dark:via-slate-400/10",
  "clouds-night": "from-indigo-300/30 via-slate-400/15 to-transparent dark:from-indigo-500/20 dark:via-slate-500/10",
  drizzle: "from-sky-300/35 via-cyan-200/15 to-transparent dark:from-sky-500/20 dark:via-cyan-500/5",
  rain: "from-sky-400/40 via-blue-300/15 to-transparent dark:from-sky-500/25 dark:via-blue-600/10",
  "heavy-rain": "from-blue-400/40 via-slate-400/20 to-transparent dark:from-blue-500/25 dark:via-slate-600/15",
  storm: "from-violet-400/40 via-indigo-400/20 to-transparent dark:from-violet-500/30 dark:via-indigo-600/15",
  snow: "from-cyan-200/50 via-sky-100/30 to-transparent dark:from-cyan-300/15 dark:via-sky-200/10",
  fog: "from-slate-300/50 via-slate-200/30 to-transparent dark:from-slate-400/15 dark:via-slate-500/10",
};

function Cloud({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 56" className={className} style={style}>
      <g fill="currentColor">
        <circle cx="34" cy="34" r="17" />
        <circle cx="58" cy="24" r="22" />
        <circle cx="84" cy="33" r="16" />
        <rect x="26" y="32" width="68" height="20" rx="10" />
      </g>
    </svg>
  );
}

export default function WeatherScene({ kind }: { kind: SceneKind }) {
  const rain = kind === "drizzle" || kind === "rain" || kind === "heavy-rain" || kind === "storm" ? RAIN[kind] : null;
  const night = kind === "clear-night" || kind === "clouds-night";
  const cloudy = kind !== "clear-day" && kind !== "clear-night" && kind !== "snow" && kind !== "fog";
  const darkClouds = kind === "heavy-rain" || kind === "storm";

  return (
    <div aria-hidden className="scene pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {/* Mood tint: kept even when motion is reduced */}
      <div className={cn("absolute inset-0 bg-gradient-to-bl transition-colors duration-1000", GLOW[kind])} />

      <div className="absolute inset-0 motion-reduce:hidden">
        {night &&
          STARS.map((s, i) => (
            <span
              key={i}
              className="star absolute rounded-full bg-indigo-400 dark:bg-white"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}

        {cloudy &&
          CLOUDS.slice(0, darkClouds ? 4 : 3).map((c, i) => (
            <Cloud
              key={i}
              className={cn(
                "cloud-drift absolute left-0 blur-[2px]",
                darkClouds
                  ? "text-slate-400/[0.18] dark:text-slate-300/[0.09]"
                  : "text-white/80 dark:text-white/[0.06]"
              )}
              style={{
                top: `${c.top}%`,
                width: `${c.width}%`,
                animationDuration: `${c.duration}s`,
                animationDelay: `${c.delay}s`,
              }}
            />
          ))}

        {kind === "fog" &&
          [18, 42, 66, 84].map((top, i) => (
            <div
              key={top}
              className="fog-band absolute -left-1/4 h-16 w-[150%] rounded-full bg-gradient-to-r from-transparent via-slate-400/30 to-transparent blur-xl dark:via-white/[0.12]"
              style={{ top: `${top}%`, animationDuration: `${16 + i * 5}s`, animationDelay: `${-i * 4}s` }}
            />
          ))}

        {rain && (
          <>
            {/* Tilted slightly, as if blown by the wind */}
            <div className="absolute -inset-x-[10%] inset-y-0 rotate-[10deg] text-sky-500/80 dark:text-sky-200/70">
              {DROPS.slice(0, rain.count).map((d, i) => (
                <span
                  key={i}
                  className="raindrop"
                  style={{
                    left: `${d.left}%`,
                    width: rain.width,
                    height: rain.length * d.length,
                    opacity: d.opacity,
                    animationDuration: `${rain.duration * d.speed}s`,
                    animationDelay: `${d.delay}s`,
                  }}
                />
              ))}
            </div>
            {kind !== "drizzle" &&
              SPLASHES.map((s, i) => (
                <span
                  key={i}
                  className="splash text-sky-500/60 dark:text-sky-200/50"
                  style={{ left: `${s.left}%`, bottom: `${s.bottom}%`, animationDelay: `${s.delay}s` }}
                />
              ))}
          </>
        )}

        {kind === "storm" && <div className="lightning absolute inset-0 bg-violet-200 dark:bg-white" />}

        {kind === "snow" &&
          FLAKES.map((f, i) => (
            <span
              key={i}
              className="snowflake text-sky-300 dark:text-white"
              style={{ left: `${f.left}%`, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s` }}
            >
              <span
                style={{
                  width: f.size,
                  height: f.size,
                  opacity: f.opacity,
                  animationDuration: `${f.sway}s`,
                  animationDelay: `${f.delay}s`,
                }}
              />
            </span>
          ))}
      </div>
    </div>
  );
}

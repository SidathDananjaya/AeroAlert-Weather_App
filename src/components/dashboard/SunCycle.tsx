"use client";

import type { CSSProperties } from "react";
import { format } from "date-fns";
import { LuSunrise, LuSunset } from "react-icons/lu";
import type { CurrentWeather } from "@/types/weather";
import { toCityTime } from "@/utils/cityTime";
import { clamp } from "@/utils/format";
import { cn } from "@/utils/cn";
import { useNow } from "@/utils/useNow";

const R = 80;
const CX = 100;
const CY = 96;

export default function SunCycle({ current, className }: { current: CurrentWeather; className?: string }) {
  const { sunrise, sunset } = current.sys;
  const now = useNow();
  const isDay = now >= sunrise && now <= sunset;
  // Polar day/night can report no sunrise or sunset; keep the arc empty then.
  const progress = sunset > sunrise ? clamp((now - sunrise) / (sunset - sunrise), 0, 1) : 0;
  // Animation inputs: how much arc to draw, and how far to rotate the sun from sunrise.
  const motion = { "--progress": progress, "--sun-angle": `${progress * 180}deg` } as CSSProperties;

  const daylight = Math.max(0, sunset - sunrise);
  const hours = Math.floor(daylight / 3600);
  const minutes = Math.round((daylight % 3600) / 60);
  const arc = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;
  const time = (unix: number) => format(toCityTime(unix, current.timezone), "h:mm a");

  return (
    <section aria-labelledby="sun-heading" className={cn("glass flex flex-col p-5 sm:p-6", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="sun-heading" className="font-display text-xl font-semibold">
          Sun &amp; daylight
        </h2>
        <p className="eyebrow">{isDay ? "Daytime" : "Night"}</p>
      </div>

      <div className="flex flex-1 items-center justify-center py-4">
        <svg viewBox="0 0 200 110" className="w-full max-w-[17rem]" role="img" aria-label={`Daylight ${Math.round(progress * 100)}% complete`}>
          <defs>
            <linearGradient id="sun-arc" x1="0" x2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <radialGradient id="sun-glow">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
          </defs>
          <line x1="10" x2="190" y1={CY} y2={CY} className="stroke-slate-900/10 dark:stroke-white/10" strokeWidth="1" />
          <path d={arc} fill="none" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round" className="stroke-slate-900/15 dark:stroke-white/15" />
          {progress > 0 && (
            <path
              d={arc}
              fill="none"
              stroke="url(#sun-arc)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={`${progress} 1`}
              className="arc-draw"
              style={motion}
            />
          )}
          {/* Drawn at the sunrise point, then rotated around the arc's centre to the current time */}
          <g className="sun-travel" style={{ ...motion, transformOrigin: `${CX}px ${CY}px` }}>
            <circle cx={CX - R} cy={CY} r="16" fill="url(#sun-glow)" className={isDay ? "sun-pulse" : "opacity-0"} />
            <circle
              cx={CX - R}
              cy={CY}
              r="6"
              className={isDay ? "fill-amber-400" : "pulse-ring fill-slate-400 dark:fill-slate-300"}
            />
          </g>
        </svg>
      </div>

      <dl className="grid grid-cols-2 gap-3">
        <div className="tile">
          <dt className="eyebrow flex items-center gap-1.5">
            <LuSunrise aria-hidden className="rise-nudge h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
            Sunrise
          </dt>
          <dd className="mt-2 text-lg font-semibold tabular-nums">{time(sunrise)}</dd>
        </div>
        <div className="tile">
          <dt className="eyebrow flex items-center gap-1.5">
            <LuSunset aria-hidden className="set-nudge h-3.5 w-3.5 text-orange-500 dark:text-orange-300" />
            Sunset
          </dt>
          <dd className="mt-2 text-lg font-semibold tabular-nums">{time(sunset)}</dd>
        </div>
      </dl>
      <p className="text-muted mt-3 text-center text-xs">
        {hours}h {minutes}m of daylight
      </p>
    </section>
  );
}

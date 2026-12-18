import { LuDroplets } from "react-icons/lu";
import WeatherIcon from "@/components/WeatherIcon";
import type { DaySummary } from "@/lib/summarize";
import { cn } from "@/utils/cn";
import { deg } from "@/utils/format";
import { stagger } from "@/utils/stagger";

export default function DailyForecast({ days, className }: { days: DaySummary[]; className?: string }) {
  const low = Math.min(...days.map((d) => d.min));
  const high = Math.max(...days.map((d) => d.max));
  const span = Math.max(high - low, 1);

  return (
    <section aria-labelledby="daily-heading" className={cn("glass p-5 sm:p-6", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="daily-heading" className="font-display text-xl font-semibold">
          5-day forecast
        </h2>
        <p className="eyebrow">Low · High</p>
      </div>

      <ul className="mt-3 divide-y divide-slate-900/[0.06] dark:divide-white/[0.06]">
        {days.map((day, i) => {
          const left = ((day.min - low) / span) * 100;
          const width = Math.max(((day.max - day.min) / span) * 100, 4);
          return (
            <li
              key={day.key}
              style={stagger(i, 280)}
              className="enter grid grid-cols-[4.25rem_2.25rem_1fr] items-center gap-3 py-3.5 sm:grid-cols-[6rem_2.5rem_9rem_1fr] sm:gap-4"
            >
              <div>
                <p className="font-semibold">{day.label}</p>
                <p className="text-muted text-xs">{day.date}</p>
              </div>

              <WeatherIcon
                conditionId={day.conditionId}
                icon={day.icon}
                label={day.description}
                className={cn("h-8 w-8", i === 0 && "float-sm")}
              />

              <div className="hidden min-w-0 sm:block">
                <p className="truncate text-sm capitalize">{day.description}</p>
                <p
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-300",
                    day.pop < 0.1 && "invisible"
                  )}
                >
                  <LuDroplets aria-hidden className="h-3 w-3" />
                  {Math.round(day.pop * 100)}% rain
                </p>
              </div>

              <div className="flex items-center gap-3 text-sm tabular-nums">
                <span className="text-muted w-8 text-right" aria-label={`Low ${deg(day.min)} degrees`}>
                  {deg(day.min)}°
                </span>
                <div aria-hidden className="relative h-1.5 flex-1 rounded-full bg-slate-900/[0.07] dark:bg-white/10">
                  <div
                    className="bar-grow absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-400"
                    style={{ left: `${left}%`, width: `${Math.min(width, 100 - left)}%`, ...stagger(i) }}
                  />
                </div>
                <span className="w-8 font-semibold" aria-label={`High ${deg(day.max)} degrees`}>
                  {deg(day.max)}°
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

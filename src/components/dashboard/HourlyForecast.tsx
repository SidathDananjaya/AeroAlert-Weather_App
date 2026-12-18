import { format } from "date-fns";
import { LuDroplets } from "react-icons/lu";
import WeatherIcon from "@/components/WeatherIcon";
import type { CurrentWeather, Forecast } from "@/types/weather";
import { toCityTime } from "@/utils/cityTime";
import { cn } from "@/utils/cn";
import { deg } from "@/utils/format";
import { stagger } from "@/utils/stagger";

type Slot = { key: number; time: string; temp: number; pop: number; conditionId: number; icon: string; description: string };

export default function HourlyForecast({
  current,
  forecast,
  className,
}: {
  current: CurrentWeather;
  forecast: Forecast;
  className?: string;
}) {
  const tz = forecast.city.timezone;
  const slots: Slot[] = [
    {
      key: current.dt,
      time: "Now",
      temp: current.main.temp,
      pop: forecast.list[0]?.pop ?? 0,
      conditionId: current.weather[0].id,
      icon: current.weather[0].icon,
      description: current.weather[0].description,
    },
    ...forecast.list.slice(0, 8).map((e) => ({
      key: e.dt,
      time: format(toCityTime(e.dt, tz), "h a"),
      temp: e.main.temp,
      pop: e.pop,
      conditionId: e.weather[0].id,
      icon: e.weather[0].icon,
      description: e.weather[0].description,
    })),
  ];

  return (
    <section aria-labelledby="hourly-heading" className={cn("glass p-5 sm:p-6", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="hourly-heading" className="font-display text-xl font-semibold">
          Next 24 hours
        </h2>
        <p className="eyebrow">3-hour steps</p>
      </div>
      <ol className="scrollbar-thin -mx-1 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-2">
        {slots.map((slot, i) => (
          <li
            key={slot.key}
            className={cn(
              "enter relative flex min-w-[5rem] flex-1 snap-start flex-col items-center gap-2.5 rounded-2xl px-3 py-4 text-center",
              i === 0
                ? "bg-gradient-to-b from-sky-500/15 to-indigo-500/10 ring-1 ring-inset ring-sky-500/25 dark:from-sky-400/15 dark:to-indigo-400/10 dark:ring-sky-300/20"
                : "tile"
            )}
            style={stagger(i, 250)}
          >
            {i === 0 && (
              <span
                aria-hidden
                className="pulse-ring pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-sky-500/50 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)] dark:ring-sky-300/40"
              />
            )}
            <span className={cn("text-xs font-semibold", i === 0 ? "text-sky-700 dark:text-sky-200" : "text-muted")}>
              {slot.time}
            </span>
            <WeatherIcon
              conditionId={slot.conditionId}
              icon={slot.icon}
              label={slot.description}
              className={cn("h-8 w-8", i === 0 && "float-sm")}
            />
            <span className="text-lg font-semibold tabular-nums">{deg(slot.temp)}°</span>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-[0.7rem] font-semibold tabular-nums",
                slot.pop >= 0.1 ? "text-sky-600 dark:text-sky-300" : "invisible"
              )}
              aria-hidden={slot.pop < 0.1}
            >
              <LuDroplets aria-hidden className="drip h-3 w-3" style={stagger(i)} />
              {Math.round(slot.pop * 100)}%
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

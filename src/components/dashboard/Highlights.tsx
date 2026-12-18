import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuCloudy, LuDroplets, LuEye, LuGauge, LuNavigation2, LuThermometer, LuWind } from "react-icons/lu";
import type { CurrentWeather } from "@/types/weather";
import { cn } from "@/utils/cn";
import { compass, deg, windKmh } from "@/utils/format";
import { stagger } from "@/utils/stagger";
import type { CSSProperties } from "react";

function Tile({ icon: Icon, label, value, hint, index }: { icon: IconType; label: string; value: ReactNode; hint: ReactNode; index: number }) {
  return (
    <div className="tile enter flex flex-col" style={stagger(index, 120)}>
      <dt className="eyebrow flex items-center gap-1.5">
        <Icon aria-hidden className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300" />
        {label}
      </dt>
      <dd className="mt-3 text-2xl font-semibold tabular-nums tracking-tight">{value}</dd>
      <dd className="text-muted mt-0.5 text-xs">{hint}</dd>
    </div>
  );
}

function humidityHint(h: number) {
  if (h < 30) return "Dry air";
  if (h < 60) return "Comfortable";
  if (h < 80) return "Humid";
  return "Very humid";
}

function visibilityHint(km: number) {
  if (km >= 10) return "Perfectly clear";
  if (km >= 5) return "Good";
  if (km >= 2) return "Moderate";
  return "Poor";
}

function feelsHint(actual: number, feels: number) {
  const diff = Math.round(feels - actual);
  if (diff >= 2) return "Warmer than actual";
  if (diff <= -2) return "Cooler than actual";
  return "Similar to actual";
}

export default function Highlights({ current, className }: { current: CurrentWeather; className?: string }) {
  const { main, wind, clouds } = current;
  const visibilityKm = Math.round((current.visibility ?? 10000) / 1000);

  return (
    <section aria-labelledby="highlights-heading" className={cn("glass p-5 sm:p-6", className)}>
      <h2 id="highlights-heading" className="font-display text-xl font-semibold">
        Today&apos;s highlights
      </h2>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <Tile index={0} icon={LuThermometer} label="Feels like" value={`${deg(main.feels_like)}°`} hint={feelsHint(main.temp, main.feels_like)} />
        <Tile index={1} icon={LuDroplets} label="Humidity" value={`${main.humidity}%`} hint={humidityHint(main.humidity)} />
        <Tile index={2}
          icon={LuWind}
          label="Wind"
          value={
            <span className="inline-flex items-baseline gap-1">
              {windKmh(wind.speed)}
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">km/h</span>
            </span>
          }
          hint={
            <span className="inline-flex items-center gap-1">
              <LuNavigation2
                aria-hidden
                className="wind-sway h-3 w-3 fill-current"
                style={{ "--bearing": `${(wind.deg + 180) % 360}deg` } as CSSProperties}
              />
              From {compass(wind.deg)}
            </span>
          }
        />
        <Tile index={3}
          icon={LuGauge}
          label="Pressure"
          value={
            <span className="inline-flex items-baseline gap-1">
              {main.pressure}
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">hPa</span>
            </span>
          }
          hint={main.pressure >= 1013 ? "Above average" : "Below average"}
        />
        <Tile index={4} icon={LuEye} label="Visibility" value={`${visibilityKm} km`} hint={visibilityHint(visibilityKm)} />
        <Tile index={5} icon={LuCloudy} label="Clouds" value={`${clouds.all}%`} hint={clouds.all < 25 ? "Mostly clear" : clouds.all < 70 ? "Partly cloudy" : "Overcast"} />
      </dl>
    </section>
  );
}

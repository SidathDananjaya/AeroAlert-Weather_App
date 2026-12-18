"use client";

import { format } from "date-fns";
import { LuMapPin } from "react-icons/lu";
import { useEffect } from "react";
import HeroIcon from "@/components/dashboard/HeroIcon";
import WeatherScene from "@/components/dashboard/WeatherScene";
import { SCENE_SAMPLE, sceneFor, useSceneKind } from "@/lib/scene";
import type { CurrentWeather } from "@/types/weather";
import { toCityTime } from "@/utils/cityTime";
import { cn } from "@/utils/cn";
import { useNow } from "@/utils/useNow";
import { deg } from "@/utils/format";

type Props = {
  current: CurrentWeather;
  high: number;
  low: number;
  className?: string;
};

export default function CurrentConditions({ current, high, low, className }: Props) {
  const actual = current.weather[0];
  const kind = useSceneKind(actual.id, actual.icon);
  // A forced preview scene (development only) shows a matching icon and description.
  const condition = kind === sceneFor(actual.id, actual.icon) ? actual : SCENE_SAMPLE[kind];
  const localNow = toCityTime(useNow(), current.timezone);

  // Let the page-wide background glow take on the weather's mood.
  useEffect(() => {
    document.documentElement.dataset.weather = kind;
    return () => {
      delete document.documentElement.dataset.weather;
    };
  }, [kind]);

  return (
    <section
      aria-labelledby="current-heading"
      className={cn("glass relative overflow-hidden p-6 sm:p-8", className)}
    >
      {/* Animated backdrop: rain, snow, stars, clouds, fog or lightning */}
      <WeatherScene kind={kind} />

      <div className="relative flex h-full flex-col justify-between gap-8">
        <div>
          <p className="eyebrow inline-flex items-center gap-1.5">
            <LuMapPin aria-hidden className="h-3.5 w-3.5" />
            Right now
          </p>
          <h1 id="current-heading" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {current.name}
            {current.sys.country && <span className="text-slate-400 dark:text-slate-500">, {current.sys.country}</span>}
          </h1>
          <p className="text-muted mt-1 text-sm">
            <time dateTime={localNow.toISOString()}>{format(localNow, "EEEE, d MMMM · h:mm a")}</time> local time
          </p>
        </div>

        {/* Temperature and icon side by side on every screen size */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="flex items-start font-display leading-none tracking-tight">
              <span className="text-[5.5rem] font-medium tabular-nums sm:text-[7.5rem]">{deg(current.main.temp)}</span>
              <span className="text-gradient mt-2 text-4xl font-medium sm:mt-3 sm:text-5xl">°C</span>
            </p>
            <p className="mt-3 text-lg font-medium capitalize">{condition.description}</p>
            <p className="text-muted mt-1 text-sm tabular-nums">
              Feels like {deg(current.main.feels_like)}° <span aria-hidden>·</span> H {deg(high)}°{" "}
              <span aria-hidden>·</span> L {deg(low)}°
            </p>
          </div>
          <HeroIcon kind={kind} conditionId={condition.id} icon={condition.icon} label={condition.description} />
        </div>
      </div>
    </section>
  );
}

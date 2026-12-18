'use client'

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { LuCloudOff, LuRotateCw } from "react-icons/lu";
import Header from "@/components/Header";
import CurrentConditions from "@/components/dashboard/CurrentConditions";
import DailyForecast from "@/components/dashboard/DailyForecast";
import Highlights from "@/components/dashboard/Highlights";
import HourlyForecast from "@/components/dashboard/HourlyForecast";
import SunCycle from "@/components/dashboard/SunCycle";
import { fetchWeather, getErrorMessage } from "@/lib/weatherApi";
import { summarizeDays } from "@/lib/summarize";
import { cn } from "@/utils/cn";
import { placeAtom } from "./atom";

// Bento layout: phones stack; tablets use 2 columns; desktops use 3.
const GRID = "grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3";
const AREAS = {
  current: "md:col-span-2",
  highlights: "",
  sun: "lg:order-last",
  hourly: "md:col-span-2 lg:col-span-3",
  daily: "md:col-span-2",
};

export default function Home() {
  const place = useAtomValue(placeAtom);

  // While a new city loads, keep showing the previous one (dimmed) instead of a blank page.
  const { data, error, isPending, isPlaceholderData, refetch, isRefetching } = useQuery({
    queryKey: ["weather", place],
    queryFn: () => fetchWeather(place),
    placeholderData: keepPreviousData,
  });

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-3 pb-12 pt-5 sm:px-6 sm:pt-6 lg:px-8">
        {isPending ? (
          <DashboardSkeleton />
        ) : error && !data ? (
          <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} retrying={isRefetching} />
        ) : data ? (
          <div
            // A new city remounts the cards, so their entrance animations play again.
            key={`${data.current.name}|${data.current.sys.country}`}
            aria-busy={isPlaceholderData}
            className={cn(GRID, "transition-opacity duration-300", isPlaceholderData && "pointer-events-none opacity-50")}
          >
            {(() => {
              const days = summarizeDays(data.forecast, data.current);
              const today = days[0];
              return (
                <>
                  <CurrentConditions
                    current={data.current}
                    high={today?.max ?? data.current.main.temp_max}
                    low={today?.min ?? data.current.main.temp_min}
                    className={cn(AREAS.current, "motion-safe:animate-fade-up")}
                  />
                  <Highlights current={data.current} className={cn(AREAS.highlights, "motion-safe:animate-fade-up [animation-delay:80ms]")} />
                  <SunCycle current={data.current} className={cn(AREAS.sun, "motion-safe:animate-fade-up [animation-delay:240ms]")} />
                  <HourlyForecast
                    current={data.current}
                    forecast={data.forecast}
                    className={cn(AREAS.hourly, "motion-safe:animate-fade-up [animation-delay:160ms]")}
                  />
                  <DailyForecast days={days} className={cn(AREAS.daily, "motion-safe:animate-fade-up [animation-delay:200ms]")} />
                </>
              );
            })()}
          </div>
        ) : null}
      </main>
    </>
  );
}

function ErrorState({ message, onRetry, retrying }: { message: string; onRetry: () => void; retrying: boolean }) {
  return (
    <div role="alert" className="glass mx-auto mt-10 flex max-w-md flex-col items-center px-6 py-12 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-rose-500/10 text-rose-500 dark:text-rose-300">
        <LuCloudOff aria-hidden className="h-7 w-7" />
      </span>
      <h1 className="mt-5 font-display text-2xl font-semibold">Weather unavailable</h1>
      <p className="text-muted mt-2 text-sm first-letter:uppercase">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 dark:ring-offset-midnight"
      >
        <LuRotateCw aria-hidden className={cn("h-4 w-4", retrying && "animate-spin")} />
        Try again
      </button>
    </div>
  );
}

function Bone({ className }: { className?: string }) {
  return <div className={cn("rounded-lg bg-slate-900/[0.07] dark:bg-white/[0.07]", className)} />;
}

function DashboardSkeleton() {
  return (
    <div className={cn(GRID, "animate-pulse")} role="status" aria-label="Loading weather">
      <div className={cn("glass flex min-h-[22rem] flex-col p-6 sm:p-8", AREAS.current)}>
        <Bone className="h-3 w-24" />
        <Bone className="mt-4 h-9 w-56" />
        <Bone className="mt-2 h-4 w-44" />
        <Bone className="mt-8 h-24 w-40" />
        <Bone className="mt-4 h-5 w-32" />
      </div>
      <div className={cn("glass grid grid-cols-2 content-start gap-3 p-6", AREAS.highlights)}>
        <Bone className="col-span-2 h-6 w-40" />
        {Array.from({ length: 6 }, (_, i) => (
          <Bone key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
      <div className={cn("glass p-6", AREAS.sun)}>
        <Bone className="h-6 w-36" />
        <Bone className="mx-auto mt-6 h-28 w-full max-w-[17rem] rounded-t-full" />
      </div>
      <div className={cn("glass p-6", AREAS.hourly)}>
        <Bone className="h-6 w-36" />
        <div className="mt-4 flex gap-2.5 overflow-hidden">
          {Array.from({ length: 9 }, (_, i) => (
            <Bone key={i} className="h-36 min-w-[5rem] flex-1 rounded-2xl" />
          ))}
        </div>
      </div>
      <div className={cn("glass space-y-4 p-6", AREAS.daily)}>
        <Bone className="h-6 w-36" />
        {Array.from({ length: 5 }, (_, i) => (
          <Bone key={i} className="h-10" />
        ))}
      </div>
    </div>
  );
}

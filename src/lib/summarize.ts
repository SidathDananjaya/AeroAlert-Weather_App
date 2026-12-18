import { format } from "date-fns";
import type { CurrentWeather, Forecast, ForecastEntry } from "@/types/weather";
import { toCityTime } from "@/utils/cityTime";

export interface DaySummary {
  key: string;
  label: string;
  date: string;
  min: number;
  max: number;
  pop: number;
  conditionId: number;
  icon: string;
  description: string;
}

/**
 * Groups the 3-hourly forecast into city-local days (today first, up to 5),
 * taking each day's lowest and highest temperature, highest rain chance,
 * and the conditions closest to midday.
 */
export function summarizeDays(forecast: Forecast, current: CurrentWeather): DaySummary[] {
  const tz = forecast.city.timezone;
  const groups = new Map<string, ForecastEntry[]>();
  for (const entry of forecast.list) {
    const key = format(toCityTime(entry.dt, tz), "yyyy-MM-dd");
    groups.set(key, [...(groups.get(key) ?? []), entry]);
  }

  const todayKey = format(toCityTime(current.dt, tz), "yyyy-MM-dd");
  if (!groups.has(todayKey)) groups.set(todayKey, []);

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, 5)
    .map(([key, entries]) => {
      const isToday = key === todayKey;
      const temps = entries.flatMap((e) => [e.main.temp_min, e.main.temp_max]);
      if (isToday) temps.push(current.main.temp);

      const midday =
        entries.reduce<ForecastEntry | undefined>((best, e) => {
          const distance = Math.abs(toCityTime(e.dt, tz).getHours() - 13);
          return !best || distance < Math.abs(toCityTime(best.dt, tz).getHours() - 13) ? e : best;
        }, undefined);
      const condition = isToday || !midday ? current.weather[0] : midday.weather[0];
      const day = toCityTime(entries[0]?.dt ?? current.dt, tz);

      return {
        key,
        label: isToday ? "Today" : format(day, "EEE"),
        date: format(day, "d MMM"),
        min: Math.min(...temps),
        max: Math.max(...temps),
        pop: Math.max(0, ...entries.map((e) => e.pop ?? 0)),
        conditionId: condition.id,
        icon: isToday ? condition.icon : condition.icon.replace(/n$/, "d"),
        description: condition.description,
      };
    });
}

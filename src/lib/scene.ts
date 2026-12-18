import { useSyncExternalStore } from "react";

/** The animated scene shown for a weather condition. */
export type SceneKind =
  | "clear-day"
  | "clear-night"
  | "clouds-day"
  | "clouds-night"
  | "drizzle"
  | "rain"
  | "heavy-rain"
  | "storm"
  | "snow"
  | "fog";

export const SCENE_KINDS: SceneKind[] = [
  "clear-day",
  "clear-night",
  "clouds-day",
  "clouds-night",
  "drizzle",
  "rain",
  "heavy-rain",
  "storm",
  "snow",
  "fog",
];

/** A representative condition for each scene, used when previewing a scene. */
export const SCENE_SAMPLE: Record<SceneKind, { id: number; icon: string; description: string }> = {
  "clear-day": { id: 800, icon: "01d", description: "clear sky" },
  "clear-night": { id: 800, icon: "01n", description: "clear sky" },
  "clouds-day": { id: 803, icon: "04d", description: "broken clouds" },
  "clouds-night": { id: 801, icon: "02n", description: "few clouds" },
  drizzle: { id: 300, icon: "09d", description: "light drizzle" },
  rain: { id: 500, icon: "10d", description: "light rain" },
  "heavy-rain": { id: 502, icon: "10d", description: "heavy rain" },
  storm: { id: 211, icon: "11d", description: "thunderstorm" },
  snow: { id: 601, icon: "13d", description: "snow" },
  fog: { id: 741, icon: "50d", description: "fog" },
};

/** Maps an OpenWeather condition id and icon code ("10d", "01n", ...) to a scene. */
export function sceneFor(conditionId: number, icon: string): SceneKind {
  const night = icon.endsWith("n");
  if (conditionId >= 200 && conditionId < 300) return "storm";
  if (conditionId >= 300 && conditionId < 400) return "drizzle";
  if (conditionId >= 500 && conditionId < 600) return conditionId >= 502 ? "heavy-rain" : "rain";
  if (conditionId >= 600 && conditionId < 700) return "snow";
  if (conditionId >= 700 && conditionId < 800) return "fog";
  if (conditionId === 800) return night ? "clear-night" : "clear-day";
  return night ? "clouds-night" : "clouds-day";
}

const noopSubscribe = () => () => {};
const readPreview = () => new URLSearchParams(window.location.search).get("preview");
const readNothing = () => null;

/**
 * The scene for the current conditions. In development, `?preview=rain`
 * (or any other SceneKind) forces a scene so every animation can be checked.
 */
export function useSceneKind(conditionId: number, icon: string): SceneKind {
  const preview = useSyncExternalStore(noopSubscribe, readPreview, readNothing);
  if (process.env.NODE_ENV !== "production" && preview && (SCENE_KINDS as string[]).includes(preview)) {
    return preview as SceneKind;
  }
  return sceneFor(conditionId, icon);
}

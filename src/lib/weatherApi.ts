import axios from "axios";
import type { Place } from "@/app/atom";
import type { CitySuggestion, CurrentWeather, Forecast, WeatherBundle } from "@/types/weather";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = process.env.NEXT_PUBLIC_WEATHER_KEY;

function placeParams(place: Place) {
  return "q" in place ? { q: place.q } : { lat: place.lat, lon: place.lon };
}

/** Current conditions and the 5-day / 3-hour forecast, in metric units. */
export async function fetchWeather(place: Place): Promise<WeatherBundle> {
  const params = { ...placeParams(place), appid: API_KEY, units: "metric" };
  const [current, forecast] = await Promise.all([
    axios.get<CurrentWeather>(`${BASE_URL}/weather`, { params }),
    axios.get<Forecast>(`${BASE_URL}/forecast`, { params }),
  ]);
  return { current: current.data, forecast: forecast.data };
}

interface FindResponse {
  list: { id: number; name: string; sys: { country: string }; coord: { lat: number; lon: number } }[];
}

/** Cities whose name matches the query, without duplicates. */
export async function searchCities(query: string, signal?: AbortSignal): Promise<CitySuggestion[]> {
  const { data } = await axios.get<FindResponse>(`${BASE_URL}/find`, {
    params: { q: query, appid: API_KEY },
    signal,
  });
  const seen = new Set<string>();
  return data.list
    .map((item) => ({
      id: item.id,
      name: item.name,
      country: item.sys.country,
      lat: item.coord.lat,
      lon: item.coord.lon,
    }))
    .filter((city) => {
      const key = `${city.name}|${city.country}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 6);
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) return "The weather API key is missing or invalid.";
    return error.response?.data?.message ?? error.message;
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}

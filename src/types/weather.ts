export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

interface MainReadings {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
}

interface Wind {
  speed: number;
  deg: number;
  gust?: number;
}

/** Response of /data/2.5/weather (current conditions). */
export interface CurrentWeather {
  dt: number;
  timezone: number;
  name: string;
  visibility?: number;
  weather: WeatherCondition[];
  main: MainReadings;
  wind: Wind;
  clouds: { all: number };
  sys: { country: string; sunrise: number; sunset: number };
}

/** One 3-hour step of /data/2.5/forecast. */
export interface ForecastEntry {
  dt: number;
  main: MainReadings;
  weather: WeatherCondition[];
  clouds: { all: number };
  wind: Wind;
  visibility?: number;
  pop: number;
  dt_txt: string;
}

export interface Forecast {
  list: ForecastEntry[];
  city: {
    name: string;
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface CitySuggestion {
  id: number;
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface WeatherBundle {
  current: CurrentWeather;
  forecast: Forecast;
}

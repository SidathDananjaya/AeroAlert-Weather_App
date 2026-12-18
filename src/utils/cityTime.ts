/** @format */

/**
 * Converts a UNIX timestamp (seconds) into a Date whose local fields
 * (hours, day, ...) show the wall-clock time in the city, given the city's
 * UTC offset in seconds from the OpenWeather API (`city.timezone`).
 * Pass the result to date-fns `format` to display city-local times.
 */
export function toCityTime(unixSeconds: number, timezoneOffsetSeconds: number): Date {
  const shifted = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return new Date(shifted.getTime() + shifted.getTimezoneOffset() * 60_000);
}

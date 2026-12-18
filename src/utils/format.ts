/** Whole degrees, avoiding "-0". */
export function deg(value: number): number {
  const rounded = Math.round(value);
  return Object.is(rounded, -0) ? 0 : rounded;
}

/** Metres per second to km/h. */
export function windKmh(metersPerSecond: number): number {
  return Math.round(metersPerSecond * 3.6);
}

/** Wind bearing in degrees to an 8-point compass label. */
export function compass(bearing: number): string {
  const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return points[Math.round(bearing / 45) % 8];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

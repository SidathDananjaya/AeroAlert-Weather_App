/** @format */

import { atom } from "jotai";

/** A city name, or exact coordinates (from a suggestion or the user's location). */
export type Place = { q: string } | { lat: number; lon: number };

export const placeAtom = atom<Place>({ q: "London" });

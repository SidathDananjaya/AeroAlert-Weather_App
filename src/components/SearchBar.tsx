"use client";

import axios from "axios";
import { useSetAtom } from "jotai";
import React, { useEffect, useId, useRef, useState } from "react";
import { LuLoaderCircle, LuLocateFixed, LuMapPin, LuSearch } from "react-icons/lu";
import { placeAtom } from "@/app/atom";
import { searchCities } from "@/lib/weatherApi";
import type { CitySuggestion } from "@/types/weather";
import { cn } from "@/utils/cn";

export default function SearchBar() {
    const setPlace = useSetAtom(placeAtom);
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [busy, setBusy] = useState<"search" | "locate" | null>(null);
    const [error, setError] = useState("");
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const requestRef = useRef<AbortController | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = useId();
    const listId = useId();

    useEffect(() => () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        requestRef.current?.abort();
    }, []);

    function cancelPending() {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        requestRef.current?.abort();
    }

    async function loadSuggestions(value: string) {
        const controller = new AbortController();
        requestRef.current = controller;
        try {
            const cities = await searchCities(value, controller.signal);
            setSuggestions(cities);
            setActiveIndex(-1);
            setOpen(cities.length > 0);
        } catch (err) {
            if (!axios.isCancel(err)) {
                setSuggestions([]);
                setOpen(false);
            }
        }
    }

    function handleChange(value: string) {
        setQuery(value);
        setError("");
        cancelPending();
        if (value.trim().length >= 3) {
            // Wait until the user pauses typing before calling the API.
            debounceRef.current = setTimeout(() => loadSuggestions(value.trim()), 300);
        } else {
            setSuggestions([]);
            setOpen(false);
        }
    }

    function selectCity(city: CitySuggestion) {
        cancelPending();
        setQuery(`${city.name}, ${city.country}`);
        setOpen(false);
        setError("");
        setPlace({ lat: city.lat, lon: city.lon });
        inputRef.current?.blur();
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (open && activeIndex >= 0 && suggestions[activeIndex]) {
            selectCity(suggestions[activeIndex]);
            return;
        }
        const value = query.trim();
        if (!value) return;
        cancelPending();
        setOpen(false);
        setBusy("search");
        try {
            // Check the city exists before switching to it, so a typo can't break the page.
            const [best] = await searchCities(value);
            if (best) selectCity(best);
            else setError(`We couldn't find "${value}". Try another spelling.`);
        } catch {
            setError("Search is unavailable right now. Please try again.");
        } finally {
            setBusy(null);
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Escape") {
            setOpen(false);
            return;
        }
        if (!suggestions.length || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
        e.preventDefault();
        setOpen(true);
        const step = e.key === "ArrowDown" ? 1 : -1;
        setActiveIndex((i) => (i + step + suggestions.length) % suggestions.length);
    }

    function useMyLocation() {
        if (!navigator.geolocation) {
            setError("Your browser doesn't support location access.");
            return;
        }
        setBusy("locate");
        setError("");
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setPlace({ lat: coords.latitude, lon: coords.longitude });
                setQuery("");
                setBusy(null);
            },
            () => {
                setError("Location access was denied. Search for a city instead.");
                setBusy(null);
            },
            { timeout: 10_000 }
        );
    }

    const showList = open && suggestions.length > 0;

    return (
        <form role="search" onSubmit={handleSubmit} className="relative">
            <label htmlFor={inputId} className="sr-only">
                Search for a city
            </label>
            <LuSearch
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
            />
            <input
                ref={inputRef}
                id={inputId}
                type="search"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={showList}
                aria-controls={listId}
                aria-activedescendant={showList && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
                aria-invalid={error ? true : undefined}
                autoComplete="off"
                enterKeyHint="search"
                placeholder="Search any city…"
                value={query}
                onChange={(e) => handleChange(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => suggestions.length > 0 && setOpen(true)}
                onBlur={() => setOpen(false)}
                className="h-11 w-full rounded-xl border border-slate-900/10 bg-white/80 pl-10 pr-12 text-base text-slate-900 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-500 focus:border-sky-400 focus:ring-4 focus:ring-sky-400/15 md:text-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-400/60 [&::-webkit-search-cancel-button]:hidden"
            />
            <div className="absolute right-0.5 top-1/2 -translate-y-1/2">
                {busy === "search" ? (
                    <span className="grid h-10 w-10 place-items-center" role="status" aria-label="Searching">
                        <LuLoaderCircle className="h-4 w-4 animate-spin text-sky-500" />
                    </span>
                ) : (
                    <button
                        type="button"
                        onClick={useMyLocation}
                        disabled={busy !== null}
                        aria-label="Use my current location"
                        title="Use my current location"
                        className="icon-button h-10 w-10 rounded-[0.6rem]"
                    >
                        {busy === "locate" ? (
                            <LuLoaderCircle className="h-4 w-4 animate-spin text-sky-500" />
                        ) : (
                            <LuLocateFixed className="h-4 w-4" />
                        )}
                    </button>
                )}
            </div>

            {showList && (
                <ul
                    id={listId}
                    role="listbox"
                    aria-label="City suggestions"
                    // Keep focus in the input so a click registers before blur closes the list.
                    onMouseDown={(e) => e.preventDefault()}
                    className="glass absolute inset-x-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-2xl p-1.5 dark:bg-[#0d1322]/95"
                >
                    {suggestions.map((city, i) => (
                        <li
                            key={city.id}
                            id={`${listId}-${i}`}
                            role="option"
                            aria-selected={i === activeIndex}
                            onClick={() => selectCity(city)}
                            onMouseEnter={() => setActiveIndex(i)}
                            className={cn(
                                "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-150",
                                i === activeIndex ? "bg-sky-500/10 text-slate-900 dark:bg-white/10 dark:text-white" : "text-slate-700 dark:text-slate-300"
                            )}
                        >
                            <LuMapPin aria-hidden className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-300" />
                            <span className="font-medium">{city.name}</span>
                            <span className="ml-auto text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                                {city.country}
                            </span>
                        </li>
                    ))}
                </ul>
            )}

            {error && (
                <p
                    role="alert"
                    className="absolute inset-x-0 top-full z-50 mt-2 rounded-xl border border-rose-500/20 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 shadow-lg dark:bg-[#2a1018] dark:text-rose-200"
                >
                    {error}
                </p>
            )}
        </form>
    );
}

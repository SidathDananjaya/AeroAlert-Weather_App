"use client";

import { useSyncExternalStore } from "react";
import { LuMoonStar, LuSun } from "react-icons/lu";

// The theme lives on <html class="dark">, set before paint by the inline script in layout.tsx.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => true;

export default function ThemeToggle() {
    const darkMode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    function toggle() {
        const next = !darkMode;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
    }

    return (
        <button
            type="button"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Light mode" : "Dark mode"}
            className="icon-button"
            onClick={toggle}
        >
            {darkMode ? <LuSun className="h-5 w-5" /> : <LuMoonStar className="h-5 w-5" />}
        </button>
    );
}

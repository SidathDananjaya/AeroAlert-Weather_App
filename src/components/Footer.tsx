import { LuHeart } from "react-icons/lu";
import CurrentYear from "./CurrentYear";

const linkClass =
  "rounded font-medium text-slate-900 underline decoration-slate-900/20 underline-offset-4 transition-colors duration-200 hover:decoration-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-white dark:decoration-white/25 dark:hover:decoration-sky-300";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-900/[0.06] dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center text-sm text-slate-600 sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8 dark:text-slate-400">
        <p>
          © <CurrentYear /> AeroAlert. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5">
          Crafted with
          <LuHeart aria-hidden className="h-4 w-4 fill-rose-500 text-rose-500" />
          <span className="sr-only">love</span>
          by
          <a href="https://sidath.pages.dev" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Sidath
          </a>
        </p>
        <p>
          Weather data by{" "}
          <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer" className={linkClass}>
            OpenWeather
          </a>
        </p>
      </div>
    </footer>
  );
}

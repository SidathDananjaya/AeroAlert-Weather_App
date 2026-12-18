<div align="center">

# AeroAlert

**Weather, beautifully forecast.**

Live conditions, the next 24 hours and a 5-day forecast for any city in the world,
with animations that change with the weather outside.

**[🌐 Live site: aeroalert-wapp.netlify.app](https://aeroalert-wapp.netlify.app/)**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployed_on-Netlify-00C7B7?logo=netlify&logoColor=white)

</div>

| Rainy day | Clear sky |
| :---: | :---: |
| ![AeroAlert showing light rain in London with falling raindrops](docs/screenshots/rain.png) | ![AeroAlert showing a clear sky with the rising sun and light rays](docs/screenshots/clear-day.png) |

## Features

- **Weather that moves:** the main card animates to match the real conditions: falling rain with splashes, a rising sun with light rays, twinkling stars, drifting clouds, snow, fog and lightning.
- **Right now:** temperature, feels-like, today's high and low, and the city's live local time.
- **Today's highlights:** humidity, wind speed and direction, pressure, visibility and cloud cover, each with a plain-language note.
- **Next 24 hours:** 3-hour steps with the chance of rain.
- **5-day forecast:** each day's low and high on a shared temperature scale.
- **Sun & daylight:** an arc showing where the sun is now, with sunrise, sunset and hours of daylight.
- **City search:** suggestions with country codes, keyboard navigation (↑ ↓ Enter Esc), and a "use my location" button.
- **Times in the city's own time zone,** wherever you are.
- **Dark (night) mode by default,** with a light mode toggle that's remembered.
- **Works on any device,** from small phones to large desktops.
- **Accessible:** screen-reader labels, visible keyboard focus, 44px touch targets, and respect for the "reduce motion" setting.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) and [React 19](https://react.dev/) |
| Language | TypeScript |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) with pure-CSS animations |
| Data fetching | [TanStack Query 5](https://tanstack.com/query) and [Axios](https://axios-http.com/) |
| State | [Jotai](https://jotai.org/) |
| Icons | [Lucide](https://lucide.dev/) via [react-icons](https://react-icons.github.io/react-icons/) |
| Fonts | Playfair Display and Inter via `next/font` |
| Weather data | [OpenWeather API](https://openweathermap.org/api) |
| Hosting | [Netlify](https://www.netlify.com/) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.9 or newer** (22 recommended, as in `.nvmrc`)
- A free [OpenWeather API key](https://home.openweathermap.org/api_keys). New keys can take up to 2 hours to start working.

### Setup

```bash
# 1. Get the code
git clone https://github.com/SidathDananjaya/AeroAlert-Weather_App.git
cd AeroAlert-Weather_App

# 2. Install dependencies
npm install

# 3. Add your API key
cp .env.example .env.local
#    then open .env.local and set NEXT_PUBLIC_WEATHER_KEY=your_key

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the production version |
| `npm run start` | Serves the production build locally (run `build` first) |
| `npm run lint` | Checks the code with ESLint |

## Testing guide

### Preview every weather animation with `?preview=`

The real weather only shows one condition at a time. To see any animation on demand, add
`?preview=` to the address while the **development server** is running (`npm run dev`):

| Scene | Link | What you'll see |
| --- | --- | --- |
| Clear (day) | [`/?preview=clear-day`](http://localhost:3000/?preview=clear-day) | The sun rises into place, then turns slowly with light rays and a warm glow |
| Clear (night) | [`/?preview=clear-night`](http://localhost:3000/?preview=clear-night) | A glowing moon and twinkling stars |
| Cloudy (day) | [`/?preview=clouds-day`](http://localhost:3000/?preview=clouds-day) | Soft clouds drifting across the card |
| Cloudy (night) | [`/?preview=clouds-night`](http://localhost:3000/?preview=clouds-night) | Drifting clouds with stars |
| Drizzle | [`/?preview=drizzle`](http://localhost:3000/?preview=drizzle) | Light, slow, fine raindrops |
| Rain | [`/?preview=rain`](http://localhost:3000/?preview=rain) | Wind-blown raindrops with splashes |
| Heavy rain | [`/?preview=heavy-rain`](http://localhost:3000/?preview=heavy-rain) | Dense, fast rain under darker clouds |
| Thunderstorm | [`/?preview=storm`](http://localhost:3000/?preview=storm) | Heavy rain with lightning flashes and violet tones |
| Snow | [`/?preview=snow`](http://localhost:3000/?preview=snow) | Glowing snowflakes swaying as they fall |
| Fog / mist | [`/?preview=fog`](http://localhost:3000/?preview=fog) | Bands of fog drifting back and forth |

The preview changes the main card's animation, icon and description, and the page's
background glow. The numbers stay those of the real city.

> **Note:** `?preview=` only works in development. On the live site it is ignored, so
> visitors always see the real weather. Remove it from the address to return to live data.

### Other things to check

- **Real conditions:** search for cities with different weather or time of day, for example
  *Kandy*, *Tokyo*, *Reykjavik* or *Dubai*. The times shown are each city's own local time.
- **City change animations:** when you switch cities, the cards replay their entrance
  animations, the 5-day bars grow in, and the sun travels along the daylight arc.
- **Search:** suggestions appear once a full city name is typed. Use ↑ ↓ and Enter to pick
  one, and Esc to close the list. A misspelled city shows "We couldn't find…".
- **Your location:** click the target icon in the search box and allow location access.
- **Themes:** the app opens in dark mode. Use the sun/moon button for light mode; the
  choice is remembered on reload. To get the default back, run `localStorage.removeItem("theme")`
  in the browser console.
- **Phones and tablets:** open DevTools (`F12`), turn on the device toolbar
  (`Ctrl+Shift+M`, or `Cmd+Shift+M` on a Mac) and try widths of 375px, 768px, 1024px and 1440px.
  The page should never scroll sideways.
- **Reduced motion:** in Chrome DevTools, open *More tools → Rendering* and set
  *Emulate CSS media feature prefers-reduced-motion* to `reduce`. Everything should stay
  still while keeping the weather's colour tint.

## Project structure

```text
src/
├── app/
│   ├── layout.tsx          # Fonts, default dark theme, background glow, footer
│   ├── page.tsx            # Dashboard layout, loading and error states
│   ├── providers.tsx       # TanStack Query setup
│   ├── atom.ts             # Selected place (city name or coordinates)
│   └── globals.css         # Design tokens and all animations
├── components/
│   ├── Header.tsx, SearchBar.tsx, ThemeToggle.tsx, Footer.tsx
│   ├── WeatherIcon.tsx     # Maps OpenWeather conditions to icons
│   └── dashboard/
│       ├── CurrentConditions.tsx, WeatherScene.tsx, HeroIcon.tsx
│       ├── Highlights.tsx, HourlyForecast.tsx, DailyForecast.tsx, SunCycle.tsx
├── lib/
│   ├── weatherApi.ts       # OpenWeather requests
│   ├── summarize.ts        # Turns 3-hour steps into daily summaries
│   └── scene.ts            # Picks the animation for a condition (and ?preview=)
├── types/weather.ts        # API response types
└── utils/                  # Time zones, formatting, live clock, helpers
```

## Deployment (Netlify)

The live site deploys from the `main` branch.

1. **Build command:** `npm run build`. Netlify's Next.js runtime is detected automatically.
2. **Node version:** taken from `.nvmrc` (22). If needed, set the environment variable `NODE_VERSION` = `22`.
3. **API key:** add `NEXT_PUBLIC_WEATHER_KEY` under *Site configuration → Environment variables*.

> Because the key starts with `NEXT_PUBLIC_`, it is included in the browser code and is
> visible to visitors. That's normal for OpenWeather's free tier, but don't reuse the key
> anywhere it needs to stay secret.

## Credits

- Weather data by [OpenWeather](https://openweathermap.org/)
- Icons by [Lucide](https://lucide.dev/)
- Crafted with ♥ by [Sidath](https://sidath.pages.dev)

import type { IconType } from "react-icons";
import {
    LuCloud,
    LuCloudDrizzle,
    LuCloudFog,
    LuCloudHail,
    LuCloudLightning,
    LuCloudMoon,
    LuCloudRain,
    LuCloudSnow,
    LuCloudSun,
    LuCloudy,
    LuMoon,
    LuSun,
} from "react-icons/lu";
import { cn } from "@/utils/cn";

type Props = {
    /** OpenWeather condition id, e.g. 800 for clear sky. */
    conditionId: number;
    /** OpenWeather icon code, e.g. "01n"; its last letter tells day from night. */
    icon: string;
    /** Description for screen readers; omit for decorative use. */
    label?: string;
    className?: string;
};

function pickIcon(id: number, night: boolean): { Icon: IconType; tone: string } {
    const sun = "text-amber-500 dark:text-amber-300";
    const moon = "text-indigo-500 dark:text-indigo-200";
    const cloud = "text-slate-500 dark:text-slate-300";
    const rain = "text-sky-500 dark:text-sky-300";

    if (id >= 200 && id < 300) return { Icon: LuCloudLightning, tone: "text-violet-500 dark:text-violet-300" };
    if (id >= 300 && id < 400) return { Icon: LuCloudDrizzle, tone: rain };
    if (id === 511) return { Icon: LuCloudHail, tone: rain };
    if (id >= 500 && id < 600) return { Icon: LuCloudRain, tone: rain };
    if (id >= 600 && id < 700) return { Icon: LuCloudSnow, tone: "text-sky-400 dark:text-sky-100" };
    if (id >= 700 && id < 800) return { Icon: LuCloudFog, tone: cloud };
    if (id === 800) return night ? { Icon: LuMoon, tone: moon } : { Icon: LuSun, tone: sun };
    if (id === 801) return night ? { Icon: LuCloudMoon, tone: moon } : { Icon: LuCloudSun, tone: sun };
    if (id === 802) return { Icon: LuCloud, tone: cloud };
    return { Icon: LuCloudy, tone: cloud };
}

export default function WeatherIcon({ conditionId, icon, label, className }: Props) {
    const { Icon, tone } = pickIcon(conditionId, icon.endsWith("n"));
    return (
        <Icon
            className={cn("shrink-0", tone, className)}
            strokeWidth={1.5}
            aria-hidden={label ? undefined : true}
            role={label ? "img" : undefined}
            aria-label={label}
        />
    );
}

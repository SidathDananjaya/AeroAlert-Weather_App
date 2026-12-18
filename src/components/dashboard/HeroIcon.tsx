import WeatherIcon from "@/components/WeatherIcon";
import type { SceneKind } from "@/lib/scene";
import { cn } from "@/utils/cn";

const ICON_SIZE = "h-24 w-24 sm:h-40 sm:w-40 lg:h-44 lg:w-44";

/** The large current-conditions icon, animated to suit the weather. */
export default function HeroIcon({
  kind,
  conditionId,
  icon,
  label,
}: {
  kind: SceneKind;
  conditionId: number;
  icon: string;
  label: string;
}) {
  const sunny = kind === "clear-day";
  const moonlit = kind === "clear-night";

  return (
    // The sun rises into place on load; every other icon gently floats.
    <div className={cn("relative mb-2 grid shrink-0 place-items-center", sunny ? "sun-rise" : "icon-float")}>
      {sunny && (
        <>
          <div className="sun-rays absolute -inset-[60%] rounded-full" />
          <div className="sun-glow absolute inset-[5%] rounded-full bg-amber-300/50 blur-2xl dark:bg-amber-400/30" />
        </>
      )}
      {moonlit && <div className="moon-glow absolute inset-[10%] rounded-full bg-indigo-300/50 blur-2xl dark:bg-indigo-300/25" />}
      {kind === "storm" && <div className="lightning absolute inset-[15%] rounded-full bg-violet-300/60 blur-2xl" />}

      <WeatherIcon
        conditionId={conditionId}
        icon={icon}
        label={label}
        className={cn(
          "relative drop-shadow-[0_8px_30px_rgba(56,189,248,0.25)]",
          ICON_SIZE,
          sunny && "spin-slow drop-shadow-[0_0_40px_rgba(251,191,36,0.45)]"
        )}
      />
    </div>
  );
}

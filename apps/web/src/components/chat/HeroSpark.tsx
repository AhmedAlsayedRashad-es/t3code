import { cn } from "~/lib/utils";

const RAY_COUNT = 12;

/** A warm, hand-drawn-feeling starburst that greets a new chat. */
export function HeroSpark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cn("shrink-0 text-primary", className)}
      fill="currentColor"
    >
      {Array.from({ length: RAY_COUNT }, (_, index) => {
        const long = index % 2 === 0;
        return (
          <rect
            key={index}
            x={22.25}
            y={long ? 2 : 6}
            width={3.5}
            height={long ? 21 : 17}
            rx={1.75}
            transform={`rotate(${(360 / RAY_COUNT) * index + (long ? 0 : 4)} 24 24)`}
          />
        );
      })}
    </svg>
  );
}

import { useState } from "react";
import { NavButton } from "./NavButton";
import { hashOfStop } from "./tourHash";
import { TOUR_STOPS } from "./tourStops";

/** The previous and next buttons, the step counter, and a list for jumping to any stop. */
export function TourNav({
  index,
  count,
  onPrevious,
  onNext,
}: {
  index: number;
  count: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const [isListOpen, setIsListOpen] = useState(false);
  return (
    <nav
      aria-label="Tour"
      className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/90 p-1.5 text-stone-900 shadow-lg backdrop-blur-sm"
    >
      <NavButton
        label="Previous stop"
        disabled={index === 0}
        onClick={onPrevious}
      >
        ←
      </NavButton>
      <span className="min-w-14 text-center text-lg tabular-nums">
        {index + 1} / {count}
      </span>
      <NavButton
        label="Next stop"
        disabled={index === count - 1}
        onClick={onNext}
      >
        →
      </NavButton>
      <button
        type="button"
        aria-expanded={isListOpen}
        onClick={() => setIsListOpen(!isListOpen)}
        className="h-11 rounded-full px-4 text-base font-medium hover:bg-stone-100"
      >
        Stops
      </button>
      {isListOpen && (
        <ul className="absolute bottom-full left-1/2 mb-2 w-64 -translate-x-1/2 rounded-xl bg-white/95 py-2 shadow-lg">
          {TOUR_STOPS.map((stop, stopIndex) => (
            <li key={stop.id}>
              <a
                href={hashOfStop(stop.id) || "#"}
                aria-current={stopIndex === index ? "step" : undefined}
                onClick={() => setIsListOpen(false)}
                className="block px-4 py-2 text-base hover:bg-stone-100 aria-[current=step]:font-semibold aria-[current=step]:text-amber-700"
              >
                {stop.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

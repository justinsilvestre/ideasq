import { NavButton } from "./NavButton";
import { TourJumpMenu } from "./TourJumpMenu";

/** The previous and next buttons, the step counter, and a menu for jumping to any stop. */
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
      <TourJumpMenu index={index} />
    </nav>
  );
}

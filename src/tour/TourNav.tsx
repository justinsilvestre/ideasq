import { NavButton } from "./NavButton";
import { ViewMenu } from "../viewMenu/ViewMenu";

/**
 * The previous and next buttons, the step counter, and the menu of every view.
 * While the viewer explores freely, only the menu is shown.
 */
export function TourNav({
  index,
  count,
  viewId,
  isExploring,
  onPrevious,
  onNext,
}: {
  index: number;
  count: number;
  viewId: string;
  isExploring: boolean;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <nav
      aria-label="Tour"
      className="pointer-events-auto absolute inset-x-0 bottom-4 mx-auto flex w-fit items-center gap-1 rounded-full bg-white/95 p-1.5 text-stone-900 shadow-lg"
    >
      {!isExploring && (
        <>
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
        </>
      )}
      <ViewMenu currentViewId={viewId} />
    </nav>
  );
}

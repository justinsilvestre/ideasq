import { NavButton } from "./NavButton";
import { ViewMenu } from "../viewMenu/ViewMenu";

/**
 * The previous and next buttons, the step counter, a button that returns the camera to the current view, and the menu of every view.
 * While the viewer explores freely, only the reset button and the menu are shown.
 */
export function TourNav({
  stopNoun,
  index,
  count,
  viewId,
  isExploring,
  onPrevious,
  onNext,
  onResetView,
}: {
  stopNoun: string;
  index: number;
  count: number;
  viewId: string;
  isExploring: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onResetView: () => void;
}) {
  return (
    <nav
      aria-label="Tour"
      className="pointer-events-auto absolute inset-x-0 bottom-4 mx-auto flex w-fit items-center gap-1 rounded-full bg-white/95 p-1.5 text-stone-900 shadow-lg"
    >
      {!isExploring && (
        <>
          <NavButton
            label={`Previous ${stopNoun}`}
            disabled={index === 0}
            onClick={onPrevious}
          >
            ←
          </NavButton>
          <span className="min-w-14 text-center text-lg tabular-nums">
            {index + 1} / {count}
          </span>
          <NavButton
            label={`Next ${stopNoun}`}
            disabled={index === count - 1}
            onClick={onNext}
          >
            →
          </NavButton>
        </>
      )}
      <NavButton label="Reset view" onClick={onResetView}>
        ↺
      </NavButton>
      <ViewMenu currentViewId={viewId} />
    </nav>
  );
}

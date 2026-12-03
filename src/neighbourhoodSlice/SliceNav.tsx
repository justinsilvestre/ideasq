import { NavButton } from "../tour/NavButton";
import { ViewMenu } from "../viewMenu/ViewMenu";
import { NEIGHBOURHOOD_VIEW_ID } from "../viewMenu/viewMenuSections";

/** A link back to the whole settlement, a button that returns the camera to the opening view, and the menu of every view. */
export function SliceNav({ onResetView }: { onResetView: () => void }) {
  return (
    <nav
      aria-label="Neighbourhood page"
      className="absolute inset-x-0 bottom-4 mx-auto flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-full bg-white/95 p-1.5 text-stone-900 shadow-lg"
    >
      <a
        href="./"
        className="flex h-11 items-center rounded-full px-4 font-medium whitespace-nowrap text-amber-800 hover:bg-stone-100"
      >
        <span aria-hidden className="mr-1.5">
          ←
        </span>
        The whole settlement
      </a>
      <NavButton label="Reset view" onClick={onResetView}>
        ↺
      </NavButton>
      <ViewMenu currentViewId={NEIGHBOURHOOD_VIEW_ID} base="./" />
    </nav>
  );
}

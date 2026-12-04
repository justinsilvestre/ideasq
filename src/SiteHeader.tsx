import clsx from "clsx";
import type { ReactNode } from "react";
import { useEffect, useId, useReducer, useRef } from "react";
import { SiteQrCode } from "./SiteQrCode";

/**
 * A page's title, its short `description` and how to move the view.
 * On a small screen the description folds away when its button is pressed or once the viewer touches the scene, leaving only the title.
 */
export function SiteHeader({
  title,
  description,
}: {
  title: string;
  description: ReactNode;
}) {
  const [isOpen, dispatch] = useReducer(openReducer, true);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const descriptionId = useId();
  useFoldOnPressElsewhere(isOpen, buttonRef, () => dispatch("close"));
  return (
    <header className="pointer-events-none absolute top-4 left-4 rounded-lg bg-white/70 px-5 py-4 text-stone-800 shadow-sm backdrop-blur-sm max-sm:top-3 max-sm:left-3 max-sm:max-w-[calc(100%-1.5rem)] max-sm:px-3 max-sm:py-2">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold max-sm:text-lg">{title}</h1>
        <SiteQrCode />
        <button
          ref={buttonRef}
          type="button"
          aria-label="About this site"
          aria-expanded={isOpen}
          aria-controls={descriptionId}
          onClick={() => dispatch("toggle")}
          className="pointer-events-auto -my-1 -mr-1 grid size-9 place-items-center rounded-full text-lg text-stone-600 hover:bg-white/80 sm:hidden"
        >
          <span aria-hidden>{isOpen ? "×" : "ⓘ"}</span>
        </button>
      </div>
      <div
        id={descriptionId}
        className={clsx(
          "mt-1 max-w-sm text-sm text-stone-600",
          !isOpen && "max-sm:hidden",
        )}
      >
        <p>{description}</p>
        <p className="mt-1 pointer-fine:hidden">
          Drag with one finger to turn the view, drag with two to move it, and
          pinch to zoom.
        </p>
        <p className="mt-1 pointer-coarse:hidden">
          Drag to turn the view, right-drag to move it, and scroll to zoom.
        </p>
      </div>
    </header>
  );
}

function openReducer(isOpen: boolean, action: "toggle" | "close") {
  return action === "toggle" ? !isOpen : false;
}

/** While `isOpen`, calls `fold` when the viewer presses anywhere but the button, such as on the scene. */
function useFoldOnPressElsewhere(
  isOpen: boolean,
  buttonRef: React.RefObject<HTMLElement | null>,
  fold: () => void,
) {
  const foldRef = useRef(fold);
  useEffect(() => {
    foldRef.current = fold;
  });
  useEffect(() => {
    if (!isOpen) return;
    const foldOnPressElsewhere = (event: PointerEvent) => {
      if (!buttonRef.current?.contains(event.target as Node)) foldRef.current();
    };
    window.addEventListener("pointerdown", foldOnPressElsewhere);
    return () =>
      window.removeEventListener("pointerdown", foldOnPressElsewhere);
  }, [isOpen, buttonRef]);
}

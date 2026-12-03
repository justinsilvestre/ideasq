import { useEffect, useId, useRef, useState } from "react";
import { hashOfStop } from "./tourHash";
import { TOUR_STOPS } from "./tourStops";

/**
 * A button that opens a list of every stop, for jumping straight to one.
 * The list closes when a stop is chosen, when the tour moves on by other means,
 * when the button is pressed again, on Escape, or on a tap or click anywhere else.
 */
export function TourJumpMenu({ index }: { index: number }) {
  const [openAtIndex, setOpenAtIndex] = useState<number>();
  const isOpen = openAtIndex === index;
  const close = () => setOpenAtIndex(undefined);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  useClosingGestures(isOpen, { menuRef, buttonRef, close });
  return (
    <div ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setOpenAtIndex(isOpen ? undefined : index)}
        className="flex h-11 items-center gap-2 rounded-full px-4 text-base font-medium hover:bg-stone-100 aria-expanded:bg-stone-100"
      >
        All buildings
        <span aria-hidden className="text-xs">
          {isOpen ? "▼" : "▲"}
        </span>
      </button>
      {isOpen && (
        <ul
          id={listId}
          className="absolute right-0 bottom-full mb-2 w-64 rounded-xl bg-white/95 py-2 shadow-lg"
        >
          {TOUR_STOPS.map((stop, stopIndex) => (
            <li key={stop.id}>
              <a
                href={hashOfStop(stop.id) || "#"}
                aria-current={stopIndex === index ? "step" : undefined}
                onClick={close}
                className="block px-4 py-2.5 text-base hover:bg-stone-100 aria-[current=step]:font-semibold aria-[current=step]:text-amber-700"
              >
                {stop.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** While the menu is open, closes it on Escape, returning focus to its button, or on a press outside it. */
function useClosingGestures(
  isOpen: boolean,
  {
    menuRef,
    buttonRef,
    close,
  }: {
    menuRef: React.RefObject<HTMLElement | null>;
    buttonRef: React.RefObject<HTMLElement | null>;
    close: () => void;
  },
) {
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeRef.current();
      buttonRef.current?.focus();
    };
    const closeOnPressOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) closeRef.current();
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnPressOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnPressOutside);
    };
  }, [isOpen, menuRef, buttonRef]);
}

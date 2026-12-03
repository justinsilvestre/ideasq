import clsx from "clsx";
import { useEffect, useId, useRef, useState } from "react";
import { ROUTES } from "../tour/tourRoutes";
import { viewMenuSections } from "./viewMenuSections";

/**
 * A button that opens a list of every view of the site: the tour's stops, the places to explore, free exploration and the neighbourhood page.
 * The list closes when a view is chosen, when the view changes by other means,
 * when the button is pressed again, on Escape, or on a tap or click anywhere else.
 * `base` is the path from this page to the settlement's page.
 * The list is docked to an edge of the screen rather than to the button, so that it stays clear of the middle of the view.
 * It is fixed in place, so none of the button's ancestors may have a transform or a backdrop filter.
 */
export function ViewMenu({
  currentViewId,
  base = "",
  dock = "bottomRight",
}: {
  currentViewId: string;
  base?: string;
  dock?: "bottomRight" | "topLeft";
}) {
  const [openAtViewId, setOpenAtViewId] = useState<string>();
  const isOpen = openAtViewId === currentViewId;
  const close = () => setOpenAtViewId(undefined);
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
        onClick={() => setOpenAtViewId(isOpen ? undefined : currentViewId)}
        className="flex h-11 items-center gap-2 rounded-full px-4 text-base font-medium hover:bg-stone-100 aria-expanded:bg-stone-100"
      >
        <span aria-hidden>☰</span>
        Menu
      </button>
      {isOpen && (
        <nav
          id={listId}
          aria-label="Views"
          className={clsx(
            "fixed z-20 w-72 overflow-y-auto rounded-xl bg-white/95 py-2 text-stone-900 shadow-lg max-sm:inset-x-3 max-sm:w-auto",
            dock === "bottomRight"
              ? "right-4 bottom-20 max-h-[calc(100dvh-6rem)]"
              : "top-16 left-3 max-h-[calc(100dvh-5rem)]",
          )}
        >
          {viewMenuSections(ROUTES, currentViewId, base).map((section) => (
            <section key={section.title} className="py-1">
              <h2 className="px-4 pt-1 pb-1 text-xs font-semibold tracking-wide text-stone-500 uppercase">
                {section.title}
              </h2>
              <ul>
                {section.entries.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={entry.href}
                      aria-current={entry.isCurrent ? "page" : undefined}
                      onClick={close}
                      className="block px-4 py-2 text-base hover:bg-stone-100 focus-visible:bg-stone-100 aria-[current=page]:font-semibold aria-[current=page]:text-amber-700"
                    >
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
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

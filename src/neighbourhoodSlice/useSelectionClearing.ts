import { useEffect, useRef } from "react";

/** Pointer travel, in pixels, beyond which a press counts as a drag rather than a click. */
const CLICK_TOLERANCE_PX = 5;

/**
 * Calls `clear` when the reader presses Escape or clicks empty space in the scene.
 * A click that ends an orbit drag does not count.
 * Returns the pointer handlers to place on the canvas.
 */
export function useSelectionClearing(clear: () => void) {
  const pressPoint = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const clearOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") clear();
    };
    window.addEventListener("keydown", clearOnEscape);
    return () => window.removeEventListener("keydown", clearOnEscape);
  }, [clear]);
  return {
    onPointerDown: (event: { clientX: number; clientY: number }) => {
      pressPoint.current = { x: event.clientX, y: event.clientY };
    },
    onPointerMissed: (event: MouseEvent) => {
      // Clicks on labels and markers drawn over the scene also reach here, so only clicks on the canvas itself count.
      if (!(event.target instanceof HTMLCanvasElement)) return;
      const travel = Math.hypot(
        event.clientX - pressPoint.current.x,
        event.clientY - pressPoint.current.y,
      );
      if (travel < CLICK_TOLERANCE_PX) clear();
    },
  };
}

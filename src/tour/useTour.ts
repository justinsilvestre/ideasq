import { useCallback, useEffect, useReducer } from "react";
import { hashOfStop, stopIdInHash } from "./tourHash";
import { tourReducer } from "./tourReducer";
import type { TourStop } from "./tourStops";
import { TOUR_STOPS } from "./tourStops";

const IDS = TOUR_STOPS.map((stop) => stop.id);

/** Keys that move the tour on or back. Presentation clickers send PageDown and PageUp. */
const NEXT_KEYS = ["ArrowRight", "PageDown"];
const PREVIOUS_KEYS = ["ArrowLeft", "PageUp"];

/**
 * Keeps track of the tour's current stop, moves between stops on the arrow and page keys,
 * and keeps the stop in the URL hash so that links open it and the browser's back button returns to the previous one.
 */
export function useTour() {
  const [state, dispatch] = useReducer(tourReducer, undefined, stateFromHash);
  const stop = stopAt(state.index);
  const next = useCallback(() => dispatch({ type: "next", ids: IDS }), []);
  const previous = useCallback(
    () => dispatch({ type: "previous", ids: IDS }),
    [],
  );

  useEffect(() => {
    const showStopInHash = () => {
      const id = stopIdInHash(window.location.hash);
      if (id !== undefined) dispatch({ type: "show", id, ids: IDS });
    };
    window.addEventListener("popstate", showStopInHash);
    window.addEventListener("hashchange", showStopInHash);
    return () => {
      window.removeEventListener("popstate", showStopInHash);
      window.removeEventListener("hashchange", showStopInHash);
    };
  }, []);

  useEffect(() => {
    if (stopIdInHash(window.location.hash) === stop.id) return;
    const { pathname, search } = window.location;
    window.history.pushState(
      null,
      "",
      hashOfStop(stop.id) || pathname + search,
    );
  }, [stop.id]);

  useEffect(() => {
    const moveOnKey = (event: KeyboardEvent) => {
      if (isTyping(event)) return;
      const move = NEXT_KEYS.includes(event.key)
        ? next
        : PREVIOUS_KEYS.includes(event.key)
          ? previous
          : undefined;
      if (!move) return;
      event.preventDefault();
      move();
    };
    window.addEventListener("keydown", moveOnKey);
    return () => window.removeEventListener("keydown", moveOnKey);
  }, [next, previous]);

  return { stop, index: state.index, count: IDS.length, next, previous };
}

function stopAt(index: number): TourStop {
  const stop = TOUR_STOPS[index];
  if (!stop) throw new Error(`The tour has no stop ${index}`);
  return stop;
}

function stateFromHash() {
  const id = stopIdInHash(window.location.hash);
  return { index: Math.max(id === undefined ? 0 : IDS.indexOf(id), 0) };
}

/** Tells whether a key press belongs to a text field or a shortcut, rather than to the tour. */
function isTyping(event: KeyboardEvent) {
  const target = event.target;
  const isField =
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
  return isField || event.altKey || event.ctrlKey || event.metaKey;
}

import { useCallback, useEffect, useReducer } from "react";
import { EXPLORE_VIEW_ID } from "../viewMenu/viewMenuSections";
import {
  EXPLORE_HASH,
  hashOfStop,
  isExploreHash,
  stopIdInHash,
} from "./tourHash";
import type { TourAction, TourState } from "./tourReducer";
import { tourReducer } from "./tourReducer";
import type { TourStop } from "./tourStops";
import { TOUR_STOPS } from "./tourStops";

const IDS = TOUR_STOPS.map((stop) => stop.id);

/** Keys that move the tour on or back. Presentation clickers send PageDown and PageUp. */
const NEXT_KEYS = ["ArrowRight", "PageDown"];
const PREVIOUS_KEYS = ["ArrowLeft", "PageUp"];

/**
 * Keeps track of the tour's current stop, or whether the viewer is exploring freely instead,
 * moves between stops on the arrow and page keys, and keeps the view in the URL hash so that links open it and the browser's back button returns to the previous one.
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
    const showViewInHash = () => {
      const action = actionForHash(window.location.hash);
      if (action) dispatch(action);
    };
    window.addEventListener("popstate", showViewInHash);
    window.addEventListener("hashchange", showViewInHash);
    return () => {
      window.removeEventListener("popstate", showViewInHash);
      window.removeEventListener("hashchange", showViewInHash);
    };
  }, []);

  const viewId = state.isExploring ? EXPLORE_VIEW_ID : stop.id;
  useEffect(() => {
    if (viewIdInHash(window.location.hash) === viewId) return;
    const hash = viewId === EXPLORE_VIEW_ID ? EXPLORE_HASH : hashOfStop(viewId);
    const { pathname, search } = window.location;
    window.history.pushState(null, "", hash || pathname + search);
  }, [viewId]);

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

  return {
    stop,
    index: state.index,
    count: IDS.length,
    isExploring: state.isExploring,
    viewId,
    next,
    previous,
  };
}

function stopAt(index: number): TourStop {
  const stop = TOUR_STOPS[index];
  if (!stop) throw new Error(`The tour has no stop ${index}`);
  return stop;
}

function stateFromHash(): TourState {
  const start = { index: 0, isExploring: false };
  const action = actionForHash(window.location.hash);
  return action ? tourReducer(start, action) : start;
}

function viewIdInHash(hash: string) {
  return isExploreHash(hash) ? EXPLORE_VIEW_ID : stopIdInHash(hash);
}

/** Returns the action that shows the view named in a URL hash, if the hash names one. */
function actionForHash(hash: string): TourAction | undefined {
  if (isExploreHash(hash)) return { type: "explore" };
  const id = stopIdInHash(hash);
  return id === undefined ? undefined : { type: "show", id, ids: IDS };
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

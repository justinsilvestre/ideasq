import { useCallback, useEffect, useReducer } from "react";
import { EXPLORE_VIEW_ID } from "../viewMenu/viewMenuSections";
import type { RouteId } from "./tourHash";
import {
  EXPLORE_HASH,
  hashOfStop,
  isExploreHash,
  stopInHash,
  viewIdOf,
} from "./tourHash";
import type { TourAction, TourState } from "./tourReducer";
import { tourReducer } from "./tourReducer";
import { ROUTES, stopIdsOf } from "./tourRoutes";

/** Keys that move the tour on or back. Presentation clickers send PageDown and PageUp. */
const NEXT_KEYS = ["ArrowRight", "PageDown"];
const PREVIOUS_KEYS = ["ArrowLeft", "PageUp"];

/**
 * Keeps track of the current route and stop, either on the governance tour or among the places to explore,
 * or whether the viewer is exploring freely instead,
 * moves between stops on the arrow and page keys, and keeps the view in the URL hash so that links open it and the browser's back button returns to the previous one.
 */
export function useTour() {
  const [state, dispatch] = useReducer(tourReducer, undefined, stateFromHash);
  const stop = stopAt(state.route, state.index);
  const ids = stopIdsOf(state.route);
  const next = useCallback(() => dispatch({ type: "next", ids }), [ids]);
  const previous = useCallback(
    () => dispatch({ type: "previous", ids }),
    [ids],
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

  const viewId = state.isExploring
    ? EXPLORE_VIEW_ID
    : viewIdOf(state.route, stop.id);
  const hash = state.isExploring
    ? EXPLORE_HASH
    : hashOfStop(state.route, stop.id);
  useEffect(() => {
    if (viewIdInHash(window.location.hash) === viewId) return;
    const { pathname, search } = window.location;
    window.history.pushState(null, "", hash || pathname + search);
  }, [viewId, hash]);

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
    route: state.route,
    index: state.index,
    count: ids.length,
    isExploring: state.isExploring,
    viewId,
    next,
    previous,
  };
}

function stopAt(route: RouteId, index: number) {
  const stop = ROUTES[route].stops[index];
  if (!stop) throw new Error(`The ${route} route has no stop ${index}`);
  return stop;
}

function stateFromHash(): TourState {
  const start = { route: "tour" as RouteId, index: 0, isExploring: false };
  const action = actionForHash(window.location.hash);
  return action ? tourReducer(start, action) : start;
}

function viewIdInHash(hash: string) {
  if (isExploreHash(hash)) return EXPLORE_VIEW_ID;
  const stop = stopInHash(hash);
  return stop && viewIdOf(stop.route, stop.id);
}

/** Returns the action that shows the view named in a URL hash, if the hash names one. */
function actionForHash(hash: string): TourAction | undefined {
  if (isExploreHash(hash)) return { type: "explore" };
  const stop = stopInHash(hash);
  return stop && { type: "show", ...stop, ids: stopIdsOf(stop.route) };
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

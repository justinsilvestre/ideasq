import type { RouteId } from "./tourHash";

/**
 * Which route the viewer follows and which of its stops they are at.
 * While `isExploring`, the tour steps aside so the viewer can roam the settlement from the overview.
 */
export type TourState = { route: RouteId; index: number; isExploring: boolean };

/**
 * Moving on or back carries the ids of the current route's stops in order, and showing a stop carries those of its own route,
 * so the reducer needs no knowledge of the stops themselves.
 */
export type TourAction =
  | { type: "next" | "previous"; ids: readonly string[] }
  | { type: "show"; route: RouteId; id: string; ids: readonly string[] }
  | { type: "explore" };

/** Moves through a route's stops, staying within the first and last. Free exploration returns to the tour's overview. */
export function tourReducer(state: TourState, action: TourAction): TourState {
  switch (action.type) {
    case "next":
      return withStop(
        state,
        state.route,
        Math.min(state.index + 1, action.ids.length - 1),
      );
    case "previous":
      return withStop(state, state.route, Math.max(state.index - 1, 0));
    case "show": {
      const index = action.ids.indexOf(action.id);
      return index === -1 ? state : withStop(state, action.route, index);
    }
    case "explore":
      return state.isExploring
        ? state
        : { route: "tour", index: 0, isExploring: true };
  }
}

function withStop(state: TourState, route: RouteId, index: number) {
  const isSame =
    route === state.route && index === state.index && !state.isExploring;
  return isSame ? state : { route, index, isExploring: false };
}

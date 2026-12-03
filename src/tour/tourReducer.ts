/** While `isExploring`, the tour steps aside so the viewer can roam the settlement from the overview. */
export type TourState = { index: number; isExploring: boolean };

/** Each action carries the ids of the stops in order, so the reducer needs no knowledge of the stops themselves. */
export type TourAction =
  | { type: "next" | "previous"; ids: readonly string[] }
  | { type: "show"; id: string; ids: readonly string[] }
  | { type: "explore" };

/** Moves through the tour's stops, staying within the first and last. */
export function tourReducer(state: TourState, action: TourAction): TourState {
  switch (action.type) {
    case "next":
      return withIndex(state, Math.min(state.index + 1, action.ids.length - 1));
    case "previous":
      return withIndex(state, Math.max(state.index - 1, 0));
    case "show": {
      const index = action.ids.indexOf(action.id);
      return index === -1 ? state : withIndex(state, index);
    }
    case "explore":
      return state.isExploring ? state : { index: 0, isExploring: true };
  }
}

function withIndex(state: TourState, index: number) {
  return index === state.index && !state.isExploring
    ? state
    : { index, isExploring: false };
}

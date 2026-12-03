import { PLACE_STOPS } from "../explore/placeStops";
import type { RouteId } from "./tourHash";
import type { TourStop } from "./tourStops";
import { TOUR_STOPS } from "./tourStops";

/** Each route's stops in order, and the word for one of its stops, as the controls name it. */
export const ROUTES = {
  tour: { stops: TOUR_STOPS, stopNoun: "stop", captionLabel: "Tour stop" },
  places: { stops: PLACE_STOPS, stopNoun: "place", captionLabel: "Place" },
} satisfies Record<
  RouteId,
  { stops: readonly TourStop[]; stopNoun: string; captionLabel: string }
>;

const STOP_IDS = {
  tour: TOUR_STOPS.map((stop) => stop.id),
  places: PLACE_STOPS.map((stop) => stop.id),
} satisfies Record<RouteId, string[]>;

/** Returns the ids of a route's stops, in order. */
export function stopIdsOf(route: RouteId) {
  return STOP_IDS[route];
}

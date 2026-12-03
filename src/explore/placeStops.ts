import { framingView } from "../tour/framingView";
import type { TourStop } from "../tour/tourStops";
import { EXPLORE_PLACES } from "./explorePlaces";

/**
 * The places to explore, as stops that the tour's controls and camera can step through.
 * Places are not darkened around, since most of them are areas seen best in their setting.
 */
export const PLACE_STOPS = EXPLORE_PLACES.map(
  ({ footprints, ...place }) =>
    ({
      ...place,
      figures: [],
      models: [],
      footprints,
      view: framingView(footprints),
    }) satisfies TourStop,
);

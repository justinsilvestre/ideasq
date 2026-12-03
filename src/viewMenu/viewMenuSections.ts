import type { RouteId } from "../tour/tourHash";
import {
  EXPLORE_HASH,
  hashOfStop,
  OVERVIEW_ID,
  viewIdOf,
} from "../tour/tourHash";

/** The view id of free exploration, which sits beside the tour stops' ids. */
export const EXPLORE_VIEW_ID = "explore";

/** The view id of the page showing one neighbourhood up close. */
export const NEIGHBOURHOOD_VIEW_ID = "neighbourhood";

const NEIGHBOURHOOD_PAGE = "neighbourhood-slice.html";

/**
 * Lists every view of the site in the order the menu shows them: the governance tour's stops, the places to explore, and the other ways of exploring.
 * Marks the one at `currentViewId`.
 * `base` is the path from the current page to the settlement's page: empty on that page itself, `./` elsewhere.
 */
export function viewMenuSections(
  routes: Record<RouteId, { stops: readonly { id: string; title: string }[] }>,
  currentViewId: string,
  base: string,
) {
  const entry = (id: string, label: string, href: string) => ({
    id,
    label,
    href,
    isCurrent: id === currentViewId,
  });
  return [
    {
      title: "Tour of the governance buildings",
      entries: routes.tour.stops.map((stop) =>
        stop.id === OVERVIEW_ID
          ? entry(stop.id, "Overview of the settlement", base || "#")
          : entry(stop.id, stop.title, base + hashOfStop("tour", stop.id)),
      ),
    },
    {
      title: "Places in the settlement",
      entries: routes.places.stops.map((stop) =>
        entry(
          viewIdOf("places", stop.id),
          stop.title,
          base + hashOfStop("places", stop.id),
        ),
      ),
    },
    {
      title: "Explore on your own",
      entries: [
        entry(
          EXPLORE_VIEW_ID,
          "Explore the settlement freely",
          base + EXPLORE_HASH,
        ),
        entry(
          NEIGHBOURHOOD_VIEW_ID,
          "A neighbourhood up close",
          `./${NEIGHBOURHOOD_PAGE}`,
        ),
      ],
    },
  ];
}

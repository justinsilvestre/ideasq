/** The URL hash prefix of each route's stops: the governance tour's, and the places to explore. */
const PREFIXES = { tour: "#tour/", places: "#places/" };

/** A route through the settlement: the governance tour, or the places to explore. */
export type RouteId = keyof typeof PREFIXES;

const ROUTE_IDS = Object.keys(PREFIXES) as RouteId[];

/** The id of the stop that the tour opens on, which has no hash of its own. */
export const OVERVIEW_ID = "overview";

/** The URL hash for exploring the settlement freely, with the tour set aside. */
export const EXPLORE_HASH = "#explore";

/**
 * Returns the route and the id of the stop named in a URL hash, such as `#tour/court` or `#places/school`.
 * An empty hash names the tour's overview, and a hash that belongs to something else names no stop.
 */
export function stopInHash(hash: string) {
  if (hash === "" || hash === "#")
    return { route: "tour" as RouteId, id: OVERVIEW_ID };
  const route = ROUTE_IDS.find((candidate) =>
    hash.startsWith(PREFIXES[candidate]),
  );
  if (!route) return undefined;
  return {
    route,
    id: decodeURIComponent(hash.slice(PREFIXES[route].length)),
  };
}

/** Tells whether a URL hash asks for free exploration. */
export function isExploreHash(hash: string) {
  return hash === EXPLORE_HASH;
}

/** Returns the URL hash for a stop on a route, leaving the overview's URL bare. */
export function hashOfStop(route: RouteId, id: string) {
  return route === "tour" && id === OVERVIEW_ID
    ? ""
    : PREFIXES[route] + encodeURIComponent(id);
}

/** Returns the id by which the view menu knows a stop: the tour's stops by their own ids, and other routes' stops prefixed by their route. */
export function viewIdOf(route: RouteId, id: string) {
  return route === "tour" ? id : `${route}/${id}`;
}

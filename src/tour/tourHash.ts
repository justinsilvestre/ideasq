const PREFIX = "#tour/";

/** The id of the stop that the tour opens on, which has no hash of its own. */
export const OVERVIEW_ID = "overview";

/** The URL hash for exploring the settlement freely, with the tour set aside. */
export const EXPLORE_HASH = "#explore";

/**
 * Returns the id of the tour stop named in a URL hash such as `#tour/court`.
 * An empty hash names the overview, and a hash that belongs to something else names no stop.
 */
export function stopIdInHash(hash: string) {
  if (hash === "" || hash === "#") return OVERVIEW_ID;
  if (!hash.startsWith(PREFIX)) return undefined;
  return decodeURIComponent(hash.slice(PREFIX.length));
}

/** Tells whether a URL hash asks for free exploration. */
export function isExploreHash(hash: string) {
  return hash === EXPLORE_HASH;
}

/** Returns the URL hash for a tour stop, leaving the overview's URL bare. */
export function hashOfStop(id: string) {
  return id === OVERVIEW_ID ? "" : PREFIX + encodeURIComponent(id);
}

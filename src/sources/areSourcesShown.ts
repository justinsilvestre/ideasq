/** Returns whether captions should offer their sources, given a page address's query, such as "?sources=off". */
export function areSourcesShown(search: string) {
  return new URLSearchParams(search).get("sources") !== "off";
}

/** Whether captions offer their sources, read once from the address the page was opened at. */
export const ARE_SOURCES_SHOWN = areSourcesShown(window.location.search);

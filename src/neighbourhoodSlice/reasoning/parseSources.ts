export type Source = { id: number; text: string; url?: string };

const SOURCES_HEADING = /^## Sources\s*$/m;
const NUMBERED_ENTRY = /^(\d+)\.\s+(.+)$/gm;
const WEB_ADDRESS = /\s*(https?:\/\/\S+)/g;
const DOI = /\s*doi:(\S+?)\.?$/;

/** Reads the numbered source list at the end of a research document, keyed by citation number. */
export function parseSources(markdown: string) {
  const headingMatch = SOURCES_HEADING.exec(markdown);
  const sourcesSection = headingMatch ? markdown.slice(headingMatch.index) : "";
  const sources = new Map<number, Source>();
  for (const [, id, entry] of sourcesSection.matchAll(NUMBERED_ENTRY)) {
    sources.set(Number(id), parseEntry(Number(id), entry ?? ""));
  }
  return sources;
}

function parseEntry(id: number, entry: string): Source {
  const webAddress = [...entry.matchAll(WEB_ADDRESS)][0]?.[1];
  const doi = DOI.exec(entry)?.[1];
  const text = entry
    .replace(WEB_ADDRESS, "")
    .replace(DOI, "")
    .replaceAll("*", "")
    // Removing a pair of web addresses can leave "Name, and ; Rest" behind.
    .replace(/,?\s+and\s*;/g, ";")
    .replace(/\s*;\s*$/, "")
    .trim();
  const url = webAddress ?? (doi ? `https://doi.org/${doi}` : undefined);
  return url ? { id, text, url } : { id, text };
}

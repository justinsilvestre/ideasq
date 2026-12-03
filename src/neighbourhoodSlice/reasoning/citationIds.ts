/** Matches a citation marker such as "[21]", capturing its number. */
export const CITATION = /\[(\d+)\]/g;

/** Lists the citation numbers in the given texts, each once, in order of first appearance. */
export function citationIds(...texts: string[]) {
  const ids = texts.flatMap((text) =>
    [...text.matchAll(CITATION)].map((match) => Number(match[1])),
  );
  return [...new Set(ids)];
}

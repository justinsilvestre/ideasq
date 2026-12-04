import type { Citation } from "../sources/Citation";
import { RESEARCH_SOURCES } from "../sources/researchSources";

/** Shows a folded "Sources" heading that opens into a list of the research a caption rests on, each linking out. */
export function SourceList({ citations }: { citations: Citation[] }) {
  return (
    <details className="group mt-4 border-t border-stone-200 pt-3 max-sm:mt-2 max-sm:pt-2">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded text-base text-stone-500 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-stone-500 max-sm:text-xs [&::-webkit-details-marker]:hidden">
        <span>Sources</span>
        <span
          aria-hidden
          className="text-xs transition-transform group-open:rotate-90"
        >
          ▸
        </span>
      </summary>
      <ol className="mt-2 max-h-[40vh] space-y-2 overflow-y-auto text-sm leading-snug max-sm:text-xs">
        {citations.map((citation) => (
          <SourceEntry key={citation.sourceId} citation={citation} />
        ))}
      </ol>
    </details>
  );
}

function SourceEntry({ citation }: { citation: Citation }) {
  const source = RESEARCH_SOURCES.get(citation.sourceId);
  return (
    <li>
      <p className="text-stone-700">{citation.supports}</p>
      <a
        href={source?.url}
        target="_blank"
        rel="noreferrer"
        className="text-stone-500 underline decoration-stone-300 underline-offset-2 hover:text-stone-900"
      >
        {source?.text}
      </a>
    </li>
  );
}

import { sourceAnchorId } from "./sourceAnchorId";
import { SOURCES } from "./sources";

const CITATION_PART = /(\[\d+\])/;
const CITATION_NUMBER = /^\[(\d+)\]$/;

/** Shows text with each "[n]" citation marker as a link to that source in the panel's source list. */
export function CitedText({ text }: { text: string }) {
  return text.split(CITATION_PART).map((part, index) => {
    const id = CITATION_NUMBER.exec(part)?.[1];
    if (!id) return part;
    return <CitationLink key={index} id={Number(id)} />;
  });
}

function CitationLink({ id }: { id: number }) {
  const sourceText =
    SOURCES.get(id)?.text ?? "Source missing from the research findings.";
  return (
    <sup>
      <a
        href={`#${sourceAnchorId(id)}`}
        title={sourceText}
        aria-label={`Source ${id}: ${sourceText}`}
        className="mx-px rounded bg-stone-100 px-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-200 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-stone-500"
      >
        {id}
      </a>
    </sup>
  );
}

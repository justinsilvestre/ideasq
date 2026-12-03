import { citationIds } from "./citationIds";
import { RATIONALES } from "./rationales";
import { SourceEntry } from "./SourceEntry";
import { sourceAnchorId } from "./sourceAnchorId";

const CITED_IDS = [
  ...citationIds(...RATIONALES.map((rationale) => rationale.reasoning)),
].sort((a, b) => a - b);

/** Lists every source the rationales cite, in numbered order, as the target of their citation links. */
export function SourceList() {
  return (
    <section
      aria-labelledby="reasoning-sources"
      className="mt-4 border-t border-stone-200 pt-3"
    >
      <h3 id="reasoning-sources" className="px-1 text-sm font-semibold">
        Sources
      </h3>
      <ol className="mt-2 space-y-1.5 text-xs leading-snug text-stone-700">
        {CITED_IDS.map((id) => (
          <li
            key={id}
            id={sourceAnchorId(id)}
            className="scroll-mt-3 rounded px-1 py-0.5 target:bg-amber-100"
          >
            <SourceEntry id={id} />
          </li>
        ))}
      </ol>
    </section>
  );
}

import clsx from "clsx";
import { KindBadge } from "./KindBadge";
import { RATIONALE_KIND_ORDER, RATIONALE_KINDS } from "./rationaleKinds";
import type { RationaleKind } from "./rationales";

/** Explains the kinds of rationale and lets the reader show or hide the decisions of each kind. */
export function KindLegend({
  shownKinds,
  onToggleKind,
}: {
  shownKinds: ReadonlySet<RationaleKind>;
  onToggleKind: (kind: RationaleKind) => void;
}) {
  return (
    <>
      <p className="mt-1 text-xs leading-snug text-stone-600">
        Calculated figures follow from sources, chosen ones fall within sourced
        limits, and ones with no basis yet are stand-ins to replace.
      </p>
      <ul
        aria-label="Show decisions by kind"
        className="mt-2 flex flex-wrap gap-1.5"
      >
        {RATIONALE_KIND_ORDER.map((kind) => {
          const isShown = shownKinds.has(kind);
          return (
            <li key={kind}>
              <button
                type="button"
                aria-pressed={isShown}
                onClick={() => onToggleKind(kind)}
                className={clsx(
                  "flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs focus-visible:outline-2 focus-visible:outline-stone-500",
                  isShown
                    ? "border-stone-300 bg-white text-stone-800"
                    : "border-dashed border-stone-300 text-stone-600 line-through",
                )}
              >
                <KindBadge kind={kind} size="swatch" />
                {RATIONALE_KINDS[kind].label}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

import { clsx } from "clsx";
import { emphasisFor } from "./emphasisFor";
import { RATIONALE_KINDS } from "./rationaleKinds";
import type { Rationale } from "./rationales";
import type { Selection, SelectionHandlers } from "./selection";
import { activeIdOf } from "./selection";
import { ModelHtml } from "../../scene/ModelHtml";

const SCALES = { active: 1.25, normal: 1, faded: 0.7 };

/**
 * Draws a decision's numbered button in the model.
 * Hovering or focusing it previews the decision, and clicking it pins or unpins the decision.
 * The decision's title shows beside it while it is previewed or pinned.
 */
export function RationaleMarker({
  rationale,
  number,
  selection,
  onPreview,
  onTogglePin,
}: {
  rationale: Rationale;
  number: number;
  selection: Selection;
} & SelectionHandlers) {
  const { color } = RATIONALE_KINDS[rationale.kind];
  const emphasis = emphasisFor(rationale.id, activeIdOf(selection));
  const isPinned = selection.pinnedId === rationale.id;
  const isNamed = isPinned || selection.previewId === rationale.id;
  const isPlaceholder = rationale.kind === "placeholder";
  return (
    <ModelHtml
      position={rationale.marker}
      center
      zIndexRange={isNamed ? [50, 45] : [40, 30]}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onTogglePin(rationale.id)}
          onPointerEnter={() => onPreview(rationale.id)}
          onPointerLeave={() => onPreview(null)}
          onFocus={() => onPreview(rationale.id)}
          onBlur={() => onPreview(null)}
          aria-pressed={isPinned}
          aria-label={`Show reasoning for ${rationale.title}`}
          className={clsx(
            "flex size-6 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-[scale,opacity] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900",
            isPlaceholder
              ? "border-dashed bg-white"
              : "border-white text-white",
          )}
          style={{
            backgroundColor: isPlaceholder ? undefined : color,
            borderColor: isPlaceholder ? color : undefined,
            color: isPlaceholder ? color : undefined,
            scale: SCALES[emphasis],
            opacity: emphasis === "faded" ? 0.85 : 1,
          }}
        >
          {number}
        </button>
        {isNamed && (
          <span
            className="pointer-events-none absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-md bg-white/95 px-2 py-0.5 text-xs font-semibold whitespace-nowrap shadow-md"
            style={{ color }}
          >
            {number} · {rationale.title}
          </span>
        )}
      </div>
    </ModelHtml>
  );
}

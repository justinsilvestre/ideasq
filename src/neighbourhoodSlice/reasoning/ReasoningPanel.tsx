import clsx from "clsx";
import { useReducer } from "react";
import { KindLegend } from "./KindLegend";
import { RationaleCard } from "./RationaleCard";
import { RATIONALE_KIND_ORDER } from "./rationaleKinds";
import type { RationaleKind } from "./rationales";
import { RATIONALES } from "./rationales";
import type { Selection, SelectionHandlers } from "./selection";
import { activeIdOf } from "./selection";
import { SourceList } from "./SourceList";

const ALL_KINDS: ReadonlySet<RationaleKind> = new Set(RATIONALE_KIND_ORDER);

/**
 * Lists every design decision in the sample with its reasoning, kind, and cited sources.
 * It fills its container's height. Below the `md` breakpoint it fills the width and shows only the selected decision unless the reader asks for all.
 */
export function ReasoningPanel({
  selection,
  onPreview,
  onTogglePin,
}: { selection: Selection } & SelectionHandlers) {
  const [shownKinds, toggleKind] = useReducer(toggledKinds, ALL_KINDS);
  const [isListExpanded, toggleList] = useReducer(
    (isExpanded: boolean) => !isExpanded,
    false,
  );
  const activeId = activeIdOf(selection);
  return (
    <aside
      aria-labelledby="reasoning-heading"
      className="flex h-full min-h-0 w-full flex-col overflow-hidden border-t border-stone-200 bg-[#fffaf1] text-stone-800 md:w-[26rem] md:shrink-0 md:border-t-0 md:border-l"
    >
      <header className="border-b border-stone-200 px-4 py-3">
        <h2 id="reasoning-heading" className="text-base font-semibold">
          Why these dimensions?
        </h2>
        <KindLegend shownKinds={shownKinds} onToggleKind={toggleKind} />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <div className="mb-2 flex items-center gap-3 md:hidden">
          {activeId === null && (
            <p className="text-sm text-stone-700">
              Tap a numbered marker to see why it’s that size.
            </p>
          )}
          <button
            type="button"
            aria-pressed={isListExpanded}
            onClick={toggleList}
            className="ml-auto shrink-0 rounded-full border border-stone-300 bg-white px-2.5 py-0.5 text-xs text-stone-800 focus-visible:outline-2 focus-visible:outline-stone-500 aria-pressed:bg-stone-800 aria-pressed:text-white"
          >
            Show all
          </button>
        </div>
        <ol className="space-y-2">
          {RATIONALES.map(
            (rationale, index) =>
              shownKinds.has(rationale.kind) && (
                <RationaleCard
                  key={rationale.id}
                  rationale={rationale}
                  number={index + 1}
                  state={cardStateOf(rationale.id, selection)}
                  isHiddenOnSmallScreens={
                    !isListExpanded && rationale.id !== activeId
                  }
                  onPreview={onPreview}
                  onTogglePin={onTogglePin}
                />
              ),
          )}
        </ol>
        <div
          className={clsx(
            !isListExpanded && activeId === null && "hidden md:block",
          )}
        >
          <SourceList />
        </div>
      </div>
    </aside>
  );
}

function toggledKinds(kinds: ReadonlySet<RationaleKind>, kind: RationaleKind) {
  const next = new Set(kinds);
  if (!next.delete(kind)) next.add(kind);
  return next;
}

function cardStateOf(id: string, selection: Selection) {
  if (selection.pinnedId === id) return "pinned";
  return selection.previewId === id ? "previewed" : "idle";
}

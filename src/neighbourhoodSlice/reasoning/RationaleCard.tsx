import clsx from "clsx";
import type { PointerEvent } from "react";
import { useEffect, useRef } from "react";
import { citationIds } from "./citationIds";
import { CitedText } from "./CitedText";
import { Disclosure } from "./Disclosure";
import { KindBadge } from "./KindBadge";
import { RATIONALE_KINDS } from "./rationaleKinds";
import type { Rationale } from "./rationales";
import type { SelectionHandlers } from "./selection";
import { SourceEntry } from "./SourceEntry";
import { UnsourcedNote } from "./UnsourcedNote";

/** Shows one design decision with its reasoning, and lets the reader pin it or preview it. */
export function RationaleCard({
  rationale,
  number,
  state,
  isHiddenOnSmallScreens,
  onPreview,
  onTogglePin,
}: {
  rationale: Rationale;
  number: number;
  state: "pinned" | "previewed" | "idle";
  isHiddenOnSmallScreens: boolean;
} & SelectionHandlers) {
  const cardRef = useRef<HTMLLIElement>(null);
  const kind = RATIONALE_KINDS[rationale.kind];
  const sourceIds = citationIds(rationale.reasoning);
  const isPinned = state === "pinned";

  useEffect(() => {
    if (isPinned)
      cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [isPinned]);

  // Touch taps also fire pointer events, which would leave a preview stuck after the finger lifts.
  const previewWithMouse = (id: string | null) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") onPreview(id);
  };

  return (
    <li
      ref={cardRef}
      onPointerEnter={previewWithMouse(rationale.id)}
      onPointerLeave={previewWithMouse(null)}
      className={clsx(
        "scroll-my-3 rounded-md border-l-4 bg-white shadow-sm transition-shadow",
        isPinned && "shadow-md ring-2 ring-offset-1",
        state === "previewed" && "ring-1",
        isHiddenOnSmallScreens && "max-md:hidden",
      )}
      style={{
        borderLeftColor: kind.color,
        ["--tw-ring-color" as string]: kind.color,
      }}
    >
      <h3>
        <button
          type="button"
          aria-pressed={isPinned}
          onClick={() => onTogglePin(rationale.id)}
          onFocus={(event) => {
            // Previews only for keyboard focus; a click already pins.
            if (event.currentTarget.matches(":focus-visible"))
              onPreview(rationale.id);
          }}
          onBlur={() => onPreview(null)}
          className="flex w-full items-center gap-2 rounded-tr-md px-3 pt-3 pb-1 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-stone-500"
        >
          <KindBadge kind={rationale.kind} size="number">
            {number}
          </KindBadge>
          <span className="text-sm font-semibold">{rationale.title}</span>
          <span className="ml-auto shrink-0 text-xs text-stone-600">
            {isPinned ? "Pinned" : kind.label}
          </span>
        </button>
      </h3>
      <div className="px-3 pb-3 text-sm leading-relaxed">
        <p className="font-medium">{rationale.value}</p>
        <p className="mt-1">
          <CitedText text={rationale.reasoning} />
        </p>
        {rationale.unsourced && <UnsourcedNote text={rationale.unsourced} />}
        <div className="mt-2 space-y-1">
          {rationale.working.length > 0 && (
            <Disclosure summary="Show the working">
              <ol className="space-y-0.5 border-l-2 border-stone-200 pl-2 tabular-nums">
                {rationale.working.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            </Disclosure>
          )}
          {sourceIds.length > 0 && (
            <Disclosure
              summary={`${sourceIds.length} ${sourceIds.length === 1 ? "source" : "sources"}`}
            >
              <ul className="space-y-1 leading-snug">
                {sourceIds.map((id) => (
                  <li key={id}>
                    <SourceEntry id={id} />
                  </li>
                ))}
              </ul>
            </Disclosure>
          )}
        </div>
      </div>
    </li>
  );
}

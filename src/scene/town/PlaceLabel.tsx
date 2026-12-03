import clsx from "clsx";
import { ModelHtml } from "../ModelHtml";
import type { Label } from "./placeLabels";

export type LabelLook = "structure" | "place" | "neighbourhood";

/** Names a place in the model, styled by the kind of place it is. */
export function PlaceLabel({
  label,
  look = "place",
}: {
  label: Label;
  look?: LabelLook;
}) {
  return (
    <ModelHtml
      position={[label.x, label.y ?? 12, label.z]}
      center
      zIndexRange={[10, 0]}
    >
      <span
        className={clsx(
          "pointer-events-none whitespace-nowrap shadow-sm select-none",
          look === "structure" &&
            "rounded-full bg-white/85 px-3 py-1 text-base font-semibold text-stone-800 max-sm:px-2 max-sm:py-0.5 max-sm:text-xs",
          look === "neighbourhood" &&
            "flex size-7 items-center justify-center rounded-full bg-amber-700/85 text-sm font-semibold text-white max-sm:size-5 max-sm:text-[11px]",
          look === "place" && "rounded-full px-2 py-0.5",
          look === "place" &&
            (label.isTramStop
              ? "bg-teal-700/85 text-[10px] text-white"
              : "bg-white/80 text-[11px] text-stone-700"),
        )}
      >
        {label.name}
      </span>
    </ModelHtml>
  );
}

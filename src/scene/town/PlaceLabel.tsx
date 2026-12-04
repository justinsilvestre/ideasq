import clsx from "clsx";
import { useContext } from "react";
import { FeaturedModels } from "../FeaturedModels";
import { ModelHtml } from "../ModelHtml";
import type { Label } from "./placeLabels";

export type LabelLook = "structure" | "place" | "neighbourhood" | "revealed";

/**
 * Names a place in the model, styled by the kind of place it is.
 * A revealed name, shown because the viewer pointed at or tapped its place, stands out above every other label.
 * While the scene is darkened around featured models, their labels stand in front of the rest, and the labels of everything else darken with the scene.
 */
export function PlaceLabel({
  label,
  look = "place",
}: {
  label: Label;
  look?: LabelLook;
}) {
  const featured = useContext(FeaturedModels);
  const isFeatured =
    label.model !== undefined && featured.includes(label.model);
  const isShaded = look !== "revealed" && !isFeatured;
  return (
    <ModelHtml
      position={[label.x, label.y ?? 12, label.z]}
      center
      zIndexRange={look === "revealed" ? [21, 12] : [10, 0]}
      // Overrides the depth order that drei sets inline, which it updates only when the label moves on screen.
      // The wrapper's class is never left empty, since drei keeps the last class it was given otherwise.
      wrapperClass={clsx("place-label", isFeatured && "z-11!")}
    >
      <span
        className={clsx(
          "pointer-events-none whitespace-nowrap shadow-sm select-none",
          isShaded && "brightness-[calc(1_-_var(--scene-shade,0))]",
          look === "structure" &&
            "rounded-full bg-white/85 px-3 py-1 text-base font-semibold text-stone-800 max-sm:px-2 max-sm:py-0.5 max-sm:text-xs",
          look === "neighbourhood" &&
            "flex size-7 items-center justify-center rounded-full bg-amber-700/85 text-sm font-semibold text-white max-sm:size-5 max-sm:text-[11px]",
          look === "place" && "rounded-full px-2 py-0.5",
          look === "place" &&
            (label.isTramStop
              ? "bg-teal-700/85 text-[10px] text-white"
              : "bg-white/80 text-[11px] text-stone-700"),
          look === "revealed" &&
            "rounded-full px-2.5 py-1 text-xs font-medium text-white",
          look === "revealed" &&
            (label.isTramStop ? "bg-teal-800/95" : "bg-stone-800/90"),
        )}
      >
        {label.name}
      </span>
    </ModelHtml>
  );
}

import { useFrame } from "@react-three/fiber";
import clsx from "clsx";
import { useState } from "react";
import { ModelHtml } from "../ModelHtml";
import type { LabelRange } from "./labelRanges";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";
import type { Label } from "./placeLabels";
import {
  DETAIL_LABELS,
  NEIGHBOURHOOD_MARKERS,
  PLACE_LABELS,
  STAND_IN_LABELS,
  STRUCTURE_LABELS,
} from "./placeLabels";

type LabelLook = "structure" | "place" | "neighbourhood";

/**
 * Names the town's large parts from any distance, and finer places as the camera comes closer to them.
 * The town-wide buildings and tram stops are named only where the camera is close to them.
 */
export function TownLabels() {
  return (
    <>
      {STRUCTURE_LABELS.map((label) => (
        <PlaceLabel key={keyOf(label)} label={label} look="structure" />
      ))}
      {NEIGHBOURHOOD_MARKERS.map((label) => (
        <PlaceLabel key={keyOf(label)} label={label} look="neighbourhood" />
      ))}
      {STAND_IN_LABELS.map((label) => (
        <RangedLabel
          key={keyOf(label)}
          label={label}
          range={LABEL_RANGES.standIn}
          look="structure"
        />
      ))}
      {PLACE_LABELS.map((label) => (
        <RangedLabel
          key={keyOf(label)}
          label={label}
          range={LABEL_RANGES.place}
        />
      ))}
      {DETAIL_LABELS.map((label) => (
        <RangedLabel
          key={keyOf(label)}
          label={label}
          range={LABEL_RANGES.detail}
        />
      ))}
    </>
  );
}

const keyOf = (label: Label) => `${label.name}-${label.x}`;

/** Shows a label only while the camera's distance to it lies within `range`. */
function RangedLabel({
  label,
  range,
  look,
}: {
  label: Label;
  range: LabelRange;
  look?: LabelLook;
}) {
  const [isInRange, setIsInRange] = useState(false);
  useFrame(({ camera }) => {
    const isNowInRange = isWithinRange(
      range,
      distanceToLabel(camera.position, label),
    );
    if (isNowInRange !== isInRange) setIsInRange(isNowInRange);
  });
  return isInRange ? <PlaceLabel label={label} look={look} /> : null;
}

function PlaceLabel({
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
            "rounded-full bg-white/85 px-3 py-1 text-base font-semibold text-stone-800",
          look === "neighbourhood" &&
            "flex size-7 items-center justify-center rounded-full bg-amber-700/85 text-sm font-semibold text-white",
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

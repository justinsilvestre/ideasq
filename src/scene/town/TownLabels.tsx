import { useFrame } from "@react-three/fiber";
import { useState } from "react";
import type { LabelRange } from "./labelRanges";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";
import type { Label } from "./placeLabels";
import type { LabelLook } from "./PlaceLabel";
import { PlaceLabel } from "./PlaceLabel";
import { RevealedLabel } from "./RevealedLabel";
import {
  DETAIL_LABELS,
  NEIGHBOURHOOD_MARKERS,
  PLACE_LABELS,
  STAND_IN_LABELS,
  STRUCTURE_LABELS,
} from "./placeLabels";

/**
 * Names the town's large parts from any distance, and finer places as the camera comes closer to them.
 * The town-wide buildings and tram stops are named only where the camera is close to them,
 * or while the pointer rests on them or the viewer taps them.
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
      <RevealedLabel />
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

import { useFrame } from "@react-three/fiber";
import clsx from "clsx";
import { useState } from "react";
import { ModelHtml } from "../ModelHtml";
import type { Label } from "./placeLabels";
import { DETAIL_LABELS, DISTANT_LABELS, OVERVIEW_LABELS } from "./placeLabels";

/**
 * A detailed label appears once the camera comes closer to it than this, so that names never crowd on the horizon.
 * The names that stand in for detailed ones show from farther away.
 */
const DETAIL_RANGE_M = 450;

/**
 * Names the main places of the town and its surroundings.
 * The town-wide buildings and tram stops are named only where the camera is close to them.
 */
export function TownLabels() {
  return (
    <>
      {OVERVIEW_LABELS.map((label) => (
        <PlaceLabel key={keyOf(label)} label={label} />
      ))}
      {DISTANT_LABELS.map((label) => (
        <RangedLabel key={keyOf(label)} label={label} from={DETAIL_RANGE_M} />
      ))}
      {DETAIL_LABELS.map((label) => (
        <RangedLabel key={keyOf(label)} label={label} to={DETAIL_RANGE_M} />
      ))}
    </>
  );
}

const keyOf = (label: Label) => `${label.name}-${label.x}`;

/** Shows a label only while the camera's distance to it lies between `from` and `to` metres. */
function RangedLabel({
  label,
  from = 0,
  to = Infinity,
}: {
  label: Label;
  from?: number;
  to?: number;
}) {
  const [isInRange, setIsInRange] = useState(false);
  useFrame(({ camera }) => {
    const { x, y, z } = camera.position;
    const distance = Math.hypot(x - label.x, y, z - label.z);
    const isNowInRange = distance >= from && distance < to;
    if (isNowInRange !== isInRange) setIsInRange(isNowInRange);
  });
  return isInRange ? <PlaceLabel label={label} /> : null;
}

function PlaceLabel({ label }: { label: Label }) {
  return (
    <ModelHtml
      position={[label.x, label.y ?? 12, label.z]}
      center
      zIndexRange={[10, 0]}
    >
      <span
        className={clsx(
          "pointer-events-none rounded-full px-2 py-0.5 whitespace-nowrap shadow-sm select-none",
          label.isTramStop
            ? "bg-teal-700/85 text-[10px] text-white"
            : "bg-white/80 text-[11px] text-stone-700",
        )}
      >
        {label.name}
      </span>
    </ModelHtml>
  );
}

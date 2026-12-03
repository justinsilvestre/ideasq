import type { Camera } from "three";
import type { PointerRay } from "../usePointedPlace";
import { usePointedPlace } from "../usePointedPlace";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";
import type { NamedPlaceBox } from "./placeBoxes";
import { PLACE_BOXES } from "./placeBoxes";
import { placeHitByRay } from "./placeHitByRay";
import { DETAIL_LABELS, PLACE_LABELS } from "./placeLabels";
import { PlaceLabel } from "./PlaceLabel";

/** How far, in metres, a place's own label may stand from the middle of its box. */
const OWN_LABEL_REACH_M = 60;

const RANGED_LABELS = [
  ...PLACE_LABELS.map((label) => ({ label, range: LABEL_RANGES.place })),
  ...DETAIL_LABELS.map((label) => ({ label, range: LABEL_RANGES.detail })),
];

/**
 * Names the building, ground, spaceship or tram stop under the mouse pointer, or the one the viewer taps on a touch screen,
 * when its own name is not already showing.
 * A tap on anything else hides the name again.
 */
export function RevealedLabel() {
  const label = usePointedPlace(hiddenLabelAlong);
  return label ? <PlaceLabel label={label} look="revealed" /> : null;
}

/** Finds the place the ray meets first and returns its label, unless that place's own label is already showing. */
function hiddenLabelAlong(ray: PointerRay, camera: Camera) {
  const place = placeHitByRay(ray, PLACE_BOXES);
  if (!place || isOwnLabelShown(place, camera)) return undefined;
  return place.label;
}

function isOwnLabelShown(place: NamedPlaceBox, camera: Camera) {
  return RANGED_LABELS.some(
    ({ label, range }) =>
      label.name === place.name &&
      Math.hypot(label.x - place.x, label.z - place.z) < OWN_LABEL_REACH_M &&
      isWithinRange(range, distanceToLabel(camera.position, label)),
  );
}

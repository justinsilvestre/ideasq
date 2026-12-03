/** Camera distances, in metres, from which a label is shown up to but not including `to`. */
export type LabelRange = { from: number; to: number };

/** The farthest a detailed label shows from, so that names never crowd on the horizon. */
const DETAIL_REACH_M = 450;

/** The farthest a place label shows from, so that the opening view names only the town's large parts. */
const PLACE_REACH_M = 900;

/**
 * The camera distances at which each tier of labels is shown.
 * - **structure:** the large parts of the town and its land, shown from any distance.
 * - **standIn:** names that stand in for the detailed ones until the camera comes close.
 * - **place:** single landmarks, such as a spaceship, shown once the camera is over the town.
 * - **detail:** individual buildings and tram stops, shown only near the camera.
 */
export const LABEL_RANGES = {
  structure: { from: 0, to: Infinity },
  standIn: { from: DETAIL_REACH_M, to: Infinity },
  place: { from: 0, to: PLACE_REACH_M },
  detail: { from: 0, to: DETAIL_REACH_M },
} satisfies Record<string, LabelRange>;

/** Tells whether a label with the given range shows at the given camera distance. */
export function isWithinRange(range: LabelRange, distance: number) {
  return distance >= range.from && distance < range.to;
}

/** Measures from the camera to the ground beneath a label. */
export function distanceToLabel(
  camera: { x: number; y: number; z: number },
  label: { x: number; z: number },
) {
  return Math.hypot(camera.x - label.x, camera.y, camera.z - label.z);
}

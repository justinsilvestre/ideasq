type ScreenPoint = { x: number; y: number };

/**
 * Picks the label drawn nearest the pointer, if one lies within `reachPx` of it.
 * `onScreen` is where a label is drawn, in the same pixels as `pointer`, or undefined when it is out of view.
 */
export function labelNearPointer<Label>(
  candidates: readonly { label: Label; onScreen: ScreenPoint | undefined }[],
  pointer: ScreenPoint,
  reachPx: number,
) {
  let nearest: Label | undefined;
  let nearestDistance = reachPx;
  for (const { label, onScreen } of candidates) {
    if (!onScreen) continue;
    const distance = Math.hypot(onScreen.x - pointer.x, onScreen.y - pointer.y);
    if (distance > nearestDistance) continue;
    nearest = label;
    nearestDistance = distance;
  }
  return nearest;
}

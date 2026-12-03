/**
 * Returns the width and depth, rounded to the metre, of a rectangular building
 * holding `floorAreaM2` over `storeys` and `aspect` times as wide as it is deep.
 */
export function footprintForFloorArea(
  floorAreaM2: number,
  storeys: number,
  aspect: number,
) {
  const depth = Math.sqrt(floorAreaM2 / storeys / aspect);
  return { width: Math.round(depth * aspect), depth: Math.round(depth) };
}

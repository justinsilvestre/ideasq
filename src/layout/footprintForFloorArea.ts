/**
 * Returns the width and depth, in whole metres, of a rectangular building
 * holding at least `floorAreaM2` over `storeys` and about `aspect` times as wide as it is deep.
 */
export function footprintForFloorArea(
  floorAreaM2: number,
  storeys: number,
  aspect: number,
) {
  const floorPlateM2 = floorAreaM2 / storeys;
  const depth = Math.round(Math.sqrt(floorPlateM2 / aspect));
  return { width: Math.ceil(floorPlateM2 / depth), depth };
}

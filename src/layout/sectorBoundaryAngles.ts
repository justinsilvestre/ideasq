/**
 * Returns the angles, in radians, of the lines dividing a circle into equal sectors.
 * The first boundary points along the positive x-axis.
 */
export function sectorBoundaryAngles(sectorCount: number) {
  return Array.from(
    { length: sectorCount },
    (_, index) => (index / sectorCount) * 2 * Math.PI,
  );
}

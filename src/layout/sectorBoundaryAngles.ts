/**
 * Returns the angles, in radians, of the lines dividing a circle into equal sectors.
 * The first boundary lies at `startAngle`, measured from the positive x-axis toward positive z.
 */
export function sectorBoundaryAngles(sectorCount: number, startAngle = 0) {
  return Array.from(
    { length: sectorCount },
    (_, index) => startAngle + (index / sectorCount) * 2 * Math.PI,
  );
}

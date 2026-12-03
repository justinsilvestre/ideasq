import type { Site } from "./polarPlacement";
import { placeInSite } from "./polarPlacement";

/** Returns the four corners of a rectangle of the given size standing at `site`. */
export function footprintCorners(
  shape: { width: number; depth: number },
  site: Site,
) {
  const halfWidth = shape.width / 2;
  const halfDepth = shape.depth / 2;
  return [
    [-halfWidth, -halfDepth],
    [halfWidth, -halfDepth],
    [halfWidth, halfDepth],
    [-halfWidth, halfDepth],
  ].map(([x = 0, z = 0]) => placeInSite({ x, z }, site));
}

/** Returns how far a point lies from a straight path running out from the centre at `angle`. */
export function distanceFromRadialLine(
  point: { x: number; z: number },
  angle: number,
) {
  const along = point.x * Math.cos(angle) + point.z * Math.sin(angle);
  if (along < 0) return Math.hypot(point.x, point.z);
  return Math.abs(point.x * Math.sin(angle) - point.z * Math.cos(angle));
}

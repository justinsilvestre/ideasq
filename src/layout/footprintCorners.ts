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

/** Returns whether a point lies within a rectangle of the given size standing at `site`, or within `margin` metres of it. */
export function isInsideFootprint(
  point: { x: number; z: number },
  shape: { width: number; depth: number },
  site: Site,
  margin = 0,
) {
  const dx = point.x - site.x;
  const dz = point.z - site.z;
  const reach = (shape.width + shape.depth) / 2 + margin;
  if (Math.abs(dx) > reach || Math.abs(dz) > reach) return false;
  const cos = Math.cos(site.rotation);
  const sin = Math.sin(site.rotation);
  const alongWidth = dx * cos - dz * sin;
  const alongDepth = dx * sin + dz * cos;
  return (
    Math.abs(alongWidth) <= shape.width / 2 + margin &&
    Math.abs(alongDepth) <= shape.depth / 2 + margin
  );
}

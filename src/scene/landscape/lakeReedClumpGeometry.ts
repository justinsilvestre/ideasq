import { ConeGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** The tufts of a clump, as their distance and angle from its middle, their base radius, and their height, all in units of the clump's height. */
const TUFTS = [
  [0, 0, 0.45, 1],
  [0.55, 0.3, 0.4, 0.75],
  [0.55, 2.4, 0.4, 0.85],
  [0.55, 4.5, 0.4, 0.7],
] as const;

/** Builds a clump of reeds as a few pointed tufts, one unit tall and about two across, standing on the ground. */
export function createLakeReedClumpGeometry() {
  const tufts = TUFTS.map(([distance, angle, radius, height]) =>
    new ConeGeometry(radius, height, 5).translate(
      distance * Math.cos(angle),
      height / 2,
      distance * Math.sin(angle),
    ),
  );
  const clump = mergeGeometries(tufts)!;
  tufts.forEach((tuft) => tuft.dispose());
  return clump;
}

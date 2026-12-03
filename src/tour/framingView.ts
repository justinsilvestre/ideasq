import type { CameraView } from "./CameraView";
import type { Footprint } from "./Footprint";

/** Within this distance of the town centre, buildings are seen from the south, as in the opening view. */
const CENTRAL_RADIUS_M = 120;

/** How steeply the camera looks down, in radians above the horizontal. */
const ELEVATION = (38 / 180) * Math.PI;

/** How far the camera stands back, relative to the radius of the featured area. */
const DISTANCE_PER_RADIUS = 3.1;

const MIN_DISTANCE_M = 120;

/**
 * Returns a camera view that frames the given footprints:
 * it looks down on their middle from the side of the town centre, which the buildings face,
 * or from the south when they surround the centre.
 */
export function framingView(footprints: readonly Footprint[]) {
  const middle = middleOf(footprints);
  const [headingX, headingZ] = headingFrom(middle);
  const distance = Math.max(
    radiusAround(middle, footprints) * DISTANCE_PER_RADIUS,
    MIN_DISTANCE_M,
  );
  const ground = distance * Math.cos(ELEVATION);
  return {
    position: [
      middle.x + headingX * ground,
      distance * Math.sin(ELEVATION),
      middle.z + headingZ * ground,
    ],
    target: [middle.x, 0, middle.z],
  } satisfies CameraView;
}

function middleOf(footprints: readonly Footprint[]) {
  const xs = footprints.map((footprint) => footprint.x);
  const zs = footprints.map((footprint) => footprint.z);
  return {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    z: (Math.min(...zs) + Math.max(...zs)) / 2,
  };
}

/** Returns the horizontal direction from the middle toward where the camera stands. */
function headingFrom({ x, z }: { x: number; z: number }) {
  const distance = Math.hypot(x, z);
  if (distance < CENTRAL_RADIUS_M) return [0, 1] as const;
  return [-x / distance, -z / distance] as const;
}

function radiusAround(
  middle: { x: number; z: number },
  footprints: readonly Footprint[],
) {
  return Math.max(
    ...footprints.map(
      ({ x, z, width, depth }) =>
        Math.hypot(x - middle.x, z - middle.z) + Math.hypot(width, depth) / 2,
    ),
  );
}

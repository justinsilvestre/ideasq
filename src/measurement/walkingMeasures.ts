import { footprintCorners } from "../layout/footprintCorners";
import { CENTRAL_SQUARE_RADIUS_M } from "../layout/townDimensions";
import { HOME_FOOTPRINTS } from "./townFootprints";

/** Older adults' walking pace [28]. */
export const OLDER_WALKING_SPEED_M_PER_S = 0.8;

/** Returns the straight-line distance from the town centre to the farthest corner of any house group's plot. */
export function farthestHomeDistance() {
  return Math.max(
    ...HOME_FOOTPRINTS.flatMap((footprint) =>
      footprintCorners(footprint, footprint).map(({ x, z }) =>
        Math.hypot(x, z),
      ),
    ),
  );
}

/** Returns, in minutes at older adults' pace, the straight-line walks from the farthest home to the centre and to the edge of the square. */
export function longestWalksToCentre() {
  const distance = farthestHomeDistance();
  const minutes = (metres: number) => metres / OLDER_WALKING_SPEED_M_PER_S / 60;
  return {
    toCentreMinutes: minutes(distance),
    toSquareEdgeMinutes: minutes(distance - CENTRAL_SQUARE_RADIUS_M),
  };
}

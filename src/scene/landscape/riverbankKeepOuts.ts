import { SPACESHIP_PLAZA_RADIUS_M } from "../../layout/spaceshipSize";
import {
  DISTRIBUTION_YARD_SITE,
  SPACESHIP_SITES,
} from "../../layout/townPlacements";

export const DISTRIBUTION_YARD_CLEARANCE_M = 90;
export const SPACESHIP_PLAZA_CLEARANCE_M = SPACESHIP_PLAZA_RADIUS_M + 5;

/** Tells whether a point beside the river is kept clear for the town: near the distribution yard or a spaceship's plaza. */
export function isKeptClearForTown(x: number, z: number) {
  return (
    Math.hypot(x - DISTRIBUTION_YARD_SITE.x, z - DISTRIBUTION_YARD_SITE.z) <
      DISTRIBUTION_YARD_CLEARANCE_M ||
    SPACESHIP_SITES.some(
      (site) =>
        Math.hypot(x - site.x, z - site.z) < SPACESHIP_PLAZA_CLEARANCE_M,
    )
  );
}

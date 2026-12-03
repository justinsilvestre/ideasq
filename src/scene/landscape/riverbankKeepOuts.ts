import { SPACESHIP_PLAZA_RADIUS_M } from "../../layout/spaceshipSize";
import { CROSS_LINE_PATH } from "../../layout/tramLines";
import {
  DISTRIBUTION_YARD_SITE,
  SPACESHIP_SITES,
} from "../../layout/townPlacements";

/** How far along the river, either side of the tram bridge, the banks stay clear. */
export const BRIDGE_CLEARANCE_M = 25;
export const DISTRIBUTION_YARD_CLEARANCE_M = 90;
export const SPACESHIP_PLAZA_CLEARANCE_M = SPACESHIP_PLAZA_RADIUS_M + 5;

/** Where the tram crosses the river, as a distance south. */
export const TRAM_BRIDGE_Z = CROSS_LINE_PATH.at(-1)![1];

/** Tells whether a point beside the river is kept clear for the town: near the tram bridge, the distribution yard or a spaceship's plaza. */
export function isKeptClearForTown(x: number, z: number) {
  return (
    Math.abs(z - TRAM_BRIDGE_Z) < BRIDGE_CLEARANCE_M ||
    Math.hypot(x - DISTRIBUTION_YARD_SITE.x, z - DISTRIBUTION_YARD_SITE.z) <
      DISTRIBUTION_YARD_CLEARANCE_M ||
    SPACESHIP_SITES.some(
      (site) =>
        Math.hypot(x - site.x, z - site.z) < SPACESHIP_PLAZA_CLEARANCE_M,
    )
  );
}

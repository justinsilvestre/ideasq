import { sectorBoundaryAngles } from "./sectorBoundaryAngles";
import { NEIGHBOURHOOD_COUNT, SECTOR_START_ANGLE } from "./townDimensions";

const BOUNDARY_ANGLES = sectorBoundaryAngles(
  NEIGHBOURHOOD_COUNT,
  SECTOR_START_ANGLE,
);

/** Paved avenues run from the square along every other neighbourhood boundary, each to a spaceship. */
export const MAIN_PATH_ANGLES = BOUNDARY_ANGLES.filter(
  (_, index) => index % 2 === 1,
);

/** Greenways, strips of park that widen toward the town edge, run along the boundaries between the avenues. */
export const GREENWAY_ANGLES = BOUNDARY_ANGLES.filter(
  (_, index) => index % 2 === 0,
);

/** Returns whether the avenue of neighbourhood `sector` lies on the side where angles are smaller. */
export function hasAvenueAtStart(sector: number) {
  return sector % 2 === 1;
}

import {
  MOUNTAIN_FOOT_Z,
  riverXAt,
  terrainHeightAt,
  unterracedHeightAt,
} from "../../layout/siteGeography";

const EAST_LIMIT_X = 1600;
const WEST_LIMIT_X = -4400;
const PATH_SPACING_M = 30;
const SCAN_STEP_M = 5;
const SCAN_DISTANCE_M = 3000;
const WATER_ABOVE_TERRACE_M = 1;

/**
 * Returns the [x, y, z] points of an irrigation channel that leaves the river and runs west along the terrace at `height` metres.
 */
export function irrigationChannelPath(height: number) {
  const path: [number, number, number][] = [];
  for (let x = EAST_LIMIT_X; x >= WEST_LIMIT_X; x -= PATH_SPACING_M) {
    const z = terraceMiddleZ(x, height);
    if (z !== undefined && x < riverXAt(z))
      path.push([x, unterracedHeightAt(x, z) + WATER_ABOVE_TERRACE_M, z]);
  }
  return path;
}

/** Returns how far south, at a given x, lies the middle of the first terrace at exactly `height` metres, scanning uphill from the mountains' foot. */
export function terraceMiddleZ(x: number, height: number) {
  let terraceStartZ: number | undefined;
  for (let distance = 0; distance <= SCAN_DISTANCE_M; distance += SCAN_STEP_M) {
    const z = MOUNTAIN_FOOT_Z - distance;
    const isOnTerrace = terrainHeightAt(x, z) === height;
    if (isOnTerrace && terraceStartZ === undefined) terraceStartZ = z;
    if (!isOnTerrace && terraceStartZ !== undefined)
      return (terraceStartZ + z + SCAN_STEP_M) / 2;
  }
  return terraceStartZ;
}

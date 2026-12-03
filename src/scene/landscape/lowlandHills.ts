import { MOUNTAIN_FOOT_Z } from "../../layout/siteGeography";
import { lakeShoreZAt } from "./lakeShore";

/**
 * The level basin that holds the town and its spaceships, the river and the buffalo pasture, as a circle around the town
 * and a rectangle along the river from the mountains' foot to the lake.
 */
const BASIN_CIRCLE = { x: 50, z: 0, radius: 900 };
const BASIN_RIVER_STRIP = { minX: 350, maxX: 1300 };

const HILL_TOP_M = 110;

/** Distance beyond the basin's edge over which the hills rise to their full height. */
const HILL_RISE_M = 550;

/** The hills sink back to level ground over this distance before the mountains' foot and before the beach. */
const FOOT_FADE_M = 260;
const SHORE_FADE_M = 220;
const BEACH_SETBACK_M = 20;

/**
 * Returns the height of the low wooded hills on the plain at a point.
 * The ground is level within the basin around the town, the river and the pasture,
 * along the foot of the mountains, where the terraces begin, and at the lakeshore. Elsewhere it rolls into hills.
 */
export function hillHeightAt(x: number, z: number) {
  const rise = smoothstep(distanceOutsideBasin(x, z) / HILL_RISE_M);
  const footFade = smoothstep((z - MOUNTAIN_FOOT_Z) / FOOT_FADE_M);
  const shoreFade = smoothstep(
    (lakeShoreZAt(x) - BEACH_SETBACK_M - z) / SHORE_FADE_M,
  );
  return HILL_TOP_M * rise * footFade * shoreFade * rollingAt(x, z);
}

/** Returns how far a point lies outside the level basin, or 0 inside it. */
export function distanceOutsideBasin(x: number, z: number) {
  const fromCircle =
    Math.hypot(x - BASIN_CIRCLE.x, z - BASIN_CIRCLE.z) - BASIN_CIRCLE.radius;
  const fromStrip = Math.max(
    BASIN_RIVER_STRIP.minX - x,
    x - BASIN_RIVER_STRIP.maxX,
    0,
  );
  return Math.max(Math.min(fromCircle, fromStrip), 0);
}

/** Returns a share between about 0.4 and 1 that varies over several hundred metres, so the hills rise and dip. */
function rollingAt(x: number, z: number) {
  return (
    0.7 +
    0.3 * Math.sin(x / 310 + Math.sin(z / 270)) * Math.cos(z / 230 - x / 570)
  );
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

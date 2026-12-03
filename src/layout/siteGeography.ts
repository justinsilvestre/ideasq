import { memoizeByNumber } from "../memoizeByNumber";
/**
 * The land around the town, in metres, with the town centre at the origin.
 * The lake lies to the south, the mountains to the north, and the river flows south past the town's east side.
 */

/**
 * The lakeshore runs east to west south of the town centre,
 * leaving a 50 m public shore park between the town's 470 m edge and the water.
 */
export const SHORE_Z = 520;

/**
 * Where the level ground ends and the mountains begin, north of the town.
 * Only right behind the town does the foot touch this line. Elsewhere it curves further north.
 */
export const MOUNTAIN_FOOT_Z = -620;

/** The foot swings north in broad bays, up to this deep. */
const FOOT_BAY_M = 200;

/** Each gully also cuts a small bay into the foot, up to this deep, between the toes of the spurs on either side. */
const FOOT_GULLY_BAY_M = 80;

/** The foot curves away from its planned line over this distance either side of the town's north–south axis. */
const FOOT_TOE_HALF_WIDTH_M = 300;

/** Height of each terrace above the one below. The steps are tall, so that a few broad terraces show from the town. */
export const TERRACE_STEP_M = 10;

/** Share of each terrace's width, on its uphill side, taken by the sloping wall up to the next terrace. */
export const TERRACE_WALL_SHARE = 0.5;

/** Rice terraces climb the slopes up to this height; forest covers the land above. */
export const TERRACE_TOP_M = 190;

const PEAK_HEIGHT_M = 1100;

/** How far uphill the terraced lower slopes reach their top, in metres. */
const LOWER_SLOPE_DEPTH_M = 450;

/** The lower slopes steepen with height, as `distance ** LOWER_SLOPE_CURVE`. */
const LOWER_SLOPE_CURVE = 1.4;

const VALLEY_HALF_WIDTH_M = 450;

/** Half the width of the river valley's level floor, where the river winds. */
const VALLEY_FLOOR_HALF_WIDTH_M = 70;

/** Largest distance, in metres, that spurs push the contours downhill and gullies pull them uphill. */
const SPUR_REACH_M = 100;

/** Distance uphill from the foot over which spurs and gullies grow to their full size. */
const SPUR_GROWTH_M = 160;

/**
 * The river's course from the mountains to the lake, as [x, z] points running south.
 * It comes down a valley behind the middle of the town and curves round to pass the town's east side.
 */
export const RIVER_COURSE: [number, number][] = [
  [150, -4600],
  [120, -3200],
  [260, -2100],
  [520, -1250],
  [680, -550],
  [620, 0],
  [630, 300],
  [700, 560],
];

/** Returns how far east the river runs at a given distance south. */
export function riverXAt(z: number) {
  const nextIndex = RIVER_COURSE.findIndex(([, pointZ]) => pointZ >= z);
  if (nextIndex <= 0)
    return RIVER_COURSE[nextIndex === 0 ? 0 : RIVER_COURSE.length - 1]![0];
  const [x1, z1] = RIVER_COURSE[nextIndex - 1]!;
  const [x2, z2] = RIVER_COURSE[nextIndex]!;
  return x1 + ((z - z1) / (z2 - z1)) * (x2 - x1);
}

/**
 * Returns the ground's height at a point: level around the town and lake,
 * rising steeply north of the mountains' foot, with terraces on the lower slopes and a valley along the river.
 * Each terrace is flat, and rises to the next along a short sloping wall.
 */
export function terrainHeightAt(x: number, z: number) {
  const height = unterracedHeightAt(x, z);
  if (height >= TERRACE_TOP_M) return height;
  const level = height / TERRACE_STEP_M;
  const terrace = Math.floor(level);
  const wallProgress =
    (level - terrace - (1 - TERRACE_WALL_SHARE)) / TERRACE_WALL_SHARE;
  return (terrace + smoothstep(wallProgress)) * TERRACE_STEP_M;
}

/**
 * Returns the height the mountainside would have without terraces cut into it.
 * Spurs and gullies running down the slope bend its contours, so that terraces following them curve.
 */
export function unterracedHeightAt(x: number, z: number) {
  const distanceUphill = mountainFootZAt(x) - z;
  if (distanceUphill <= 0) return 0;
  const spurShift =
    SPUR_REACH_M * spurAt(x, z) * smoothstep(distanceUphill / SPUR_GROWTH_M);
  const slopeHeight = slopeProfile(Math.max(distanceUphill + spurShift, 0));
  const ridges = 1 + 0.2 * Math.sin(x / 530) * Math.sin(distanceUphill / 700);
  const fromFloor = Math.abs(x - riverXAt(z)) - VALLEY_FLOOR_HALF_WIDTH_M;
  const valley = smoothstep(fromFloor / VALLEY_HALF_WIDTH_M);
  return slopeHeight * ridges * (0.1 + 0.9 * valley);
}

/**
 * Returns where the mountains begin at a given distance east: on the planned line behind the town, and further north elsewhere.
 * The foot curves round the toe of each spur and back into each gully, within broader bays.
 */
export const mountainFootZAt = memoizeByNumber((x: number) => {
  const bay =
    0.5 + 0.3 * Math.sin(x / 380 + 0.7) + 0.2 * Math.sin(x / 170 + 2.1);
  const gullyBay = (1 - spurAt(x, MOUNTAIN_FOOT_Z)) / 2;
  const hold = smoothstep(Math.abs(x) / FOOT_TOE_HALF_WIDTH_M);
  return (
    MOUNTAIN_FOOT_Z - (FOOT_BAY_M * bay + FOOT_GULLY_BAY_M * gullyBay) * hold
  );
});

/**
 * Returns how far a spur (positive) or gully (negative) runs down the mountainside at a point, between -1 and 1.
 * Two broad waves of different lengths are mixed so that the pattern does not visibly repeat, and spurs wind as they descend.
 */
export function spurAt(x: number, z: number) {
  const across = x + 45 * Math.sin((MOUNTAIN_FOOT_Z - z) / 230 + x / 610);
  return (
    0.65 * Math.sin(across / 90 + 1.3) + 0.35 * Math.sin(across / 210 + 4.1)
  );
}

/** Returns the height of the mountainside `distance` metres uphill from its foot, before ridges and the valley shape it. */
function slopeProfile(distance: number) {
  if (distance <= LOWER_SLOPE_DEPTH_M)
    return (
      TERRACE_TOP_M * (distance / LOWER_SLOPE_DEPTH_M) ** LOWER_SLOPE_CURVE
    );
  const slopeAtTop = (LOWER_SLOPE_CURVE * TERRACE_TOP_M) / LOWER_SLOPE_DEPTH_M;
  const upperRise = PEAK_HEIGHT_M - TERRACE_TOP_M;
  const upperLength = upperRise / slopeAtTop;
  return (
    TERRACE_TOP_M +
    upperRise * (1 - Math.exp(-(distance - LOWER_SLOPE_DEPTH_M) / upperLength))
  );
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

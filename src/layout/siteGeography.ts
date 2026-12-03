/**
 * The land around the town, in metres, with the town centre at the origin.
 * The lake lies to the south, the mountains to the north, and the river flows south past the town's east side.
 */

/**
 * The lakeshore runs east to west south of the town centre,
 * leaving a 50 m public shore park between the town's 470 m edge and the water.
 */
export const SHORE_Z = 520;

/** Where the level ground ends and the mountains begin, north of the town. */
export const MOUNTAIN_FOOT_Z = -620;

export const TERRACE_STEP_M = 5;

/** Rice terraces climb the slopes up to this height; forest covers the land above. */
export const TERRACE_TOP_M = 190;

const PEAK_HEIGHT_M = 900;
const PEAK_DISTANCE_M = 2600;
const VALLEY_HALF_WIDTH_M = 450;

/** The river's course from the mountains to the lake, as [x, z] points running south. */
export const RIVER_COURSE: [number, number][] = [
  [1500, -4600],
  [1150, -2400],
  [850, -1200],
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
 * rising in ridges north of the mountains' foot, with terraces on the lower slopes and a valley along the river.
 */
export function terrainHeightAt(x: number, z: number) {
  const distanceUphill = MOUNTAIN_FOOT_Z - z;
  if (distanceUphill <= 0) return 0;
  const progress = Math.min(distanceUphill / PEAK_DISTANCE_M, 1);
  const ridges = 1 + 0.25 * Math.sin(x / 530) * Math.sin(distanceUphill / 700);
  const valley = smoothstep(Math.abs(x - riverXAt(z)) / VALLEY_HALF_WIDTH_M);
  const height = PEAK_HEIGHT_M * progress ** 2 * ridges * (0.1 + 0.9 * valley);
  if (height >= TERRACE_TOP_M) return height;
  return Math.floor(height / TERRACE_STEP_M) * TERRACE_STEP_M;
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

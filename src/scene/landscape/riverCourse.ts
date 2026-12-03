import { densifyPolyline } from "../../layout/densifyPolyline";
import { smoothPath } from "../../layout/smoothPath";
import { RIVER_COURSE, riverXAt, SHORE_Z } from "../../layout/siteGeography";
import { RIVER_DELTA_TIP_X } from "./lakePlannedShore";
import { lakeShoreZAt } from "./lakeShore";

/** The reach of the river, as [north, south] limits of z, that runs past the town and must keep to its planned line and width. */
export const RIVER_TOWN_REACH = [-800, SHORE_Z - 30] as const;
/** Where the river leaves its delta for the lake, at the delta's tip. */
export const RIVER_MOUTH_Z = lakeShoreZAt(RIVER_DELTA_TIP_X);
/** How far the river runs on into the lake, where its water fades into the lake's. */
const RUN_INTO_LAKE_M = 55;
/** How far west of its planned line the river drifts as it crosses its delta, to arrive at the delta's tip. */
const DELTA_DRIFT_M = extendedRiverXAt(RIVER_MOUTH_Z) - RIVER_DELTA_TIP_X;
/** The share of the way across the delta by which the river has finished drifting, and runs straight on to the tip. */
const DELTA_DRIFT_SHARE = 0.45;
/** Where the river has left the town behind and may wander freely through the mountain valley. */
const WILD_REACH_START_Z = -1200;

const SAMPLE_SPACING_M = 20;
/** Points of the densely sampled line are this close, so that curves drawn along the river look smooth. */
const DENSE_SPACING_M = 2;
const SMOOTHING_ROUNDS = 2;

/** The sines making up the river's sideways wander, as [share of the swing, wavelength in metres, phase]. */
const MEANDER_TERMS = [
  [0.55, 520, 0.4],
  [0.3, 330, 2.6],
  [0.15, 210, 5.1],
] as const;
const TOWN_SWING_M = 5;
const WILD_SWING_M = 32;
/** How far upstream of the wild reach's start the valley has narrowed fully. */
const NARROW_VALLEY_CLIMB_M = 1200;

/** The sines making up the river's changes in width, as [share of the variation, wavelength in metres, phase]. */
const WIDTH_TERMS = [
  [0.6, 410, 0.3],
  [0.4, 170, 2.0],
] as const;

/** Returns the river's meandering centre line, from the mountains to the lake, as [x, z] points a few metres apart. */
export function riverCentreLine() {
  const firstZ = RIVER_COURSE[0]![1];
  const lastZ = RIVER_MOUTH_Z + RUN_INTO_LAKE_M;
  const count = Math.ceil((lastZ - firstZ) / SAMPLE_SPACING_M) + 1;
  const points = Array.from({ length: count }, (_, index) => {
    const z = Math.min(firstZ + index * SAMPLE_SPACING_M, lastZ);
    return [riverCentreXAt(z), z] as [number, number];
  });
  return smoothPath(points, SMOOTHING_ROUNDS);
}

/** Returns how far east the river's centre runs at a given distance south, to within a metre or two of its centre line. */
export function riverCentreXAt(z: number) {
  const drift = smoothstep(deltaProgressAt(z) / DELTA_DRIFT_SHARE);
  return (
    extendedRiverXAt(z) + (1 - drift) * meanderAt(z) - drift * DELTA_DRIFT_M
  );
}

/** Returns the river's centre line with its points only a couple of metres apart. */
export function denseRiverCentreLine() {
  return densifyPolyline(riverCentreLine(), DENSE_SPACING_M);
}

/** Returns the river's full width in metres at a given distance south: steady past the town, and varied upstream. */
export function riverWidthAt(z: number) {
  const wildness = wildnessAt(z);
  const townWidth = 30 + 4 * Math.sin(z / 41 + 1);
  const wildWidth = 29 + 10 * sumOfSines(WIDTH_TERMS, z);
  return (1 - wildness) * townWidth + wildness * wildWidth;
}

/** Returns the planned line's x, carried on straight beyond its last point across the delta. */
function extendedRiverXAt(z: number) {
  const [x1, z1] = RIVER_COURSE.at(-2)!;
  const [x2, z2] = RIVER_COURSE.at(-1)!;
  if (z <= z2) return riverXAt(z);
  return x2 + ((z - z2) * (x2 - x1)) / (z2 - z1);
}

/** Returns 0 north of the delta, rising evenly to 1 where the river reaches the delta's tip. */
function deltaProgressAt(z: number) {
  const deltaStartZ = RIVER_TOWN_REACH[1];
  const progress = (z - deltaStartZ) / (RIVER_MOUTH_Z - deltaStartZ);
  return Math.min(Math.max(progress, 0), 1);
}

/** Returns how far east of its planned line the river swings at a given distance south. */
function meanderAt(z: number) {
  const wildSwing = WILD_SWING_M * valleyOpennessAt(z);
  const swing = TOWN_SWING_M + wildnessAt(z) * (wildSwing - TOWN_SWING_M);
  return swing * sumOfSines(MEANDER_TERMS, z);
}

/**
 * Returns 1 where the valley floor is broad, near the mountains' foot, falling to a fifth higher up where its sides close in.
 * Narrowing the river's swing there keeps the water from cutting into the valley's sides.
 */
function valleyOpennessAt(z: number) {
  const climb = Math.max(WILD_REACH_START_Z - z, 0) / NARROW_VALLEY_CLIMB_M;
  return 1 / (1 + 4 * Math.min(climb * climb, 1));
}

/** Returns 0 along and below the town's reach of the river, rising smoothly to 1 in the mountain valley. */
function wildnessAt(z: number) {
  const [townNorthZ] = RIVER_TOWN_REACH;
  return smoothstep((townNorthZ - z) / (townNorthZ - WILD_REACH_START_Z));
}

function sumOfSines(
  terms: readonly (readonly [number, number, number])[],
  z: number,
) {
  return terms.reduce(
    (sum, [share, wavelength, phase]) =>
      sum + share * Math.sin((2 * Math.PI * z) / wavelength + phase),
    0,
  );
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

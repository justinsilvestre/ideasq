import { memoizeByNumber } from "../../memoizeByNumber";
import { SHORE_Z } from "../../layout/siteGeography";
import {
  DELTA_REED_X_RANGES,
  plannedShoreZAt,
  RIVER_MOUTH_SHORE_XS,
} from "./lakePlannedShore";

/** The stretch of shore, from west to east, shaped around the town, the shore park and the buffalo pasture. */
export const PLANNED_SHORE_X_RANGE = [-600, 1150] as const;

/** How far beyond the west and east ends of the planned stretch the shore takes to turn wild. */
const BLEND_LENGTHS_M = [300, 400] as const;
const PLANNED_BEACH_WIDTH_M = 15;

/** The broad sines shaping the wild shore's bays and headlands, as [share of the wave, wavelength in metres, phase]. */
const BROAD_TERMS = [
  [0.5, 587, 0.7],
  [0.3, 331, 2.1],
  [0.2, 173, 4.4],
] as const;
/** The small sines that roughen the shore, as [amplitude in metres, wavelength in metres, phase]. */
const RIPPLE_TERMS = [
  [8, 90, 1.9],
  [4, 41, 0.3],
  [2, 19, 5.2],
] as const;
/** How far the broad wave's input is pushed to and fro, so that its bays and headlands are spaced unevenly. */
const WARP = {
  amplitude: 70,
  wavelength: 2 * Math.PI * 430,
  phase: 1,
} as const;
/** How sharply headlands are narrowed and bays broadened. Larger values exaggerate the difference. */
const ASYMMETRY = 1.5;
const HEADLAND_REACH_M = 165;
const WAVE_BASE_M = -10;
/** The shore's distance south of the planned line over which the beach of a bay narrows to nothing. */
const BEACH_FADE_M = [-5, 20] as const;
/** The shore's distance south of the planned line between which reeds grow, beyond the beaches and short of the headlands' tips. */
const REEDY_OFFSET_M = [20, 105] as const;

/**
 * Returns where the lake's shore lies at a given distance east.
 * In front of the town it keeps 50 m from the town's edge, rounding out under the southern spaceships and around the river's delta;
 * elsewhere it wanders north into bays and south around headlands.
 */
export const lakeShoreZAt = memoizeByNumber((x: number) => {
  const wildness = wildnessAt(x);
  const ripple = sumOfSines(RIPPLE_TERMS, x);
  return (
    (1 - wildness) * plannedShoreZAt(x, ripple) +
    wildness * (SHORE_Z + broadWanderAt(x) + ripple)
  );
});

/** Returns how wide the sand beach is landward of the shore: full width in front of the town and in bays, none on headlands or across the river's mouth. */
export function lakeBeachWidthAt(x: number) {
  const wildness = wildnessAt(x);
  if (x > RIVER_MOUTH_SHORE_XS.west && x < RIVER_MOUTH_SHORE_XS.east) return 0;
  return (
    PLANNED_BEACH_WIDTH_M *
    (1 -
      wildness +
      wildness * (1 - smoothstep(...BEACH_FADE_M, broadWanderAt(x))))
  );
}

/**
 * Tells whether reeds grow at the shore: on the flanks of the river's delta,
 * and on wild stretches between the beaches of bays and the bare tips of headlands.
 */
export function isReedyShoreAt(x: number) {
  const offset = broadWanderAt(x);
  const [reedsFrom, reedsTo] = REEDY_OFFSET_M;
  const isOnDeltaFlank = DELTA_REED_X_RANGES.some(
    ([west, east]) => x > west && x < east,
  );
  return (
    isOnDeltaFlank ||
    (wildnessAt(x) > 0.95 && offset > reedsFrom && offset < reedsTo)
  );
}

/** Returns 0 along the planned stretch of shore, rising smoothly to 1 a few hundred metres beyond either end. */
function wildnessAt(x: number) {
  const [west, east] = PLANNED_SHORE_X_RANGE;
  const [westBlend, eastBlend] = BLEND_LENGTHS_M;
  return Math.max(
    smoothstep(0, westBlend, west - x),
    smoothstep(0, eastBlend, x - east),
  );
}

/**
 * Returns how far south of the planned line the wild shore's bays and headlands reach, before the small ripples.
 * An exponential shaping of the wave makes headlands narrow and tall, and bays broad and shallow.
 */
function broadWanderAt(x: number) {
  const warpedX =
    x +
    WARP.amplitude * Math.sin((2 * Math.PI * x) / WARP.wavelength + WARP.phase);
  const broad = sumOfSines(BROAD_TERMS, warpedX);
  const shaped = Math.expm1(ASYMMETRY * broad) / Math.expm1(ASYMMETRY);
  return WAVE_BASE_M + HEADLAND_REACH_M * shaped;
}

function sumOfSines(
  terms: readonly (readonly [number, number, number])[],
  x: number,
) {
  return terms.reduce(
    (sum, [amplitude, wavelength, phase]) =>
      sum + amplitude * Math.sin((2 * Math.PI * x) / wavelength + phase),
    0,
  );
}

function smoothstep(from: number, to: number, value: number) {
  const progress = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return progress * progress * (3 - 2 * progress);
}

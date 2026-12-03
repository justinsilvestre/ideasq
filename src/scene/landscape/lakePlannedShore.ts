import { SHORE_Z } from "../../layout/siteGeography";

/** Where the river's delta reaches furthest into the lake, and where the river leaves it. */
export const RIVER_DELTA_TIP_X = 680;

/**
 * Where the river's banks, having curved apart at its mouth, join the lake's shore on either side of the delta's tip, as distances east.
 * The delta's front runs level between these points, and the beach stops at them, leaving the stretch between to the river.
 */
export const RIVER_MOUTH_SHORE_XS = { west: 620, east: 735 } as const;

/** The stretches of the delta's flanks, as [west, east] limits of x, where reeds grow on either side of the river's mouth. */
export const DELTA_REED_X_RANGES = [
  [545, 620],
  [735, 835],
] as const;

/** The shore follows this circle around the town centre, 50 m beyond the town's edge. */
const TOWN_SHORE_RADIUS_M = 520;
/** West of the town the shore curves on north along this wider circle, into a bay. */
const WEST_BAY_RADIUS_M = 560;
const PIER_HALF_WIDTH_M = 60;
/** How far the shore beside the pier drops back toward the town's circle, over the 40 m beyond the pier's stretch. */
const PIER_FALLOFF_M = 30;
/** How far south of the planned line the shore lies east of the town, before the delta and the ripples. */
const EAST_OFFSET_M = 2;
const RIPPLE_REACH_M = 2;

/**
 * The low headlands under the two southern spaceships, as parabolic humps:
 * the hump's foot, its height above that, and its reach toward and away from the town centre.
 */
const HEADLANDS = [-1, 1].map((side) => ({
  x: side * 315,
  footZ: 300,
  height: 228,
  inner: 131,
  outer: 135,
}));

/** The delta, as how far it bulges into the lake, and how far west and east of its tip it reaches along the shore. */
const DELTA = { offset: 78, west: 175, east: 210 } as const;

/** The western bay's floor, and the stretch over which the shore climbs back out of it to the planned line. */
const WEST_BAY = { floorZ: 290, startX: -480, length: 420 } as const;

/**
 * Returns where the shore lies in front of the town, given the wild shore's small ripples in metres.
 * It follows a circle 50 m beyond the town's edge, rounds out over low headlands under the southern spaceships,
 * curves north into a broad bay to the west, and bulges out around the river's delta to the east.
 */
export function plannedShoreZAt(x: number, ripple: number) {
  const town = softMax(townCircleZAt(x), pierZAt(x), 4);
  const withHeadlands = HEADLANDS.reduce(
    (z, headland) => softMax(z, headlandZAt(x, headland), 8),
    town,
  );
  const withEast = softMax(withHeadlands, eastZAt(x), 8);
  const withWest = softMax(withEast, westBayZAt(x), 40);
  const awayFromPier = smoothstep((Math.abs(x) - PIER_HALF_WIDTH_M) / 40);
  return withWest + awayFromPier * RIPPLE_REACH_M * (0.5 + ripple / 28);
}

function townCircleZAt(x: number) {
  return Math.sqrt(Math.max(TOWN_SHORE_RADIUS_M ** 2 - x * x, 0));
}

/** Returns the pier's stretch of shore, level on the planned line, falling back beyond it. */
function pierZAt(x: number) {
  const beyondPier = smoothstep((Math.abs(x) - PIER_HALF_WIDTH_M) / 40);
  const farFromPier = smoothstep((Math.abs(x) - PIER_HALF_WIDTH_M - 40) / 50);
  return SHORE_Z - PIER_FALLOFF_M * beyondPier - 1000 * farFromPier;
}

function headlandZAt(x: number, headland: (typeof HEADLANDS)[number]) {
  const isInner = Math.abs(x) < Math.abs(headland.x);
  const position =
    (x - headland.x) / (isInner ? headland.inner : headland.outer);
  return headland.footZ + headland.height * (1 - position * position);
}

/** Returns the shore east of the southern spaceships: close to the planned line, bulging out around the delta. */
function eastZAt(x: number) {
  const westOfHeadland = smoothstep((HEADLANDS[1]!.x - x) / 60);
  return SHORE_Z + EAST_OFFSET_M + deltaAt(x) - 1000 * westOfHeadland;
}

/** Returns how far the delta bulges into the lake at a given distance east: fully along its level front, falling away on either flank. */
function deltaAt(x: number) {
  const { west, east } = RIVER_MOUTH_SHORE_XS;
  const flank =
    x < RIVER_DELTA_TIP_X
      ? (west - x) / (west - (RIVER_DELTA_TIP_X - DELTA.west))
      : (x - east) / (RIVER_DELTA_TIP_X + DELTA.east - east);
  return DELTA.offset * bump(Math.max(flank, 0));
}

/** Returns the shore west of the town: on along a wider circle to the bay's floor, then climbing back out to the west. */
function westBayZAt(x: number) {
  const eastOfBay = smoothstep((x - HEADLANDS[0]!.x + 45) / 40);
  const circleZ = Math.sqrt(Math.max(WEST_BAY_RADIUS_M ** 2 - x * x, 0));
  const climb = smoothstep((WEST_BAY.startX - x) / WEST_BAY.length);
  const climbZ = WEST_BAY.floorZ + (SHORE_Z - WEST_BAY.floorZ) * climb;
  return softMax(circleZ, climbZ, 40) - 1000 * eastOfBay;
}

/** Returns a smooth hump of height 1 at 0, falling to 0 at -1 and 1 with level ends. */
function bump(position: number) {
  if (Math.abs(position) >= 1) return 0;
  return (1 - position * position) ** 3;
}

/** Returns the larger of two values, with the switch from one to the other rounded over a width of about `rounding`. */
function softMax(first: number, second: number, rounding: number) {
  return (
    (first + second + Math.sqrt((first - second) ** 2 + rounding ** 2)) / 2
  );
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

import {
  mountainFootZAt,
  riverXAt,
  spurAt,
  TERRACE_TOP_M,
  unterracedHeightAt,
} from "../../layout/siteGeography";
import { DISTRIBUTION_YARD_SITE } from "../../layout/townPlacements";
import { SHORE_PARK_X_RANGE, shoreParkBackZAt } from "../town/shoreParkPlan";
import { RIVER_DELTA_TIP_X } from "./lakePlannedShore";
import { lakeShoreZAt } from "./lakeShore";
import { hillHeightAt } from "./lowlandHills";
import { riverCentreXAt, riverWidthAt } from "./riverCourse";
import { meadowPatchAt } from "./plainGroundGeometry";

/** Height in metres above which the highest ridges show bare rock through the forest. */
export const TREE_LINE_M = 1150;

/**
 * Among the terraces, forest runs down each gully from the slopes above as a tongue that narrows to a point.
 * At the top terrace it fills a gully wherever `spurAt` falls below `GULLY_MOUTH_DEPTH`.
 * It ends between these two shares of the terraced slope's height, differently from gully to gully.
 */
const GULLY_MOUTH_DEPTH = -0.2;
const GULLY_TONGUE_END_SHARES = [0.25, 0.8] as const;
/** Metres of woodland, as `woodlandAt` measures it, for each unit of gully depth beyond the depth at which forest grows. */
const GULLY_SCALE_M = 120;
/** The forest above the terraces begins this far above the top terrace, give or take `TERRACE_EDGE_WANDER_M`. */
const FOREST_ABOVE_TERRACES_M = 12;
const TERRACE_EDGE_WANDER_M = 8;
/**
 * The least and greatest distances the forest keeps from the river's water, in the mountains and on the plain.
 * The distance wanders between them along each bank, so that the trees come down to the water in places and stand back in others.
 */
const MOUNTAIN_RIVER_SETBACK_M = [10, 75] as const;
const LOWLAND_RIVER_SETBACK_M = [6, 50] as const;
/** The sines making up the wander of the forest's edge along a bank, as [share, wavelength in metres, phase]. */
const SETBACK_WANDER_TERMS = [
  [0.6, 820, 0.9],
  [0.4, 290, 3.3],
] as const;

/** The woods give way to open meadow around the town, fully inside the inner distance from its centre. */
const TOWN_CLEARING = { inner: 600, outer: 760 };
/**
 * Across its delta the river leaves its planned line for the delta's tip.
 * The woods keep these distances west and east of the tip, south of this distance south.
 */
const DELTA_CLEARING = { west: 90, east: 130, northZ: 470 };
const PASTURE_AREA = { maxX: 1160, minZ: 230, maxZ: 540 };
const DISTRIBUTION_YARD_CLEARANCE_M = 130;
const BEACH_CLEARANCE_M = 45;
const SHORE_PARK_CLEARANCE_M = 10;
/** A strip of meadow this wide runs along the mountains' foot, below the lowest terraces. */
const FOOT_MEADOW_M = 30;

/** Meadow glades open in the lowland woods wherever the meadow pattern falls below this, on a scale of -1 to 1. */
const GLADE_THRESHOLD = -0.3;
/** Metres of woodland for each unit of the meadow pattern above the glade threshold. */
const GLADE_SCALE_M = 150;

/** The forest canopy stands this high above the ground on average, rising and dipping by `CANOPY_SWELL_M`. */
const CANOPY_HEIGHT_M = 12;
const CANOPY_SWELL_M = 4;
/** The canopy rises to its full height over this much woodland from the forest's edge. */
const CANOPY_RAMP_M = 10;

/**
 * Returns how far, roughly in metres, a point lies inside the forest or woods, or outside them when negative.
 * The value changes smoothly, so that the forest's edge, where it crosses zero, can be drawn as a smooth line.
 */
export function woodlandAt(x: number, z: number) {
  return unterracedHeightAt(x, z) > 0
    ? mountainForestAt(x, z)
    : lowlandWoodsAt(x, z);
}

/** Returns whether forest or woodland covers a point, on the mountains or on the land below them. */
export function isWoodedAt(x: number, z: number) {
  return woodlandAt(x, z) > 0;
}

/**
 * Returns the height of the bare ground at a point: the mountainside, or the hills of the plain.
 * The terraces are drawn by their colours on the slope, so the ground here is the slope's smooth height.
 */
export function groundHeightAt(x: number, z: number) {
  return Math.max(unterracedHeightAt(x, z), hillHeightAt(x, z));
}

/** Returns the height of the land's visible surface: the ground, or the top of the forest canopy where trees cover it. */
export function surfaceHeightAt(x: number, z: number) {
  const canopyShare = smoothstep(woodlandAt(x, z) / CANOPY_RAMP_M);
  return groundHeightAt(x, z) + canopyShare * canopyHeightAt(x, z);
}

/** Returns how high the canopy stands above the ground, swelling and dipping like the crowns of a forest seen from afar. */
export function canopyHeightAt(x: number, z: number) {
  return (
    CANOPY_HEIGHT_M +
    CANOPY_SWELL_M *
      Math.sin(x / 37 + 2 * Math.sin(z / 53)) *
      Math.sin(z / 41 + x / 67)
  );
}

/** Forest covers the slopes above the terraces and reaches down the gullies among them, below the bare ridges and back from the river. */
function mountainForestAt(x: number, z: number) {
  const height = unterracedHeightAt(x, z);
  const terraceEdge =
    TERRACE_TOP_M +
    FOREST_ABOVE_TERRACES_M +
    TERRACE_EDGE_WANDER_M * Math.sin(x / 140 + Math.sin(z / 90));
  const inGully =
    (gullyForestDepthAt(x, height) - spurAt(x, z)) * GULLY_SCALE_M;
  return Math.min(
    Math.max(height - terraceEdge, inGully),
    TREE_LINE_M - height,
    distanceBeyondRiverSetback(x, z, MOUNTAIN_RIVER_SETBACK_M),
  );
}

/**
 * Returns the gully depth, on the scale of `spurAt`, below which forest grows at a given height on the terraced slope.
 * It falls steadily downhill, so that the forest narrows, and passes the deepest gully's depth where the tongue ends.
 */
function gullyForestDepthAt(x: number, height: number) {
  const [lowest, highest] = GULLY_TONGUE_END_SHARES;
  const endShare =
    (lowest + highest) / 2 + ((highest - lowest) / 2) * Math.sin(x / 230 + 1);
  const belowTop = (TERRACE_TOP_M - height) / (TERRACE_TOP_M * (1 - endShare));
  return GULLY_MOUTH_DEPTH - (GULLY_MOUTH_DEPTH + 1) * belowTop;
}

/** Woods cover the plain beyond the town's clearing, except on the river, pasture, shore park, beach, the mountains' foot and a few glades. */
function lowlandWoodsAt(x: number, z: number) {
  const clearing =
    (Math.hypot(x, z) - TOWN_CLEARING.inner) /
    (TOWN_CLEARING.outer - TOWN_CLEARING.inner);
  const glade =
    (meadowPatchAt(x, z) - GLADE_THRESHOLD - Math.max(1 - clearing, 0)) *
    GLADE_SCALE_M;
  return Math.min(
    glade,
    distanceBeyondRiverSetback(x, z, LOWLAND_RIVER_SETBACK_M),
    distanceOutsidePasture(x, z),
    distanceOutsideRiverDelta(x, z),
    distanceOutsideShorePark(x, z),
    Math.hypot(x - DISTRIBUTION_YARD_SITE.x, z - DISTRIBUTION_YARD_SITE.z) -
      DISTRIBUTION_YARD_CLEARANCE_M,
    lakeShoreZAt(x) - BEACH_CLEARANCE_M - z,
    z - mountainFootZAt(x) - FOOT_MEADOW_M,
  );
}

/** Returns how far a point lies beyond the strip the forest leaves open along the river, whose width wanders along each bank. */
function distanceBeyondRiverSetback(
  x: number,
  z: number,
  [least, greatest]: readonly [number, number],
) {
  const eastOfCentre = x - riverCentreXAt(z);
  // The two banks wander differently. Blending them across the water keeps the value smooth.
  const eastShare = smoothstep(eastOfCentre / 20 + 0.5);
  const wander =
    (1 - eastShare) * setbackWanderAt(z, 0) + eastShare * setbackWanderAt(z, 2);
  return (
    Math.abs(eastOfCentre) -
    riverWidthAt(z) / 2 -
    (least + (greatest - least) * wander)
  );
}

/** Returns a smooth value between 0 and 1 that varies along the river, differently for each `phaseShift`. */
function setbackWanderAt(z: number, phaseShift: number) {
  const wave = SETBACK_WANDER_TERMS.reduce(
    (sum, [share, wavelength, phase]) =>
      sum +
      share * Math.sin((2 * Math.PI * z) / wavelength + phase + phaseShift),
    0,
  );
  return smoothstep(0.5 + 0.6 * wave);
}

function distanceOutsideRiverDelta(x: number, z: number) {
  return Math.max(
    RIVER_DELTA_TIP_X - DELTA_CLEARING.west - x,
    x - RIVER_DELTA_TIP_X - DELTA_CLEARING.east,
    DELTA_CLEARING.northZ - z,
  );
}

function distanceOutsidePasture(x: number, z: number) {
  return Math.max(
    riverXAt(z) - x,
    x - PASTURE_AREA.maxX,
    PASTURE_AREA.minZ - z,
    z - PASTURE_AREA.maxZ,
  );
}

function distanceOutsideShorePark(x: number, z: number) {
  const [west, east] = SHORE_PARK_X_RANGE;
  return (
    Math.max(west - x, x - east, shoreParkBackZAt(x) - z) -
    SHORE_PARK_CLEARANCE_M
  );
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

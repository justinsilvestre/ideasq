import {
  mountainFootZAt,
  riverXAt,
  spurAt,
  TERRACE_TOP_M,
  unterracedHeightAt,
} from "../../layout/siteGeography";
import { DISTRIBUTION_YARD_SITE } from "../../layout/townPlacements";
import { SHORE_PARK_X_RANGE, shoreParkBackZAt } from "../town/shoreParkPlan";
import { lakeShoreZAt } from "./lakeShore";
import { hillHeightAt } from "./lowlandHills";
import { meadowPatchAt } from "./plainGroundGeometry";

/** Height in metres above which the highest ridges show bare rock through the forest. */
export const TREE_LINE_M = 1150;

/** Forest grows in gullies deeper than this, on the scale of `spurAt`, among the terraces. */
const GULLY_FOREST_DEPTH = -0.5;
/** Metres of woodland, as `woodlandAt` measures it, for each unit of gully depth beyond `GULLY_FOREST_DEPTH`. */
const GULLY_SCALE_M = 120;
/** The forest above the terraces begins this far above the top terrace, give or take `TERRACE_EDGE_WANDER_M`. */
const FOREST_ABOVE_TERRACES_M = 12;
const TERRACE_EDGE_WANDER_M = 8;
const MOUNTAIN_RIVER_CLEARANCE_M = 85;

/** The woods give way to open meadow around the town, fully inside the inner distance from its centre. */
const TOWN_CLEARING = { inner: 600, outer: 760 };
const LOWLAND_RIVER_CLEARANCE_M = 45;
const PASTURE_AREA = { maxX: 1160, minZ: 230, maxZ: 540 };
const DISTRIBUTION_YARD_CLEARANCE_M = 130;
const BEACH_CLEARANCE_M = 24;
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

/** Forest fills the gullies among the terraces and the slopes above them, below the bare ridges and back from the river. */
function mountainForestAt(x: number, z: number) {
  const height = unterracedHeightAt(x, z);
  const terraceEdge =
    TERRACE_TOP_M +
    FOREST_ABOVE_TERRACES_M +
    TERRACE_EDGE_WANDER_M * Math.sin(x / 140 + Math.sin(z / 90));
  const inGully = (GULLY_FOREST_DEPTH - spurAt(x, z)) * GULLY_SCALE_M;
  return Math.min(
    Math.max(height - terraceEdge, inGully),
    TREE_LINE_M - height,
    Math.abs(x - riverXAt(z)) - MOUNTAIN_RIVER_CLEARANCE_M,
  );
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
    Math.abs(x - riverXAt(z)) - LOWLAND_RIVER_CLEARANCE_M,
    distanceOutsidePasture(x, z),
    distanceOutsideShorePark(x, z),
    Math.hypot(x - DISTRIBUTION_YARD_SITE.x, z - DISTRIBUTION_YARD_SITE.z) -
      DISTRIBUTION_YARD_CLEARANCE_M,
    lakeShoreZAt(x) - BEACH_CLEARANCE_M - z,
    z - mountainFootZAt(x) - FOOT_MEADOW_M,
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

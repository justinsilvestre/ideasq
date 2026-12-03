import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { lakeShoreZAt } from "../landscape/lakeShore";
import { treeAt } from "./treeAt";

/** The beach at the water's edge is this deep; the park lies behind it. */
const BEACH_DEPTH_M = 15;

/** The shore park runs from the town's west side to the distribution yard in the east. */
export const SHORE_PARK_X_RANGE = [-650, 385] as const;

/** The park reaches back to here, under the town's edge, or this far behind the beach where the town curves away. */
const PARK_BACK_Z = 440;
const PARK_LEAST_DEPTH_M = 50;

/** How far behind the beach the shore path runs, and how wide it is. */
const WALK_SETBACK_M = 6;
export const SHORE_WALK_WIDTH_M = 4;

const SAMPLE_SPACING_M = 10;

/** Returns where the beach begins at a given distance east: the park's front edge. */
export function beachBackZAt(x: number) {
  return lakeShoreZAt(x) - BEACH_DEPTH_M;
}

/** Returns where the park's back edge lies at a given distance east. */
export function shoreParkBackZAt(x: number) {
  return Math.min(PARK_BACK_Z, beachBackZAt(x) - PARK_LEAST_DEPTH_M);
}

/** Returns where the middle of the path along the back of the beach lies at a given distance east. */
export function shoreWalkZAt(x: number) {
  return beachBackZAt(x) - WALK_SETBACK_M;
}

/** Points every few metres along the shore park, from west to east, at which its outline is drawn. */
export const SHORE_PARK_XS = Array.from(
  {
    length:
      Math.round(
        (SHORE_PARK_X_RANGE[1] - SHORE_PARK_X_RANGE[0]) / SAMPLE_SPACING_M,
      ) + 1,
  },
  (_, index) => SHORE_PARK_X_RANGE[0] + index * SAMPLE_SPACING_M,
);

/** A pier at the end of the path from the gathering ground to the lake. */
export const PIER = { length: 70, width: 4, headWidth: 18, headDepth: 6 };

const random = createSeededRandom(88);

const TREE_COUNT = 110;
const TOWN_EDGE_CLEARANCE_M = 6;
const WALK_CLEARANCE_M = 5;

/** Keeps trees off the path from the gathering ground to the pier. */
function isClearOfPierPath(point: { x: number; z: number }) {
  return Math.abs(point.x) > 9;
}

/** Returns how far north a park tree may stand at a given distance east: clear of the town's edge, or within the park. */
function treeNorthLimitAt(x: number) {
  const townEdgeZ =
    Math.abs(x) < TOWN_RADIUS_M ? Math.sqrt(TOWN_RADIUS_M ** 2 - x ** 2) : 0;
  return Math.max(
    townEdgeZ + TOWN_EDGE_CLEARANCE_M,
    shoreParkBackZAt(x) + TOWN_EDGE_CLEARANCE_M,
  );
}

/** Trees scattered along the park, between the town's edge path and the shore path. */
export const SHORE_TREE_SITES = Array.from({ length: TREE_COUNT }, () => {
  const x = randomBetween(
    random,
    SHORE_PARK_X_RANGE[0] + 5,
    SHORE_PARK_X_RANGE[1] - 5,
  );
  const [north, south] = [
    treeNorthLimitAt(x),
    shoreWalkZAt(x) - WALK_CLEARANCE_M,
  ];
  return { x, z: randomBetween(random, north, south), hasRoom: north < south };
})
  .filter((point) => point.hasRoom && isClearOfPierPath(point))
  .map(({ x, z }) => treeAt({ x, z }, random, [2.6, 4]));

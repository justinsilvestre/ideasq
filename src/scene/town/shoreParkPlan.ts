import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { SHORE_Z } from "../../layout/siteGeography";
import { treeAt } from "./treeAt";

/** The beach at the water's edge is this deep; the park lies behind it. */
const BEACH_DEPTH_M = 15;

/** The shore park, as a rectangle, from the town's west side to the distribution yard in the east. */
export const SHORE_PARK = {
  x: -132.5,
  z: (440 + SHORE_Z - BEACH_DEPTH_M) / 2,
  width: 1035,
  depth: SHORE_Z - BEACH_DEPTH_M - 440,
};

/** A path along the back of the beach. */
export const SHORE_WALK = {
  x: SHORE_PARK.x,
  z: SHORE_Z - BEACH_DEPTH_M - 6,
  width: SHORE_PARK.width,
  depth: 4,
};

/** A pier at the end of the path from the gathering ground to the lake. */
export const PIER = { length: 70, width: 4, headWidth: 18, headDepth: 6 };

const random = createSeededRandom(88);

const TREE_COUNT = 110;
const WEST_X = SHORE_PARK.x - SHORE_PARK.width / 2;
/** Keeps trees off the path from the gathering ground to the pier. */
function isClearOfPierPath(point: { x: number; z: number }) {
  return Math.abs(point.x) > 9;
}

/** Trees scattered along the park, between the town's edge path and the shore path. */
export const SHORE_TREE_SITES = Array.from({ length: TREE_COUNT }, () => ({
  x: randomBetween(random, WEST_X + 5, WEST_X + SHORE_PARK.width - 5),
  z: randomBetween(random, 476, SHORE_WALK.z - 5),
}))
  .filter(isClearOfPierPath)
  .map((point) => treeAt(point, random, [2.6, 4]));

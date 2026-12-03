import { createSeededRandom } from "../../createSeededRandom";
import {
  distanceFromRadialLine,
  isInsideFootprint,
} from "../../layout/footprintCorners";
import { HOUSE_GROUP_PLAN } from "../../layout/houseGroupPlan";
import { pointAtAngle } from "../../layout/polarPlacement";
import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import { RING_BOULEVARD } from "../../layout/ringBoulevard";
import {
  CENTRAL_SQUARE_RADIUS_M,
  LANE_WIDTH_M,
  MAIN_PATH_WIDTH_M,
  SQUARE_RING_WIDTH_M,
  TOWN_RADIUS_M,
} from "../../layout/townDimensions";
import {
  EDGE_PATH_WIDTH_M,
  RING_LANE_INNER_RADII,
  ROW_LANES,
} from "../../layout/townRoutes";
import {
  CIVIC_DISCS,
  CIVIC_FOOTPRINTS,
} from "../../measurement/townFootprints";
import { HOUSE_GROUP_BUILDING_SITES } from "./houseGroupVariants";
import { steps, treeAt } from "./treeAt";

const random = createSeededRandom(2718);

const TREE_SPACING_M = 10;

/** How far a verge tree stands from the edge of its lane or path. */
const VERGE_OFFSET_M = 1.6;

/** Room kept between a tree's trunk and the walls of a building. */
const BUILDING_CLEARANCE_M = 2.4;

/** Room kept between a tree's trunk and the edge of a crossing route. */
const CROSSING_CLEARANCE_M = 2.5;

/**
 * The distances from the centre at which verge trees follow the town's curves:
 * outside the street around the square, both sides of each lane that follows an arc,
 * the outer edge of the ring boulevard, and inside the path around the town's edge.
 */
const VERGE_RADII = [
  CENTRAL_SQUARE_RADIUS_M + SQUARE_RING_WIDTH_M + VERGE_OFFSET_M,
  ...RING_LANE_INNER_RADII.flatMap((innerRadius) => [
    innerRadius - VERGE_OFFSET_M,
    innerRadius + LANE_WIDTH_M + VERGE_OFFSET_M,
  ]),
  RING_BOULEVARD.outerRadius - VERGE_OFFSET_M,
  TOWN_RADIUS_M - EDGE_PATH_WIDTH_M - VERGE_OFFSET_M,
];

type Point = { x: number; z: number };

const HOUSE_GROUP_BUILDINGS = HOUSE_GROUP_PLAN.flatMap((shape, index) =>
  (HOUSE_GROUP_BUILDING_SITES[index] ?? []).map((site) => ({ shape, site })),
);

const CIVIC_BUILDINGS = CIVIC_FOOTPRINTS.map(({ width, depth, ...site }) => ({
  shape: { width, depth },
  site,
}));

function isClearOfBuildings(point: Point) {
  return (
    [...HOUSE_GROUP_BUILDINGS, ...CIVIC_BUILDINGS].every(
      ({ shape, site }) =>
        !isInsideFootprint(point, shape, site, BUILDING_CLEARANCE_M),
    ) &&
    CIVIC_DISCS.every(
      (disc) =>
        Math.hypot(point.x - disc.x, point.z - disc.z) >
        disc.radius + BUILDING_CLEARANCE_M,
    )
  );
}

function isClearOfCrossings(point: Point) {
  const isClearOf = (angles: number[], width: number) =>
    angles.every(
      (angle) =>
        distanceFromRadialLine(point, angle) > width / 2 + CROSSING_CLEARANCE_M,
    );
  return (
    isClearOf(MAIN_PATH_ANGLES, MAIN_PATH_WIDTH_M) &&
    isClearOf(GREENWAY_ANGLES, LANE_WIDTH_M) &&
    ROW_LANES.every(({ radial, sites }) =>
      sites.every(
        (site) =>
          !isInsideFootprint(
            point,
            { width: LANE_WIDTH_M, depth: radial },
            site,
            CROSSING_CLEARANCE_M,
          ),
      ),
    )
  );
}

/** Returns whether a verge tree can stand at a point, clear of buildings and of the routes crossing its arc. */
export function isVergeTreeSpot(point: Point) {
  return isClearOfBuildings(point) && isClearOfCrossings(point);
}

/**
 * Rows of trees that follow each of the town's curves, so that the arcs of its streets read as planted lines,
 * and the straight-sided plots and buildings sit behind them.
 */
export const RING_VERGE_TREE_SITES = VERGE_RADII.flatMap((radius) =>
  steps(0, Math.PI * 2 - TREE_SPACING_M / radius, TREE_SPACING_M / radius)
    .map((angle) => pointAtAngle(angle, radius))
    .filter(isVergeTreeSpot)
    .map((point) => treeAt(point, random, [1.7, 2.4])),
);

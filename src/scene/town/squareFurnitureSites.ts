import { createSeededRandom } from "../../createSeededRandom";
import {
  PARLIAMENT_FORECOURT,
  PARLIAMENT_HALF_SPAN_M,
  SPIRITS_APRON,
  SQUARE_PAVING_Y,
} from "../../layout/centralSquarePlan";
import { distanceFromRadialLine } from "../../layout/footprintCorners";
import { siteAt } from "../../layout/polarPlacement";
import { MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import {
  CENTRAL_SQUARE_RADIUS_M,
  MAIN_PATH_WIDTH_M,
} from "../../layout/townDimensions";
import { GATHERING_GROUND } from "../../layout/townPlacements";
import type { InstanceSite } from "./InstancedBuildings";
import { treeAt } from "./treeAt";

/** Room kept between furniture and the routes and buildings it stands beside. */
const MARGIN_M = 3;

const FORECOURT_SOUTH_Z =
  PARLIAMENT_FORECOURT.z + PARLIAMENT_FORECOURT.depth / 2;

type Point = { x: number; z: number };

/** Returns the smaller angle between two directions. */
const turnBetween = (a: number, b: number) =>
  Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

/**
 * Returns whether furniture or a tree can stand at a point on the square:
 * between the stone ring around the House of Spirits and the square's edge,
 * clear of the avenues, the parliament and its forecourt,
 * and out of the opening toward the gathering ground, which also holds the walk to the lake.
 */
export function isOpenSquareSpot(point: Point) {
  const radius = Math.hypot(point.x, point.z);
  return (
    radius > SPIRITS_APRON.outerRadius + 1 &&
    radius < CENTRAL_SQUARE_RADIUS_M - 2 &&
    MAIN_PATH_ANGLES.every(
      (angle) =>
        distanceFromRadialLine(point, angle) > MAIN_PATH_WIDTH_M / 2 + MARGIN_M,
    ) &&
    turnBetween(Math.atan2(point.z, point.x), GATHERING_GROUND.centreAngle) >
      GATHERING_GROUND.angle / 2 &&
    !isBesideParliament(point)
  );
}

function isBesideParliament(point: Point) {
  return (
    Math.abs(point.x) < PARLIAMENT_HALF_SPAN_M + MARGIN_M &&
    point.z < FORECOURT_SOUTH_Z + MARGIN_M
  );
}

/**
 * Returns sites around a circle of `radius` on the square, about `spacing` metres apart and turned to face the centre.
 * `phase` moves every site along the circle by that share of the gap between neighbours.
 */
export function ringSites(radius: number, spacing: number, phase = 0) {
  const count = Math.round((2 * Math.PI * radius) / spacing);
  const step = (2 * Math.PI) / count;
  return Array.from({ length: count }, (_, index) => ({
    ...siteAt((index + phase) * step, radius),
    y: SQUARE_PAVING_Y,
  })) satisfies InstanceSite[];
}

/** An inner ring of lamps just outside the stone ring around the House of Spirits, and an outer one inside the edge trees. */
const INNER_RING = { radius: 40, spacing: 13 };
const OUTER_RING = { radius: 71, spacing: 15 };

export const SQUARE_LAMP_SITES = [INNER_RING, OUTER_RING].flatMap(
  ({ radius, spacing }) => ringSites(radius, spacing).filter(isOpenSquareSpot),
);

/** Benches stand between the lamps: on the inner ring with their backs to the House of Spirits, on the outer ring facing it. */
export const SQUARE_BENCH_SITES = [
  ...ringSites(INNER_RING.radius, INNER_RING.spacing, 0.5).map((site) => ({
    ...site,
    rotation: site.rotation + Math.PI,
  })),
  ...ringSites(OUTER_RING.radius, OUTER_RING.spacing, 0.5),
].filter(isOpenSquareSpot);

const random = createSeededRandom(5150);

/** A sparse ring of shade trees halfway across the square. */
export const SQUARE_SHADE_TREE_SITES = ringSites(54, 13, 0.25)
  .filter(isOpenSquareSpot)
  .map((site) => treeAt(site, random, [2.4, 3]));

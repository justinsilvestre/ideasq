import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { CIVIC_BUILDINGS } from "../../layout/civicBuildings";
import {
  distanceFromRadialLine,
  isInsideFootprint,
} from "../../layout/footprintCorners";
import { pointAtAngle } from "../../layout/polarPlacement";
import { MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import {
  CIVIC_PLACEMENTS,
  GATHERING_GROUND,
} from "../../layout/townPlacements";
import { PARLIAMENT_SITE } from "../../layout/parliamentPlan";
import {
  CENTRAL_SQUARE_RADIUS_M,
  CIVIC_RING,
} from "../../layout/townDimensions";
import { steps, treeAt } from "./treeAt";

const random = createSeededRandom(1848);

const ATTEMPTS = 520;
const BUILDING_MARGIN_M = 5;
const AVENUE_MARGIN_M = 10;
const LAKE_WALK_MARGIN_M = 9;
const SOUTH = Math.PI / 2;

const { centreAngle, angle: fanAngle, outerRadius } = GATHERING_GROUND;

type Point = { x: number; z: number };

function isOnGatheringGround(point: Point) {
  const turn = Math.atan2(point.z, point.x) - centreAngle;
  return (
    Math.abs(turn) < fanAngle / 2 + 0.06 &&
    Math.hypot(point.x, point.z) < outerRadius + 4
  );
}

function isNearBuildingOrYard(point: Point) {
  return CIVIC_PLACEMENTS.some(({ use, site }) =>
    isInsideFootprint(point, CIVIC_BUILDINGS[use], site, BUILDING_MARGIN_M),
  );
}

function isNearRoute(point: Point) {
  return (
    distanceFromRadialLine(point, SOUTH) < LAKE_WALK_MARGIN_M ||
    MAIN_PATH_ANGLES.some(
      (angle) => distanceFromRadialLine(point, angle) < AVENUE_MARGIN_M,
    )
  );
}

function randomPointInCivicRing() {
  return pointAtAngle(
    randomBetween(random, 0, Math.PI * 2),
    randomBetween(
      random,
      CIVIC_RING.innerRadius + 6,
      CIVIC_RING.outerRadius - 4,
    ),
  );
}

/** Trees scattered through the park around the town-wide buildings, clear of buildings, yards, routes and the gathering ground. */
const PARK_SITES = Array.from({ length: ATTEMPTS }, randomPointInCivicRing)
  .filter(
    (point) =>
      !isOnGatheringGround(point) &&
      !isNearBuildingOrYard(point) &&
      !isNearRoute(point),
  )
  .map((point) => treeAt(point, random, [2.4, 3.8]));

const RIM_STEP = (4.5 / 180) * Math.PI;

/** A row of trees closes the back of the gathering ground, with a gap for the path to the lake. */
const RIM_SITES = steps(-fanAngle / 2, fanAngle / 2, RIM_STEP)
  .filter((turn) => Math.abs(turn) > 0.07)
  .map((turn) =>
    treeAt(pointAtAngle(centreAngle + turn, outerRadius + 5), random, [3, 3.6]),
  );

const SQUARE_TREE_STEP = (8 / 180) * Math.PI;
const NORTH = Math.atan2(PARLIAMENT_SITE.z, PARLIAMENT_SITE.x);

/** Returns the smaller angle between two directions. */
const turnBetween = (a: number, b: number) =>
  Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

/** Returns whether a tree on the square's edge would block an avenue, the parliament or the opening to the gathering ground. */
function isOpenSideOfSquare(angle: number) {
  return (
    turnBetween(angle, centreAngle) < fanAngle / 2 + 0.05 ||
    turnBetween(angle, NORTH) < 0.6 ||
    MAIN_PATH_ANGLES.some((avenue) => turnBetween(angle, avenue) < 0.11)
  );
}

/** A ring of trees lines the edge of the square, between it and the street around it. */
const SQUARE_SITES = steps(0, Math.PI * 2 - 0.01, SQUARE_TREE_STEP)
  .filter((angle) => !isOpenSideOfSquare(angle))
  .map((angle) =>
    treeAt(pointAtAngle(angle, CENTRAL_SQUARE_RADIUS_M - 5), random, [2.6, 3]),
  );

export const CIVIC_TREE_SITES = [...PARK_SITES, ...RIM_SITES, ...SQUARE_SITES];

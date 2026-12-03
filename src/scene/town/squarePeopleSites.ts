import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import {
  PARLIAMENT_FORECOURT,
  PARLIAMENT_HALF_SPAN_M,
  SQUARE_BASINS,
  SQUARE_PAVING_Y,
} from "../../layout/centralSquarePlan";
import { isInsideFootprint } from "../../layout/footprintCorners";
import { pointAtAngle } from "../../layout/polarPlacement";
import {
  CENTRAL_SQUARE_RADIUS_M,
  HOUSE_OF_SPIRITS_RADIUS_M,
} from "../../layout/townDimensions";
import type { InstanceSite } from "./InstancedBuildings";

export const SQUARE_PEOPLE_COUNT = 60;

const CANDIDATE_COUNT = 400;
const CLOTHING_COLOURS = [
  "#d98b7a",
  "#7fa7c9",
  "#e3c06a",
  "#9cbf8a",
  "#b79ac8",
];

const PORCH_FRONT_Z = PARLIAMENT_FORECOURT.z - PARLIAMENT_FORECOURT.depth / 2;

type Point = { x: number; z: number };

/** Returns whether a person can stand at a point on the square: anywhere on its paving but inside a building or a basin. */
export function isOnOpenPaving(point: Point) {
  const radius = Math.hypot(point.x, point.z);
  const isInParliament =
    Math.abs(point.x) < PARLIAMENT_HALF_SPAN_M && point.z < PORCH_FRONT_Z;
  return (
    radius > HOUSE_OF_SPIRITS_RADIUS_M + 1.5 &&
    radius < CENTRAL_SQUARE_RADIUS_M - 1 &&
    !isInParliament &&
    SQUARE_BASINS.every(
      (basin) => !isInsideFootprint(point, basin, { ...basin, rotation: 0 }, 1),
    )
  );
}

const random = createSeededRandom(4242);

function randomPointOnSquare() {
  return pointAtAngle(
    randomBetween(random, 0, Math.PI * 2),
    randomBetween(random, HOUSE_OF_SPIRITS_RADIUS_M, CENTRAL_SQUARE_RADIUS_M),
  );
}

/** People scattered across the square, to show its scale. A site's scale makes some people shorter than others. */
export const SQUARE_PEOPLE_SITES = Array.from(
  { length: CANDIDATE_COUNT },
  randomPointOnSquare,
)
  .filter(isOnOpenPaving)
  .slice(0, SQUARE_PEOPLE_COUNT)
  .map((point, index) => ({
    ...point,
    y: SQUARE_PAVING_Y,
    rotation: randomBetween(random, 0, Math.PI * 2),
    scale: randomBetween(random, 0.85, 1.05),
    color: CLOTHING_COLOURS[index % CLOTHING_COLOURS.length],
  })) satisfies InstanceSite[];

import type { Building } from "../../layout/Building";
import {
  CLINIC_PLAN,
  DISTRIBUTION_CENTRE_PLAN,
  MEETING_HALL_PLAN,
  WORKSHOPS_PLAN,
} from "../../layout/neighbourhoodCentrePlans";
import { COURTYARD_PLAN, HOUSE_GROUP_PLAN } from "../../layout/houseGroupPlan";
import type { Rect } from "../../layout/Rect";

/**
 * A small slice of one neighbourhood, sized from the figures in the layout plan:
 * two house groups built around courtyards, a lane between them,
 * and part of the neighbourhood centre beside a small square.
 * Coordinates are in metres, with x running east and z running south.
 */

export type Tree = { x: number; z: number; size: number };

const GARDEN_BED_PLAN = [-13, -8.5].map((x) => ({
  x,
  z: -3,
  width: 3.5,
  depth: 12,
})) satisfies Rect[];

const TREE_PLAN = [
  { x: 11, z: -8, size: 5 },
  { x: 12, z: 7, size: 4 },
  { x: 27, z: -22, size: 3.5 },
] satisfies Tree[];

/** Runs from the street, through the entrance gap, and winds into the courtyard. */
const PATH_PLAN: [number, number][] = [
  [4.5, 28],
  [4.5, 15],
  [2, 8],
  [-2, 0],
  [1, -12],
];

type HouseGroupPlacement = { x: number; z: number; facing: 1 | -1 };

export const HOUSE_GROUP_PLACEMENTS = [
  { x: -40, z: -29, facing: 1 },
  { x: -40, z: 29, facing: -1 },
] satisfies HouseGroupPlacement[];

export function place<T extends { x: number; z: number }>(
  item: T,
  placement: HouseGroupPlacement,
): T {
  return {
    ...item,
    x: placement.x + item.x,
    z: placement.z + placement.facing * item.z,
  };
}

function placeInEveryHouseGroup<T extends { x: number; z: number }>(
  items: T[],
) {
  return HOUSE_GROUP_PLACEMENTS.flatMap((placement) =>
    items.map((item) => place(item, placement)),
  );
}

export const GROUND = { x: 1, z: 0, width: 150, depth: 124 } satisfies Rect;

export const MEETING_HALL = {
  ...MEETING_HALL_PLAN,
  x: 40,
  z: -44,
} satisfies Building;

export const WORKSHOPS = { ...WORKSHOPS_PLAN, x: 36, z: 46 } satisfies Building;

export const CLINIC = { ...CLINIC_PLAN, x: 64, z: -12 } satisfies Building;

export const DISTRIBUTION_CENTRE = {
  ...DISTRIBUTION_CENTRE_PLAN,
  x: 64,
  z: 13,
} satisfies Building;

export const BUILDINGS = [
  ...placeInEveryHouseGroup(HOUSE_GROUP_PLAN),
  MEETING_HALL,
  WORKSHOPS,
  CLINIC,
  DISTRIBUTION_CENTRE,
] satisfies Building[];

export const STREETS = [
  { x: -33, z: 0, width: 82, depth: 6 },
  { x: -5, z: 0, width: 6, depth: 124 },
] satisfies Rect[];

export const SQUARE = { x: 30, z: 0, width: 44, depth: 50 } satisfies Rect;

export const COURTYARDS = placeInEveryHouseGroup([COURTYARD_PLAN]);

export const GARDEN_BEDS = placeInEveryHouseGroup(GARDEN_BED_PLAN);

export const COURTYARD_PATHS = HOUSE_GROUP_PLACEMENTS.map((placement) =>
  PATH_PLAN.map(([x, z]): [number, number] => [
    placement.x + x,
    placement.z + placement.facing * z,
  ]),
);

const SQUARE_TREES = [12, 21, 30, 39, 48].flatMap((x) => [
  { x, z: -21, size: 4 },
  { x, z: 21, size: 4 },
]);

export const TREES = [
  ...placeInEveryHouseGroup(TREE_PLAN),
  ...SQUARE_TREES,
] satisfies Tree[];

/**
 * A small slice of one neighbourhood, sized from the figures in the layout plan:
 * two house groups built around courtyards, a lane between them,
 * and part of the neighbourhood centre beside a small square.
 * Coordinates are in metres, with x running east and z running south.
 */

export type BuildingUse =
  "home" | "commonHouse" | "hall" | "workshop" | "clinic" | "distribution";

export type Building = {
  x: number;
  z: number;
  width: number;
  depth: number;
  storeys: number;
  use: BuildingUse;
};

export type Rect = { x: number; z: number; width: number; depth: number };

export type Tree = { x: number; z: number; size: number };

export const HOUSE_GROUP_PLOT = { width: 60, depth: 50 };

/**
 * One house group's buildings on a 60 × 50 m plot, about 32 m² per resident.
 * Each home is one cluster flat of about 400 m² of floor space for about 12 people.
 * Positions are relative to the plot's centre, with the street side toward +z.
 */
export const HOUSE_GROUP_PLAN = [
  { x: -20.5, z: -19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: -3, z: -19.5, width: 12, depth: 11, storeys: 3, use: "home" },
  { x: 14.5, z: -19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: -24, z: -3, width: 11, depth: 18, storeys: 2, use: "home" },
  { x: 24, z: -5, width: 11, depth: 12, storeys: 3, use: "home" },
  { x: -23.5, z: 19.5, width: 12, depth: 11, storeys: 3, use: "home" },
  { x: -6.5, z: 19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: 18, z: 18, width: 24, depth: 14, storeys: 1, use: "commonHouse" },
] satisfies Building[];

export const COURTYARD_PLAN = {
  x: 0,
  z: 0,
  width: 37,
  depth: 28,
} satisfies Rect;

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

/** A double-height hall seating about 330 at 1 m² each. */
export const MEETING_HALL = {
  x: 40,
  z: -44,
  width: 22,
  depth: 15,
  storeys: 2,
  use: "hall",
} satisfies Building;

export const WORKSHOPS = {
  x: 36,
  z: 46,
  width: 36,
  depth: 10,
  storeys: 1,
  use: "workshop",
} satisfies Building;

export const CLINIC = {
  x: 64,
  z: -12,
  width: 16,
  depth: 12,
  storeys: 1,
  use: "clinic",
} satisfies Building;

/** Counters for groceries and everyday necessities, and a pharmacy. */
export const DISTRIBUTION_CENTRE = {
  x: 64,
  z: 13,
  width: 18,
  depth: 18,
  storeys: 1,
  use: "distribution",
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

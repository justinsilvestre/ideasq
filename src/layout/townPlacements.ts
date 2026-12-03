import { annularSectorOuterRadius } from "./annularSectorOuterRadius";
import { CIVIC_BUILDINGS } from "./civicBuildings";
import type { Site } from "./polarPlacement";
import { placeInSite, siteAt } from "./polarPlacement";
import { sectorBoundaryAngles } from "./sectorBoundaryAngles";
import {
  CENTRAL_SQUARE_RADIUS_M,
  GATHERING_GROUND_M2,
  NEIGHBOURHOOD_COUNT,
  PARLIAMENT_RADIUS_M,
  RING_ROAD_WIDTH_M,
  SECTOR_START_ANGLE,
  TOWN_RADIUS_M,
} from "./townDimensions";

export type CivicUse = keyof typeof CIVIC_BUILDINGS;

export type Placement = { use: CivicUse; site: Site };

const degrees = (value: number) => (value / 180) * Math.PI;

/** Main paths run from the square along every other neighbourhood boundary, each to a spaceship. */
export const MAIN_PATH_ANGLES = sectorBoundaryAngles(
  NEIGHBOURHOOD_COUNT,
  SECTOR_START_ANGLE,
).filter((_, index) => index % 2 === 1);

/** The parliament stands on the square's north-west side, between the House of Spirits' two open rooms. */
export const PARLIAMENT_SITE = siteAt(
  degrees(225),
  CENTRAL_SQUARE_RADIUS_M - PARLIAMENT_RADIUS_M - 3,
);

/**
 * The open gathering ground: a ring segment opening off the square toward the lake,
 * across the ring road, between the two main paths either side of it.
 */
export const GATHERING_GROUND = (() => {
  const centreAngle = degrees(90);
  const angle = degrees(60);
  const innerRadius = CENTRAL_SQUARE_RADIUS_M + RING_ROAD_WIDTH_M;
  return {
    centreAngle,
    angle,
    innerRadius,
    outerRadius: annularSectorOuterRadius(
      GATHERING_GROUND_M2,
      innerRadius,
      angle,
    ),
  };
})();

/**
 * The town-wide buildings in the ring between the square and the house groups.
 * Each group of buildings fills one of the five stretches between main paths:
 * health and distribution offices to the east, the gathering ground toward the lake, the school to the west,
 * government buildings to the north-west, and the kindergarten to the north.
 */
export const CIVIC_PLACEMENTS = [
  { use: "hospital", site: siteAt(degrees(6), 108) },
  { use: "distributionOffices", site: siteAt(degrees(36), 120) },
  { use: "schoolWing", site: siteAt(degrees(146), 100) },
  { use: "schoolWing", site: siteAt(degrees(178), 100) },
  { use: "playingField", site: siteAt(degrees(162), 148) },
  { use: "administration", site: siteAt(degrees(234), 100) },
  { use: "court", site: siteAt(degrees(215), 130) },
  { use: "police", site: siteAt(degrees(253), 135) },
  { use: "kindergarten", site: siteAt(degrees(306), 100) },
  { use: "kindergartenYard", site: siteAt(degrees(306), 150) },
  ...[90, 210, 330].flatMap((angle) => specialistStoreAt(degrees(angle))),
] satisfies Placement[];

/** The five spaceships stand just beyond the town edge, at the end of each main path. */
export const SPACESHIP_SITES = MAIN_PATH_ANGLES.map((angle) =>
  siteAt(angle, TOWN_RADIUS_M + 40),
);

/** The hospice stands in a quiet garden by the lakeshore, south-west of the town, facing the water. */
export const HOSPICE_PLACEMENTS = [
  { use: "hospiceGarden", site: { x: -520, z: 480, rotation: 0 } },
  { use: "hospice", site: { x: -520, z: 470, rotation: 0 } },
] satisfies Placement[];

/** The warehouse, depot and repair workshop stand together between the town's south-east edge and the river. */
export const DISTRIBUTION_YARD_SITE = siteAt(degrees(22), 545);

export const DISTRIBUTION_YARD_PLACEMENTS = (
  [
    { use: "warehouse", at: { x: 0, z: 0 } },
    { use: "warehouseOffice", at: { x: 52.5, z: 17.5 } },
    { use: "depot", at: { x: -10, z: 50 } },
    { use: "repairWorkshop", at: { x: 0, z: -45 } },
  ] satisfies { use: CivicUse; at: { x: number; z: number } }[]
).map(({ use, at }) => ({
  use,
  site: placeInSite(at, DISTRIBUTION_YARD_SITE),
}));

/** The paved yard around the distribution buildings, in the yard's own coordinates, kept back from the river bank. */
export const DISTRIBUTION_YARD_PAVING = { x: 0, z: 5, width: 160, depth: 130 };

/** Places a specialist store on the ring road, with its repair workshop behind it. */
function specialistStoreAt(angle: number) {
  const site = siteAt(angle, 162);
  return [
    { use: "specialistStore", site },
    { use: "storeRepairShop", site: placeInSite({ x: 0, z: -15 }, site) },
  ] satisfies Placement[];
}

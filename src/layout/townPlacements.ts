import { SPACESHIP_PLAZA_RADIUS_M } from "./spaceshipSize";
import { annularSectorOuterRadius } from "./annularSectorOuterRadius";
import { CIVIC_BUILDINGS } from "./civicBuildings";
import type { Site } from "./polarPlacement";
import { placeInSite, siteAt } from "./polarPlacement";
import { MAIN_PATH_ANGLES } from "./radialRoutes";
import { SPECIALIST_STORE_PLOTS } from "./specialistStorePlots";
import {
  CIVIC_RING,
  GATHERING_GROUND_M2,
  TOWN_RADIUS_M,
} from "./townDimensions";

export type CivicUse = keyof typeof CIVIC_BUILDINGS;

export type Placement = { use: CivicUse; site: Site };

const degrees = (value: number) => (value / 180) * Math.PI;

/** Buildings around the square stand with their fronts this far from the centre, so that together they enclose it. */
const SQUARE_FRONTAGE_RADIUS_M = CIVIC_RING.innerRadius + 2;

/**
 * The open gathering ground: a fan opening off the square toward the lake.
 * It lies between the two southern avenues, and the greenway to the lake begins behind it.
 */
export const GATHERING_GROUND = (() => {
  const centreAngle = degrees(90);
  const angle = degrees(60);
  const innerRadius = CIVIC_RING.innerRadius;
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
 * The town-wide buildings, in a horseshoe around the square that opens toward the lake.
 * Buildings line the avenues, and their yards and gardens lie on the greenways between:
 * health and distribution to the east, beside the tram to the depot, with the hospice and its garden beside the hospital;
 * the school and kindergarten to the west;
 * and the administration, court and police to the north, behind the parliament.
 */
export const CIVIC_PLACEMENTS = [
  { use: "hospital", site: siteAt(degrees(0), 147) },
  { use: "hospitalForecourt", site: siteAt(degrees(0), 112) },
  { use: "hospice", site: siteAt(degrees(23), 168) },
  { use: "hospiceGarden", site: siteAt(degrees(21), 142) },
  frontingSquare("distributionOffices", 36),
  frontingSquare("schoolWing", 146),
  frontingSquare("schoolWing", 178),
  { use: "playingField", site: siteAt(degrees(162), 148.5) },
  frontingSquare("kindergarten", 218),
  { use: "kindergartenYard", site: siteAt(degrees(221), 146) },
  frontingSquare("administration", 250),
  frontingSquare("court", 290),
  frontingSquare("police", 324),
] satisfies Placement[];

/**
 * A specialist store's plot, in the plot's own coordinates:
 * the store backs onto the ring boulevard and its tram, and the repair workshop stands by the lane.
 */
const SPECIALIST_STORE_PLAN = [
  { use: "specialistStore", x: -10, z: -10 },
  { use: "storeRepairShop", x: 17, z: 12 },
] satisfies { use: CivicUse; x: number; z: number }[];

export const SPECIALIST_STORE_PLACEMENTS = SPECIALIST_STORE_PLOTS.flatMap(
  (plot) =>
    SPECIALIST_STORE_PLAN.map((item) => ({
      use: item.use,
      site: placeInSite(item, plot.site),
    })),
) satisfies Placement[];

/** Space left between the town edge and a ship's plaza. */
const SPACESHIP_SETBACK_M = 3;

/** The five spaceships stand just beyond the town edge, at the end of each avenue, facing the town. */
export const SPACESHIP_SITES = MAIN_PATH_ANGLES.map((angle) =>
  siteAt(angle, TOWN_RADIUS_M + SPACESHIP_SETBACK_M + SPACESHIP_PLAZA_RADIUS_M),
);

/** The warehouse, depot and repair workshop stand together between the town's south-east edge and the river. */
export const DISTRIBUTION_YARD_SITE = { x: 470, z: 340, rotation: 0 };

/** The tram crosses the yard from west to east, this far south of the yard's centre. */
export const DISTRIBUTION_YARD_TRACK_Z = 30;

/**
 * The yard's buildings, in the yard's own coordinates.
 * The warehouse loads onto the track from the north, and carriages enter the repair workshop from the south.
 */
export const DISTRIBUTION_YARD_PLACEMENTS = (
  [
    { use: "warehouse", at: { x: 0, z: -5 } },
    { use: "warehouseOffice", at: { x: 55, z: -17 } },
    { use: "depot", at: { x: -15, z: -48 } },
    { use: "repairWorkshop", at: { x: 0, z: 50 } },
  ] satisfies { use: CivicUse; at: { x: number; z: number } }[]
).map(({ use, at }) => ({
  use,
  site: placeInSite(at, DISTRIBUTION_YARD_SITE),
}));

/** The paved yard around the distribution buildings, in the yard's own coordinates, kept back from the river bank. */
export const DISTRIBUTION_YARD_PAVING = { x: 0, z: 0, width: 160, depth: 130 };

/** Places a building in the direction `angleDegrees` with its front on the line of fronts around the square. */
function frontingSquare(use: CivicUse, angleDegrees: number) {
  const radius = SQUARE_FRONTAGE_RADIUS_M + CIVIC_BUILDINGS[use].depth / 2;
  return {
    use,
    site: siteAt(degrees(angleDegrees), radius),
  } satisfies Placement;
}

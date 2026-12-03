import { CIVIC_BUILDINGS } from "../layout/civicBuildings";
import { HOUSE_GROUP_PLOT } from "../layout/houseGroupPlan";
import { plotsOfUse } from "../layout/neighbourhoodSites";
import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "../layout/parliamentPlan";
import { placeInSite } from "../layout/polarPlacement";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  siteOnBoulevard,
} from "../layout/ringBoulevard";
import { NEIGHBOURHOODS } from "../layout/neighbourhoodSites";
import type { CivicUse, Placement } from "../layout/townPlacements";
import { CIVIC_PLACEMENTS } from "../layout/townPlacements";
import { HOUSE_OF_SPIRITS_RADIUS_M } from "../layout/townDimensions";
import type { Footprint } from "./Footprint";

/** Town-wide uses that are open to everyone, and so count as public open space rather than as a civic site. */
const PUBLIC_CIVIC_USES = new Set<CivicUse>(["playingField"]);

function placementFootprint({ use, site }: Placement): Footprint {
  const { width, depth } = CIVIC_BUILDINGS[use];
  return { ...site, width, depth };
}

function plotFootprints(use: Parameters<typeof plotsOfUse>[0]) {
  return plotsOfUse(use).map(
    ({ site }) => ({ ...site, ...HOUSE_GROUP_PLOT }) satisfies Footprint,
  );
}

const PARLIAMENT_PARTS = [
  ...PARLIAMENT_WINGS,
  { x: 0, ...PARLIAMENT_PORCH },
].map((part) => ({
  ...placeInSite(part, PARLIAMENT_SITE),
  width: part.width,
  depth: part.depth,
}));

const NEIGHBOURHOOD_CENTRE_BUILDINGS = NEIGHBOURHOODS.flatMap(
  ({ bisector, greenwayDirection }) =>
    NEIGHBOURHOOD_CENTRE_PLAN.map((building) => ({
      ...siteOnBoulevard(bisector, building, greenwayDirection),
      width: building.width,
      depth: building.depth,
    })),
);

/** The plots of the house groups. */
export const HOME_FOOTPRINTS = plotFootprints("houseGroup");

/** The plots kept as pocket greens. */
export const POCKET_GREEN_FOOTPRINTS = plotFootprints("pocketGreen");

/** Town-wide grounds open to the public, such as the school's playing field. */
export const PUBLIC_CIVIC_FOOTPRINTS = CIVIC_PLACEMENTS.filter(({ use }) =>
  PUBLIC_CIVIC_USES.has(use),
).map(placementFootprint);

/**
 * The buildings and private yards of the town-wide services, the specialist stores' plots, the parliament,
 * and each neighbourhood centre's buildings.
 */
export const CIVIC_FOOTPRINTS = [
  ...CIVIC_PLACEMENTS.filter(({ use }) => !PUBLIC_CIVIC_USES.has(use)).map(
    placementFootprint,
  ),
  ...plotFootprints("specialistStore"),
  ...PARLIAMENT_PARTS,
  ...NEIGHBOURHOOD_CENTRE_BUILDINGS,
] satisfies Footprint[];

/** Round civic buildings: the House of Spirits and the parliament's chamber. */
export const CIVIC_DISCS = [
  { x: 0, z: 0, radius: HOUSE_OF_SPIRITS_RADIUS_M },
  { ...PARLIAMENT_SITE, radius: PARLIAMENT_CHAMBER.radius },
];

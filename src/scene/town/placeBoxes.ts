import { CIVIC_BUILDINGS } from "../../layout/civicBuildings";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import { NEIGHBOURHOODS } from "../../layout/neighbourhoodSites";
import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "../../layout/parliamentPlan";
import type { Site } from "../../layout/polarPlacement";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  siteOnBoulevard,
} from "../../layout/ringBoulevard";
import { SPACESHIP_HULL } from "../../layout/spaceshipSize";
import { HOUSE_OF_SPIRITS_RADIUS_M } from "../../layout/townDimensions";
import type { CivicUse } from "../../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  SPACESHIP_SITES,
  SPECIALIST_STORE_PLACEMENTS,
} from "../../layout/townPlacements";
import { CROSS_LINE_STOPS } from "../../layout/tramLines";
import type { PlaceBox } from "./placeHitByRay";
import type { Label } from "./placeLabels";
import { CIVIC_NAMES } from "./placeLabels";

/** A named place's box, with the label that names it when it is tapped. */
export type NamedPlaceBox = PlaceBox & { label: Label };

/** Names for the town-wide buildings and grounds that have no label of their own. */
const UNLABELLED_CIVIC_NAMES: Partial<Record<CivicUse, string>> = {
  kindergartenYard: "Kindergarten yard",
  hospitalForecourt: "Hospital forecourt",
  specialistStore: "Specialist store",
  storeRepairShop: "Store repair workshop",
  warehouseOffice: "Warehouse office",
  hospiceGarden: "Hospice garden",
};

const NEIGHBOURHOOD_CENTRE_NAMES = {
  hall: "Meeting hall",
  workshop: "Neighbourhood workshops",
  clinic: "Clinic",
  distribution: "Distribution centre",
} satisfies Record<(typeof NEIGHBOURHOOD_CENTRE_PLAN)[number]["use"], string>;

/** Grounds such as playing fields are given this height, so that a tap on them still lands inside their box. */
const LEAST_HEIGHT_M = 2;

const TRAM_STOP_SIZE_M = 24;
const TRAM_STOP_HEIGHT_M = 6;

/** The boxes of the town's named buildings, grounds, spaceships and tram stops, for finding the place a viewer taps. */
export const PLACE_BOXES: NamedPlaceBox[] = [
  ...civicBoxes(),
  ...neighbourhoodCentreBoxes(),
  parliamentBox(),
  namedBox(
    "House of Spirits",
    { x: 0, z: 0, rotation: 0 },
    {
      width: HOUSE_OF_SPIRITS_RADIUS_M * 2,
      depth: HOUSE_OF_SPIRITS_RADIUS_M * 2,
      height: 22,
    },
  ),
  ...SPACESHIP_SITES.map((site) =>
    namedBox("Spaceship", site, {
      width: SPACESHIP_HULL.diameter,
      depth: SPACESHIP_HULL.diameter,
      height: SPACESHIP_HULL.height,
    }),
  ),
  ...CROSS_LINE_STOPS.map(({ name, x, z }) => ({
    ...namedBox(
      name,
      { x, z, rotation: 0 },
      {
        width: TRAM_STOP_SIZE_M,
        depth: TRAM_STOP_SIZE_M,
        height: TRAM_STOP_HEIGHT_M,
      },
    ),
    label: { name, x, z, y: 7, isTramStop: true },
  })),
];

function civicBoxes() {
  const names = { ...UNLABELLED_CIVIC_NAMES, ...CIVIC_NAMES };
  return [
    ...CIVIC_PLACEMENTS,
    ...DISTRIBUTION_YARD_PLACEMENTS,
    ...SPECIALIST_STORE_PLACEMENTS,
  ].flatMap(({ use, site }) => {
    const name = names[use];
    return name ? [buildingBox(name, site, CIVIC_BUILDINGS[use])] : [];
  });
}

function neighbourhoodCentreBoxes() {
  return NEIGHBOURHOODS.flatMap(({ bisector, greenwayDirection }) =>
    NEIGHBOURHOOD_CENTRE_PLAN.map((building) =>
      buildingBox(
        NEIGHBOURHOOD_CENTRE_NAMES[building.use],
        siteOnBoulevard(bisector, building, greenwayDirection),
        building,
      ),
    ),
  );
}

function parliamentBox() {
  const wingReach = Math.max(
    ...PARLIAMENT_WINGS.map(({ x, width }) => Math.abs(x) + width / 2),
  );
  const back = -PARLIAMENT_CHAMBER.radius;
  const front = PARLIAMENT_PORCH.z + PARLIAMENT_PORCH.depth / 2;
  return namedBox(
    "Parliament",
    { ...PARLIAMENT_SITE, z: PARLIAMENT_SITE.z + (back + front) / 2 },
    {
      width: wingReach * 2,
      depth: front - back,
      height: PARLIAMENT_CHAMBER.wallHeight + PARLIAMENT_CHAMBER.radius,
    },
  );
}

/** Boxes a building with a hipped roof, or a flat ground where it has no storeys. */
function buildingBox(
  name: string,
  site: Site,
  shape: { width: number; depth: number; storeys: number; heightM?: number },
) {
  const roofRise =
    shape.storeys > 0 ? Math.min(shape.width, shape.depth) / 5 : 0;
  return namedBox(name, site, {
    width: shape.width,
    depth: shape.depth,
    height: (shape.heightM ?? eaveHeightOf(shape)) + roofRise,
  });
}

function namedBox(
  name: string,
  { x, z, rotation }: Site,
  size: { width: number; depth: number; height: number },
) {
  const height = Math.max(size.height, LEAST_HEIGHT_M);
  return {
    name,
    x,
    z,
    rotation,
    ...size,
    height,
    label: { name, x, z, y: height + 3 },
  } satisfies NamedPlaceBox;
}

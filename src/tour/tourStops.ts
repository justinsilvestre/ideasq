import { CIVIC_BUILDINGS } from "../layout/civicBuildings";
import { NEIGHBOURHOODS } from "../layout/neighbourhoodSites";
import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "../layout/parliamentPlan";
import type { Site } from "../layout/polarPlacement";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  siteOnBoulevard,
} from "../layout/ringBoulevard";
import { farthestWalkToNearestStore } from "../layout/specialistStoreCount";
import {
  STORE_COUNT,
  STORE_RING_RADIUS_M,
} from "../layout/specialistStorePlots";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import type { CivicUse } from "../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  SPECIALIST_STORE_PLACEMENTS,
} from "../layout/townPlacements";
import type { CameraView } from "./CameraView";
import type { Footprint } from "./Footprint";
import { framedFootprints } from "./framedFootprints";
import { framingView } from "./framingView";
import { buildingHeight, floorArea, formatArea } from "./tourFigures";
import { OVERVIEW_ID } from "./tourHash";

type Figure = { label: string; value: string };

/**
 * One stop on the tour of the governance buildings.
 * `amount` and `comment` come from the governance group's tables, and `figures` are measured from the layout.
 * `models` names the scene's models of the featured buildings, and `footprints` gives where each building stands.
 * The overview has no `view`, and returns the camera to the site's opening view.
 */
export type TourStop = {
  id: string;
  title: string;
  amount?: string;
  comment?: string;
  figures: Figure[];
  models: string[];
  footprints: Footprint[];
  view?: CameraView;
};

const DISTRIBUTION_CENTRE = NEIGHBOURHOOD_CENTRE_PLAN.find(
  (building) => building.use === "distribution",
) ?? { width: 0, depth: 0, storeys: 1, along: 0, radius: 0 };

const DISTRIBUTION_CENTRES_STOP = buildingStop({
  id: "distribution-centres",
  title: "Distribution centres",
  amount: "10",
  comment: "Includes groceries, necessities and pharmacies.",
  models: ["distribution"],
  footprints: NEIGHBOURHOODS.map(({ bisector, greenwayDirection }) =>
    footprintAt(
      siteOnBoulevard(bisector, DISTRIBUTION_CENTRE, greenwayDirection),
      DISTRIBUTION_CENTRE,
    ),
  ),
  figures: [
    {
      label: "Floor area, each",
      value: formatArea(floorArea(DISTRIBUTION_CENTRE)),
    },
    { label: "Residents served by each", value: "about 1,000" },
  ],
});

const SPECIALIST_STORES_STOP = civicStop({
  id: "specialist-stores",
  title: "Specialist stores",
  amount: "2 to 4",
  comment:
    "Stores for hardware, furniture, tool renting and the like, each with an attached workshop for repairs.",
  uses: ["specialistStore", "storeRepairShop"],
  figures: [
    { label: "Stores in the plan", value: String(STORE_COUNT) },
    {
      label: "Longest walk to one",
      value: `${Math.round(farthestWalkToNearestStore(STORE_COUNT, STORE_RING_RADIUS_M, TOWN_RADIUS_M) / 10) * 10} m`,
    },
  ],
});

export const TOUR_STOPS = [
  {
    id: OVERVIEW_ID,
    title: "The settlement",
    comment:
      "Ten neighbourhoods of about 1,000 people around a central square, between the lake and the terraced mountains.",
    figures: [],
    models: [],
    footprints: [],
  },
  DISTRIBUTION_CENTRES_STOP,
  closeUpStop(DISTRIBUTION_CENTRES_STOP, {
    id: "distribution-centre",
    title: "A distribution centre",
    comment:
      "A glazed lantern lights the hall, and a veranda shelters market stalls toward the tram stop.",
    figures: [
      {
        label: "Floor area",
        value: formatArea(floorArea(DISTRIBUTION_CENTRE)),
      },
    ],
  }),
  civicStop({
    id: "administration",
    title: "Administration",
    amount: "1",
    comment:
      "Big office building, with a ground floor for interaction with the people.",
    uses: ["administration"],
  }),
  civicStop({
    id: "central-storage",
    title: "Central storage",
    amount: "1",
    comment: "Hall with a small attached office.",
    uses: ["warehouse", "warehouseOffice"],
    figures: [{ label: "Goods handled a year", value: "about 20,000 t" }],
  }),
  civicStop({
    id: "vehicle-workshop",
    title: "Vehicle workshop",
    amount: "1",
    comment: "Hall for repairing trucks, buses and train carriages.",
    uses: ["repairWorkshop"],
  }),
  SPECIALIST_STORES_STOP,
  closeUpStop(SPECIALIST_STORES_STOP, {
    id: "specialist-store",
    title: "A specialist store",
    comment:
      "Shopfronts under striped awnings, beside a small repair workshop with a roller door.",
    figures: [
      {
        label: "Floor area",
        value: formatArea(
          floorArea(CIVIC_BUILDINGS.specialistStore) +
            floorArea(CIVIC_BUILDINGS.storeRepairShop),
        ),
      },
    ],
  }),
  civicStop({
    id: "court",
    title: "Court",
    amount: "1",
    comment: "A standard court palace.",
    uses: ["court"],
  }),
  buildingStop({
    id: "parliament",
    title: "Parliament",
    amount: "1",
    comment: "A representative house, with room for the public to attend.",
    models: ["parliament"],
    footprints: [parliamentFootprint()],
    figures: [
      { label: "Members", value: "22" },
      { label: "Chamber", value: `${PARLIAMENT_CHAMBER.radius * 2} m across` },
    ],
  }),
  civicStop({
    id: "police",
    title: "Police department",
    amount: "1",
    comment: "For 48 police officers.",
    uses: ["police"],
    figures: [{ label: "Officers", value: "48" }],
  }),
] satisfies TourStop[];

function buildingStop(stop: Omit<TourStop, "view">): TourStop {
  return { ...stop, view: framingView(stop.footprints) };
}

/**
 * Builds a stop that follows one of buildings spread across the town, and shows the nearest of them up close.
 * It features the same buildings, so that the others stay marked when the viewer looks around.
 */
function closeUpStop(
  { models, footprints }: TourStop,
  stop: Pick<TourStop, "id" | "title" | "comment" | "figures">,
): TourStop {
  return {
    ...stop,
    models,
    footprints,
    view: framingView(framedFootprints(footprints)),
  };
}

/** Builds a stop for town-wide buildings, adding the floor area they have as placed to its figures. */
function civicStop({
  uses,
  figures = [],
  ...stop
}: Omit<TourStop, "view" | "models" | "footprints" | "figures"> & {
  uses: CivicUse[];
  figures?: Figure[];
}) {
  const placements = [
    ...CIVIC_PLACEMENTS,
    ...DISTRIBUTION_YARD_PLACEMENTS,
    ...SPECIALIST_STORE_PLACEMENTS,
  ].filter((placement) => uses.includes(placement.use));
  const area = placements.reduce(
    (sum, { use }) => sum + floorArea(CIVIC_BUILDINGS[use]),
    0,
  );
  return buildingStop({
    ...stop,
    models: uses,
    footprints: placements.map(({ use, site }) =>
      footprintAt(site, CIVIC_BUILDINGS[use]),
    ),
    figures: [...figures, { label: "Floor area", value: formatArea(area) }],
  });
}

function footprintAt(
  site: Site,
  shape: { width: number; depth: number; storeys: number; heightM?: number },
) {
  return {
    ...site,
    width: shape.width,
    depth: shape.depth,
    height: buildingHeight(shape),
  } satisfies Footprint;
}

/** Returns one footprint around the parliament's chamber, wings and porch. */
function parliamentFootprint() {
  const wingReach = Math.max(
    ...PARLIAMENT_WINGS.map(({ x, width }) => Math.abs(x) + width / 2),
  );
  const back = -PARLIAMENT_CHAMBER.radius;
  const front = PARLIAMENT_PORCH.z + PARLIAMENT_PORCH.depth / 2 + 1.5;
  return {
    x: PARLIAMENT_SITE.x,
    z: PARLIAMENT_SITE.z + (back + front) / 2,
    rotation: PARLIAMENT_SITE.rotation,
    width: wingReach * 2,
    depth: front - back,
    height: PARLIAMENT_CHAMBER.wallHeight + PARLIAMENT_CHAMBER.radius + 3,
  } satisfies Footprint;
}

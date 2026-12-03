import { NEIGHBOURHOODS, plotsOfUse } from "../../layout/neighbourhoodSites";
import { SECTOR_ANGLE } from "../../layout/sectorPlots";
import { PARLIAMENT_SITE } from "../../layout/parliamentPlan";
import { pointAtAngle } from "../../layout/polarPlacement";
import { RING_BOULEVARD } from "../../layout/ringBoulevard";
import {
  MOUNTAIN_FOOT_Z,
  riverXAt,
  SHORE_Z,
  unterracedHeightAt,
} from "../../layout/siteGeography";
import type { CivicUse } from "../../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  DISTRIBUTION_YARD_SITE,
  GATHERING_GROUND,
  SPACESHIP_SITES,
} from "../../layout/townPlacements";
import { CROSS_LINE_STOPS } from "../../layout/tramLines";
import { shoreWalkZAt } from "./shoreParkPlan";

/** A name shown at a point in the model. `model` is the name of the scene model it names, where it names one. */
export type Label = {
  name: string;
  model?: string;
  x: number;
  z: number;
  y?: number;
  isTramStop?: boolean;
};

export const CIVIC_NAMES: Partial<Record<CivicUse, string>> = {
  hospital: "Hospital and pharmacy",
  hospice: "Hospice",
  distributionOffices: "Distribution offices",
  schoolWing: "School",
  playingField: "Playing field",
  administration: "Administration",
  court: "Court",
  police: "Police",
  kindergarten: "Kindergarten",
  warehouse: "Warehouse",
  depot: "Van depot",
  repairWorkshop: "Repair workshop",
};

const BOULEVARD_RADIUS_M =
  (RING_BOULEVARD.innerRadius + RING_BOULEVARD.outerRadius) / 2;

const NEIGHBOURHOOD_MARKER_RADIUS_M = 400;

const SOUTH = Math.PI / 2;

/** Returns the direction of the boundary between a neighbourhood and the one numbered before it, so that a label there clears both numbers. */
const boundaryAngle = (sector: number) =>
  (NEIGHBOURHOODS[sector]?.bisector ?? 0) - SECTOR_ANGLE / 2;

/** A point on the forested slopes above the terraces, west of the river valley. */
const FOREST_LABEL_SITE = { x: -1000, z: -1500 };

/** The neighbourhood whose centre is named: the one south-west of the square, facing the default camera. */
const LABELLED_NEIGHBOURHOOD = NEIGHBOURHOODS[2] ?? { bisector: 0 };

const CIVIC_LABELS = [...CIVIC_PLACEMENTS, ...DISTRIBUTION_YARD_PLACEMENTS]
  .flatMap(({ use, site }): Label[] => {
    const name = CIVIC_NAMES[use];
    return name ? [{ name, model: use, x: site.x, z: site.z, y: 16 }] : [];
  })
  // Name each kind of building once, such as the school's two wings.
  .filter(
    (label, index, labels) =>
      labels.findIndex((other) => other.name === label.name) === index,
  );

/** Names that appear only when the camera is close enough for them not to crowd. */
export const DETAIL_LABELS: Label[] = [
  ...CIVIC_LABELS,
  { name: "Parliament", model: "parliament", ...PARLIAMENT_SITE, y: 36 },
  { name: "House of Spirits", x: 0, z: 0, y: 22 },
  {
    name: "Gathering ground",
    ...pointAtAngle(
      GATHERING_GROUND.centreAngle,
      (GATHERING_GROUND.innerRadius + GATHERING_GROUND.outerRadius) / 2,
    ),
    y: 4,
  },
  {
    name: "Neighbourhood centre",
    ...pointAtAngle(LABELLED_NEIGHBOURHOOD.bisector, BOULEVARD_RADIUS_M + 8),
    y: 14,
  },
  ...plotsOfUse("specialistStore").map(({ site }) => ({
    name: "Specialist store",
    model: "specialistStore",
    x: site.x,
    z: site.z,
  })),
  ...plotsOfUse("pocketGreen").map(({ site }) => ({
    name: "Pocket green",
    x: site.x,
    z: site.z,
    y: 8,
  })),
  ...CROSS_LINE_STOPS.map((stop) => ({ ...stop, y: 7, isTramStop: true })),
];

/** Names that give way to the detailed ones when the camera comes close. */
export const STAND_IN_LABELS: Label[] = [
  { name: "Central square", x: 0, z: 0, y: 44 },
];

/** Single landmarks, named once the camera is over the town. */
export const PLACE_LABELS: Label[] = [
  { name: "Lake walk", ...pointAtAngle(SOUTH, 405), y: 10 },
  { name: "Spaceship", ...(SPACESHIP_SITES[2] ?? { x: 0, z: 0 }), y: 80 },
  { name: "Warehouse, depot and workshop", ...DISTRIBUTION_YARD_SITE, y: 30 },
];

/** Where each of the ten neighbourhoods is numbered, between the ring boulevard and the town's edge. */
export const NEIGHBOURHOOD_MARKERS: Label[] = NEIGHBOURHOODS.map(
  ({ sector, bisector }) => ({
    name: String(sector + 1),
    ...pointAtAngle(bisector, NEIGHBOURHOOD_MARKER_RADIUS_M),
    y: 14,
  }),
);

/** The large parts of the town and its land, named from any distance. */
export const STRUCTURE_LABELS: Label[] = [
  {
    name: "Ring boulevard and tram",
    ...pointAtAngle(boundaryAngle(4), BOULEVARD_RADIUS_M),
    y: 16,
  },
  {
    name: "Ten neighbourhoods",
    ...pointAtAngle(boundaryAngle(1), NEIGHBOURHOOD_MARKER_RADIUS_M),
    y: 30,
  },
  { name: "Shore park", x: -190, z: shoreWalkZAt(-190) - 20, y: 6 },
  { name: "Lake", x: -450, z: SHORE_Z + 150 },
  { name: "River", x: riverXAt(-300), z: -300 },
  { name: "Buffalo pasture", x: 800, z: 380 },
  {
    name: "Rice terraces",
    x: -500,
    z: MOUNTAIN_FOOT_Z - 220,
    y: unterracedHeightAt(-500, MOUNTAIN_FOOT_Z - 220) + 25,
  },
  {
    name: "Forest",
    x: FOREST_LABEL_SITE.x,
    z: FOREST_LABEL_SITE.z,
    y: unterracedHeightAt(FOREST_LABEL_SITE.x, FOREST_LABEL_SITE.z) + 40,
  },
];

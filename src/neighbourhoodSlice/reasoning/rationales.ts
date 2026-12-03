import type { Building } from "../../layout/Building";
import {
  HOUSE_GROUP_PLAN,
  HOUSE_GROUP_PLOT,
} from "../../layout/houseGroupPlan";
import type { Rect } from "../../layout/Rect";
import { NEIGHBOURHOOD_COUNT } from "../../layout/townDimensions";
import { residentsHoused } from "../layout/residentsHoused";
import {
  CLINIC,
  DISTRIBUTION_CENTRE,
  HOUSE_GROUP_PLACEMENTS,
  MEETING_HALL,
  STREETS,
  WORKSHOPS,
  place,
} from "../layout/sitePlan";

/**
 * How firmly a design decision rests on the research:
 * calculated from cited figures, chosen by us within cited limits, or not yet based on anything.
 */
export type RationaleKind = "derived" | "choice" | "placeholder";

export type Point = [number, number, number];

/** A measurement drawn in the model, from one point to another. */
export type Dimension = { from: Point; to: Point; label: string };

/**
 * One design decision and its reasoning.
 * `reasoning` marks citations as "[n]", matching the source list in the research findings.
 * `unsourced` names any part of the decision that rests on our own estimate rather than a source.
 * `working` shows the arithmetic behind each "(calc.)" figure, one step per line.
 * `outlines` are the ground areas the decision measures, drawn when it is selected.
 */
export type Rationale = {
  id: string;
  title: string;
  value: string;
  kind: RationaleKind;
  reasoning: string;
  unsourced?: string;
  working: string[];
  dimensions: Dimension[];
  outlines: Rect[];
  marker: Point;
};

const FLOOR_AREA_PER_PERSON_M2 = 32.5;
const NEIGHBOURHOOD_RESIDENTS = 1_000;
const STOREY_M = 3.2;

/** How far measurements on a building stand from its walls, so that they clear its eaves. */
const EAVE_CLEARANCE_M = 3.2;

const SHOWN_GROUP = HOUSE_GROUP_PLACEMENTS[1] ?? {
  x: 0,
  z: 0,
  facing: 1,
};

const RESIDENTS = Math.round(
  residentsHoused(HOUSE_GROUP_PLAN, FLOOR_AREA_PER_PERSON_M2),
);

function planBuilding(index: number) {
  const building = HOUSE_GROUP_PLAN[index];
  if (!building) throw new Error(`No building ${index} in the house group`);
  return place(building, SHOWN_GROUP);
}

const TWO_STOREY_HOUSE = planBuilding(0);
const THREE_STOREY_HOUSE = planBuilding(1);
const SECOND_TWO_STOREY_HOUSE = planBuilding(2);
const COMMON_HOUSE = planBuilding(7);

const PLOT = {
  x: SHOWN_GROUP.x,
  z: SHOWN_GROUP.z,
  ...HOUSE_GROUP_PLOT,
} satisfies Rect;

const FOOTPATH = STREETS[1] ?? { x: 0, z: 0, width: 0, depth: 0 };

function areaOf(rect: Rect) {
  return rect.width * rect.depth;
}

function floorAreaOf(building: Building) {
  return areaOf(building) * building.storeys;
}

function formatted(value: number) {
  return Math.round(value).toLocaleString("en");
}

function sumOf(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0);
}

const BUILT_FOOTPRINT = sumOf(HOUSE_GROUP_PLAN.map(areaOf));
const COVERAGE_PERCENT = Math.round((BUILT_FOOTPRINT / areaOf(PLOT)) * 100);
const AVERAGE_STOREYS = (
  sumOf(HOUSE_GROUP_PLAN.map(floorAreaOf)) / BUILT_FOOTPRINT
).toFixed(1);
const DWELLINGS = RESIDENTS / 1.8;
const TOTAL_FLOOR_AREA = sumOf(HOUSE_GROUP_PLAN.map(floorAreaOf));

function heightOf(building: Building) {
  return building.storeys * STOREY_M + 0.4;
}

/** Measures a rectangle's two edges that face the default camera, at a given height. */
function edgeDimensions(rect: Rect, height: number, offset: number) {
  const left = rect.x - rect.width / 2;
  const right = rect.x + rect.width / 2;
  const top = rect.z - rect.depth / 2;
  const bottom = rect.z + rect.depth / 2;
  return [
    {
      from: [left, height, bottom + offset],
      to: [right, height, bottom + offset],
      label: `${rect.width} m`,
    },
    {
      from: [right + offset, height, top],
      to: [right + offset, height, bottom],
      label: `${rect.depth} m`,
    },
  ] satisfies Dimension[];
}

/** Measures a building's height just beyond its nearest corner, clear of its eaves. */
function heightDimension(building: Building) {
  const corner: Point = [
    building.x + building.width / 2 + EAVE_CLEARANCE_M,
    0,
    building.z + building.depth / 2 + EAVE_CLEARANCE_M,
  ];
  return {
    from: corner,
    to: [corner[0], heightOf(building), corner[2]],
    label: `${building.storeys} storeys`,
  } satisfies Dimension;
}

function markerAbove(building: Building, clearance: number): Point {
  return [building.x, heightOf(building) + clearance, building.z];
}

export const RATIONALES = [
  {
    id: "plot",
    title: "House group plot",
    value: `${PLOT.width} × ${PLOT.depth} m, ${areaOf(PLOT).toLocaleString("en")} m² for about ${RESIDENTS} people (${Math.round(areaOf(PLOT) / RESIDENTS)} m² each)`,
    kind: "derived",
    reasoning:
      "UN-Habitat recommends at least 30% of land for streets and 15–20% for open public space [26]. Of the town's 70 ha, that leaves about 37 ha. Setting aside about 5 ha for school sites and civic buildings, mostly the secondary school's 3 ha [21], leaves about 32 m² of land per resident for homes (calc.).",
    unsourced: "The 5 ha for school sites and civic buildings is our estimate.",
    working: [
      "70 ha × (100% − 30% − 17.5%) ≈ 37 ha",
      "37 ha − 5 ha = 32 ha, or 320,000 m², for homes",
      "320,000 m² ÷ 10,000 residents = 32 m² each",
      `${formatted(areaOf(PLOT))} m² ÷ ${RESIDENTS} residents ≈ ${formatted(areaOf(PLOT) / RESIDENTS)} m² each`,
    ],
    outlines: [PLOT],
    dimensions: edgeDimensions(PLOT, 0.3, 1.2),
    marker: [PLOT.x - PLOT.width / 2 - 2, 3, PLOT.z + PLOT.depth / 2],
  },
  {
    id: "cluster-house",
    title: "Cluster house",
    value: `${TWO_STOREY_HOUSE.width} × ${TWO_STOREY_HOUSE.depth} m on ${TWO_STOREY_HOUSE.storeys} storeys, ${floorAreaOf(TWO_STOREY_HOUSE)} m² for about 12 people`,
    kind: "derived",
    reasoning:
      "Satellite flats house up to 10 residents around a shared kitchen and living room [15], and social groups form a layer of about 14 [19], so a cluster holds 10–15 people. Communal housing in Denmark and Zurich uses about 30–35 m² per person, including shared space [13][14][16]. Twelve people at about 32.5 m² need about 400 m² (calc.).",
    working: [
      "12 people × 32.5 m² = 390 m²",
      `${TWO_STOREY_HOUSE.width} m × ${TWO_STOREY_HOUSE.depth} m × ${TWO_STOREY_HOUSE.storeys} storeys = ${floorAreaOf(TWO_STOREY_HOUSE)} m²`,
    ],
    outlines: [TWO_STOREY_HOUSE],
    dimensions: edgeDimensions(
      TWO_STOREY_HOUSE,
      heightOf(TWO_STOREY_HOUSE) + 0.3,
      EAVE_CLEARANCE_M,
    ),
    marker: markerAbove(TWO_STOREY_HOUSE, 7),
  },
  {
    id: "storeys",
    title: "Building height",
    value: `2–3 storeys, averaging about ${AVERAGE_STOREYS}`,
    kind: "derived",
    reasoning: `The town houses 135–150 people per hectare, the density of Vauban and Rieselfeld in Freiburg [30][31] and close to UN-Habitat's recommendation [26]. At 30–35 m² per person [13][14][16], a house group's floor space roughly equals its plot. Covering ${COVERAGE_PERCENT}% of the plot leaves room for a courtyard and gives about ${AVERAGE_STOREYS} storeys on average (calc.).`,
    working: [
      `Floor space: ${formatted(TOTAL_FLOOR_AREA)} m², for ${RESIDENTS} people at 32.5 m² each`,
      `Footprint: ${formatted(BUILT_FOOTPRINT)} m², or ${COVERAGE_PERCENT}% of the ${formatted(areaOf(PLOT))} m² plot`,
      `${formatted(TOTAL_FLOOR_AREA)} m² ÷ ${formatted(BUILT_FOOTPRINT)} m² ≈ ${AVERAGE_STOREYS} storeys`,
    ],
    outlines: [THREE_STOREY_HOUSE, SECOND_TWO_STOREY_HOUSE],
    dimensions: [
      heightDimension(THREE_STOREY_HOUSE),
      heightDimension(SECOND_TWO_STOREY_HOUSE),
    ],
    marker: markerAbove(THREE_STOREY_HOUSE, 7),
  },
  {
    id: "common-house",
    title: "Common house and dining hall",
    value: `${COMMON_HOUSE.width} × ${COMMON_HOUSE.depth} m, ${areaOf(COMMON_HOUSE)} m² on one storey`,
    kind: "derived",
    reasoning: `Danish common houses provide 6–15 m² per dwelling, with 1.8 residents per dwelling [13]. For ${RESIDENTS} people, that is about ${Math.round(DWELLINGS * 6)}–${Math.round(DWELLINGS * 15)} m² (calc.). Within it, dining needs about 0.9 m² per place [21], or about ${Math.round(RESIDENTS * 0.9)} m² (calc.), and a school kitchen needs about 30 m² plus 0.08 m² per diner [21], or about ${Math.round(30 + RESIDENTS * 0.08)} m² (calc.). The rest holds a laundry and guest rooms.`,
    unsourced:
      "A kitchen cooking for adults may need more than a school kitchen. We have no figure for that yet.",
    working: [
      `${RESIDENTS} residents ÷ 1.8 per dwelling ≈ ${formatted(DWELLINGS)} dwellings`,
      `${formatted(DWELLINGS)} dwellings × 6–15 m² ≈ ${formatted(DWELLINGS * 6)}–${formatted(DWELLINGS * 15)} m²`,
      `Dining: ${RESIDENTS} × 0.9 m² ≈ ${formatted(RESIDENTS * 0.9)} m²`,
      `Kitchen: 30 m² + ${RESIDENTS} × 0.08 m² ≈ ${formatted(30 + RESIDENTS * 0.08)} m²`,
      `${COMMON_HOUSE.width} m × ${COMMON_HOUSE.depth} m = ${areaOf(COMMON_HOUSE)} m²`,
    ],
    outlines: [COMMON_HOUSE],
    dimensions: edgeDimensions(
      COMMON_HOUSE,
      heightOf(COMMON_HOUSE) + 0.3,
      EAVE_CLEARANCE_M,
    ),
    marker: markerAbove(COMMON_HOUSE, 6),
  },
  {
    id: "lane",
    title: "Lanes and paths",
    value: `Lanes and footpaths ${FOOTPATH.width} m wide; courtyard paths 2.4 m`,
    kind: "choice",
    reasoning:
      "Outdoor paths 1,800 mm wide allow any amount of pedestrian traffic without passing places, and ramps may be no steeper than 1:20 [52]. Every route here is wider than that minimum. The extra width of lanes and footpaths leaves room for deliveries and emergency vehicles.",
    working: [],
    outlines: [],
    dimensions: [
      {
        from: [FOOTPATH.x - FOOTPATH.width / 2, 0.3, 42],
        to: [FOOTPATH.x + FOOTPATH.width / 2, 0.3, 42],
        label: `${FOOTPATH.width} m`,
      },
    ],
    marker: [FOOTPATH.x + 8, 3, 42],
  },
  {
    id: "clinic",
    title: "Clinic",
    value: `${CLINIC.width} × ${CLINIC.depth} m, ${areaOf(CLINIC)} m²`,
    kind: "placeholder",
    reasoning:
      "The healthcare group wants a small clinic in every neighbourhood. A Scottish general practice serves about 6,800 patients on average [34], so a clinic for 1,000 people is much smaller than a typical practice. The research has no floor-area guidance for primary care centres yet.",
    working: [],
    outlines: [CLINIC],
    dimensions: [],
    marker: markerAbove(CLINIC, 6),
  },
  {
    id: "distribution-centre",
    title: "Distribution centre",
    value: `${DISTRIBUTION_CENTRE.width} × ${DISTRIBUTION_CENTRE.depth} m, ${areaOf(DISTRIBUTION_CENTRE)} m²`,
    kind: "placeholder",
    reasoning:
      "The distribution group gives every neighbourhood a centre with counters for groceries and everyday necessities, and a pharmacy. At the EU rate of 94 pharmacists per 100,000 people, the town has about 9 pharmacists, fewer than one per centre (calc.). The distribution group has not given sizes for the centre yet.",
    unsourced:
      "The rate of 94 pharmacists per 100,000 people is not yet in the research's source list.",
    working: [
      "10,000 residents × 94 ÷ 100,000 ≈ 9 pharmacists",
      `9 pharmacists ÷ ${NEIGHBOURHOOD_COUNT} centres ≈ 0.9 per centre`,
    ],
    outlines: [DISTRIBUTION_CENTRE],
    dimensions: [],
    marker: markerAbove(DISTRIBUTION_CENTRE, 6),
  },
  {
    id: "meeting-hall",
    title: "Meeting hall",
    value: `${MEETING_HALL.width} × ${MEETING_HALL.depth} m, ${areaOf(MEETING_HALL)} m²`,
    kind: "choice",
    reasoning: `Building codes allow 1.0 m² per person in meeting rooms [35], so the hall holds up to about ${areaOf(MEETING_HALL)} people, roughly a third of the neighbourhood's 1,000. That figure is a safety limit, not a comfortable design size.`,
    unsourced:
      "The research gives no figure for how many people a neighbourhood hall should seat. The capacity is our choice.",
    working: [
      `${MEETING_HALL.width} m × ${MEETING_HALL.depth} m = ${areaOf(MEETING_HALL)} m²`,
      `${areaOf(MEETING_HALL)} m² ÷ 1.0 m² per person = ${areaOf(MEETING_HALL)} people`,
      `${areaOf(MEETING_HALL)} ÷ 1,000 residents ≈ ${Math.round((areaOf(MEETING_HALL) / NEIGHBOURHOOD_RESIDENTS) * 100)}%`,
    ],
    outlines: [MEETING_HALL],
    dimensions: edgeDimensions(
      MEETING_HALL,
      heightOf(MEETING_HALL) + 0.3,
      EAVE_CLEARANCE_M,
    ),
    marker: markerAbove(MEETING_HALL, 9),
  },
  {
    id: "workshops",
    title: "Workshops",
    value: `${WORKSHOPS.width} × ${WORKSHOPS.depth} m, ${areaOf(WORKSHOPS)} m²`,
    kind: "placeholder",
    reasoning:
      "The plan gives each neighbourhood workshops, but the research has no figures for their size yet.",
    working: [],
    outlines: [WORKSHOPS],
    dimensions: [],
    marker: markerAbove(WORKSHOPS, 6),
  },
] satisfies Rationale[];

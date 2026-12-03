import type { Building } from "../layout/sitePlan";
import {
  BUILDINGS,
  CHILDCARE,
  COURTYARDS,
  MEETING_HALL,
  PLAY_YARD,
  SQUARE,
  WORKSHOPS,
} from "../layout/sitePlan";
import { GroundNote } from "./GroundNote";

const LABEL_HEIGHT_M = 1;
const CLEARANCE_M = 4;
const WIDE_CLEARANCE_M = 8;

const COMMON_HOUSES = BUILDINGS.filter(
  (building) => building.use === "commonHouse",
);

const PLACES = [
  { name: "Meeting hall", position: westOf(MEETING_HALL) },
  { name: "Workshops", position: inFrontOf(WORKSHOPS) },
  { name: "Childcare", position: westOf(CHILDCARE) },
  {
    name: "Play yard",
    position: [PLAY_YARD.x, LABEL_HEIGHT_M, PLAY_YARD.z + PLAY_YARD.depth / 4],
  },
  { name: "Square", position: [SQUARE.x, LABEL_HEIGHT_M, SQUARE.z + 10] },
  ...COMMON_HOUSES.map((building) => ({
    name: "Common house",
    position: courtyardSideOf(building),
  })),
] satisfies { name: string; position: [number, number, number] }[];

/**
 * Names the neighbourhood centre's places and the common houses, near the ground beside each.
 * Each label keeps clear of the reasoning layer's dimension lines, which run along buildings' south and east edges.
 */
export function PlaceLabels() {
  return PLACES.map((place, index) => (
    <GroundNote key={index} position={place.position}>
      {place.name}
    </GroundNote>
  ));
}

/** Returns a point at the foot of the building's south side, which faces the default camera. */
function inFrontOf(building: Building): [number, number, number] {
  return [
    building.x,
    LABEL_HEIGHT_M,
    building.z + building.depth / 2 + CLEARANCE_M,
  ];
}

/** Returns a point at the foot of the building's west side. */
function westOf(building: Building): [number, number, number] {
  return [
    building.x - building.width / 2 - CLEARANCE_M,
    LABEL_HEIGHT_M,
    building.z,
  ];
}

/** Returns a point in the courtyard, a few metres out from the building's side facing it. */
function courtyardSideOf(building: Building): [number, number, number] {
  const courtyard = COURTYARDS.reduce((best, candidate) =>
    Math.abs(candidate.z - building.z) < Math.abs(best.z - building.z)
      ? candidate
      : best,
  );
  const side = Math.sign(courtyard.z - building.z);
  return [
    building.x,
    LABEL_HEIGHT_M,
    building.z + side * (building.depth / 2 + WIDE_CLEARANCE_M),
  ];
}

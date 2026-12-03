import type { Building, BuildingUse } from "../../layout/Building";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import type { Rect } from "../../layout/Rect";
import type { PlaceBox } from "../../scene/town/placeHitByRay";
import { BUILDINGS, COURTYARDS, SQUARE } from "./sitePlan";

/** Enough height above the eaves to take in a building's roof. */
const ROOF_M = 3;
const LABEL_CLEARANCE_M = 3;
const GROUND_HEIGHT_M = 0.5;

const BUILDING_NAMES = {
  home: "Cluster house",
  commonHouse: "Common house",
  hall: "Meeting hall",
  workshop: "Workshops",
  clinic: "Clinic",
  distribution: "Distribution centre",
} satisfies Record<BuildingUse, string>;

/** A place's box, with a line describing its size and the height at which to show its name. */
export type SlicePlace = PlaceBox & { size: string; labelY: number };

/** Every building and open ground in the slice that a viewer can tap to learn its name and size. */
export const SLICE_PLACES = [
  ...BUILDINGS.map(buildingPlace),
  groundPlace("Square", SQUARE),
  ...COURTYARDS.map((courtyard) => groundPlace("Courtyard garden", courtyard)),
] satisfies SlicePlace[];

/** Returns a building's box, named for its use and described by its footprint and number of storeys. */
export function buildingPlace(building: Building) {
  const storeys = `${building.storeys} ${building.storeys === 1 ? "storey" : "storeys"}`;
  const height = eaveHeightOf(building) + ROOF_M;
  return namedBox(
    BUILDING_NAMES[building.use],
    `${footprintOf(building)}, ${storeys}`,
    building,
    height,
  );
}

/** Returns a flat box over an open ground, described by its size. */
export function groundPlace(name: string, rect: Rect) {
  return namedBox(name, footprintOf(rect), rect, GROUND_HEIGHT_M);
}

function namedBox(name: string, size: string, rect: Rect, height: number) {
  const { x, z, width, depth } = rect;
  return {
    name,
    x,
    z,
    width,
    depth,
    height,
    rotation: 0,
    size,
    labelY: height + LABEL_CLEARANCE_M,
  } satisfies SlicePlace;
}

function footprintOf({ width, depth }: Rect) {
  return `${width} × ${depth} m`;
}

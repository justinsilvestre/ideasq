import type { Building } from "./Building";

const STOREY_M = 3.2;
const PLINTH_M = 0.4;

/** Returns the height of a building's walls, where its roof begins. */
export function eaveHeightOf(building: Pick<Building, "storeys">) {
  return building.storeys * STOREY_M + PLINTH_M;
}

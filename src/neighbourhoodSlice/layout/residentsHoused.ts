import type { Building, BuildingUse } from "../../layout/Building";

const LIVING_USES = new Set<BuildingUse>(["home", "commonHouse"]);

/**
 * Estimates how many people the buildings house, given the floor area each person uses.
 * Common houses count as living space, as in the plan's 30–35 m² per person.
 */
export function residentsHoused(
  buildings: Building[],
  floorAreaPerPersonM2: number,
) {
  const livingFloorArea = buildings
    .filter((building) => LIVING_USES.has(building.use))
    .reduce(
      (sum, building) =>
        sum + building.width * building.depth * building.storeys,
      0,
    );
  return livingFloorArea / floorAreaPerPersonM2;
}

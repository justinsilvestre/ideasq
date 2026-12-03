import type { Building } from "../layout/Building";
import { HOUSE_GROUP_PLAN, HOUSE_GROUP_PLOT } from "../layout/houseGroupPlan";
import { NEIGHBOURHOODS, plotsOfUse } from "../layout/neighbourhoodSites";
import { HOUSE_GROUP_SIZE } from "../layout/townDimensions";

function floorArea(buildings: Building[]) {
  return buildings.reduce(
    (sum, { width, depth, storeys }) => sum + width * depth * storeys,
    0,
  );
}

function groundCovered(buildings: Building[]) {
  return buildings.reduce((sum, { width, depth }) => sum + width * depth, 0);
}

const CLUSTER_HOUSES = HOUSE_GROUP_PLAN.filter(({ use }) => use === "home");

/** Measures the town's housing: how many house groups and clusters it has, how many people they house, and how much room each person gets. */
export function measureHousing() {
  const houseGroupCount = plotsOfUse("houseGroup").length;
  const plotArea = HOUSE_GROUP_PLOT.width * HOUSE_GROUP_PLOT.depth;
  const gardenArea = plotArea - groundCovered(HOUSE_GROUP_PLAN);
  return {
    houseGroupCount,
    clusterCount: houseGroupCount * CLUSTER_HOUSES.length,
    residentsHoused: houseGroupCount * HOUSE_GROUP_SIZE,
    peoplePerCluster: HOUSE_GROUP_SIZE / CLUSTER_HOUSES.length,
    floorAreaPerPersonM2: floorArea(HOUSE_GROUP_PLAN) / HOUSE_GROUP_SIZE,
    groundCoveredPerPlotM2: groundCovered(HOUSE_GROUP_PLAN),
    gardenPerClusterM2: gardenArea / CLUSTER_HOUSES.length,
    landPerResidentM2: plotArea / HOUSE_GROUP_SIZE,
  };
}

/** Returns how many people each neighbourhood houses, in order of their sectors. */
export function residentsPerNeighbourhood() {
  return NEIGHBOURHOODS.map(
    ({ plots }) =>
      plots.filter(({ use }) => use === "houseGroup").length * HOUSE_GROUP_SIZE,
  );
}

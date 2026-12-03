import { CIVIC_BUILDINGS } from "../layout/civicBuildings";
import { HOUSE_GROUP_PLAN } from "../layout/houseGroupPlan";
import { MEETING_HALL_PLAN } from "../layout/neighbourhoodCentrePlans";
import type { CivicUse } from "../layout/townPlacements";
import { CIVIC_PLACEMENTS, GATHERING_GROUND } from "../layout/townPlacements";
import { SECTOR_ANGLE } from "../layout/sectorPlots";
import {
  CIVIC_RING,
  HOUSE_GROUP_SIZE,
  MAIN_PATH_WIDTH_M,
} from "../layout/townDimensions";
import { PLAN_FIGURES } from "./planFigures";

/** Our estimates, the same as those the building sizes were drawn from. */
const KINDERGARTEN_SUPPORT_SHARE = 0.3;
const HOSPITAL_M2_PER_BED = 100;

function placedFloorArea(use: CivicUse) {
  const { width, depth, storeys } = CIVIC_BUILDINGS[use];
  const count = CIVIC_PLACEMENTS.filter(
    (placement) => placement.use === use,
  ).length;
  return count * width * depth * Math.max(storeys, 1);
}

/** Returns the floor area the school needs at English guidance rates [21]: the middle of each range. */
export function schoolFloorAreaNeeded() {
  const { primary, secondary } = PLAN_FIGURES.schoolPupils;
  return primary * (2955 / 600) + secondary * (5445 / 640);
}

/** Returns the indoor play space the kindergarten's children need, at the larger of the two rates for the youngest. */
export function kindergartenPlaySpaceNeeded() {
  const { underThree, threeToFive } = PLAN_FIGURES.kindergartenChildren;
  const rates = PLAN_FIGURES.indoorPlayM2PerChild;
  return {
    indoorM2: underThree * rates.underThree + threeToFive * rates.threeToFive,
    outdoorM2: (underThree + threeToFive) * PLAN_FIGURES.outdoorPlayM2PerChild,
  };
}

function annularSectorArea({
  angle,
  innerRadius,
  outerRadius,
}: typeof GATHERING_GROUND) {
  return (angle / 2) * (outerRadius ** 2 - innerRadius ** 2);
}

/** Returns the community kitchen's needs for one house group: a hall seating everyone and a kitchen [21]. */
export function communityKitchenAreaNeeded() {
  const { diningM2PerPlace, kitchenBaseM2, kitchenM2PerDiner } = PLAN_FIGURES;
  return (
    HOUSE_GROUP_SIZE * (diningM2PerPlace + kitchenM2PerDiner) + kitchenBaseM2
  );
}

/** Measures what the town-wide and shared buildings, as placed, can hold. */
export function measureCivicCapacities() {
  const gatheringGroundM2 = annularSectorArea(GATHERING_GROUND);
  const commonHouse = HOUSE_GROUP_PLAN.find(({ use }) => use === "commonHouse");
  const kindergartenYard = CIVIC_BUILDINGS.kindergartenYard;
  return {
    schoolFloorAreaM2: placedFloorArea("schoolWing"),
    kindergartenIndoorPlayM2:
      placedFloorArea("kindergarten") / (1 + KINDERGARTEN_SUPPORT_SHARE),
    kindergartenOutdoorPlayM2: kindergartenYard.width * kindergartenYard.depth,
    hospitalBeds: placedFloorArea("hospital") / HOSPITAL_M2_PER_BED,
    gatheringGroundM2,
    gatheringCapacity: {
      atEase: gatheringGroundM2 * PLAN_FIGURES.crowdDensity.min,
      packed: gatheringGroundM2 * PLAN_FIGURES.crowdDensity.max,
    },
    meetingHallSeats:
      (MEETING_HALL_PLAN.width * MEETING_HALL_PLAN.depth) /
      PLAN_FIGURES.meetingRoomM2PerSeat,
    commonHouseFloorM2: commonHouse
      ? commonHouse.width * commonHouse.depth * commonHouse.storeys
      : 0,
  };
}

/**
 * Returns the land the school has among the town-wide buildings:
 * the part of their ring between the two avenues either side of its playing field, less half of each avenue.
 */
export function schoolGroundsM2() {
  const angle = 2 * SECTOR_ANGLE;
  const { innerRadius, outerRadius } = CIVIC_RING;
  const ringDepth = outerRadius - innerRadius;
  return (
    (angle / 2) * (outerRadius ** 2 - innerRadius ** 2) -
    MAIN_PATH_WIDTH_M * ringDepth
  );
}

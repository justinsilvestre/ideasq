import { houseGroupCounts } from "./houseGroupCounts";
import {
  CLINIC_PLAN,
  DISTRIBUTION_CENTRE_PLAN,
  MEETING_HALL_PLAN,
  WORKSHOPS_PLAN,
} from "./neighbourhoodCentrePlans";
import { plotSlotsInSector, ringRadii } from "./plotSlots";
import {
  HOUSE_GROUP_COUNT,
  HOUSE_GROUP_INNER_LIMIT_M,
  NEIGHBOURHOOD_COUNT,
  SECTOR_START_ANGLE,
  TOWN_RADIUS_M,
} from "./townDimensions";

export const SECTOR_ANGLE = (2 * Math.PI) / NEIGHBOURHOOD_COUNT;

const RING_RADII = ringRadii(HOUSE_GROUP_INNER_LIMIT_M, TOWN_RADIUS_M);

const HOUSE_GROUP_COUNTS = houseGroupCounts(
  HOUSE_GROUP_COUNT,
  NEIGHBOURHOOD_COUNT,
);

/**
 * Where each neighbourhood's centre and house groups stand.
 * The centre takes the plot nearest the town centre, on the sector's middle line, beside the ring road.
 * House groups fill the plots from the inside out; a few neighbourhoods hold one more than the rest.
 */
export const NEIGHBOURHOODS = Array.from(
  { length: NEIGHBOURHOOD_COUNT },
  (_, index) => {
    const bisector = SECTOR_START_ANGLE + (index + 0.5) * SECTOR_ANGLE;
    const [centre, ...plots] = plotSlotsInSector(
      bisector,
      SECTOR_ANGLE,
      RING_RADII,
    );
    if (!centre) throw new Error("No room for a neighbourhood centre");
    return {
      bisector,
      centre,
      houseGroups: plots.slice(0, HOUSE_GROUP_COUNTS[index]),
    };
  },
);

/**
 * The neighbourhood centre's buildings, rearranged from the neighbourhood slice to fit one house-group plot.
 * Positions are relative to the plot's centre, with the front, facing the ring road, toward +z.
 */
export const NEIGHBOURHOOD_CENTRE_PLAN = [
  { ...WORKSHOPS_PLAN, x: -12, z: -20 },
  { ...MEETING_HALL_PLAN, x: 19, z: -17.5 },
  { ...DISTRIBUTION_CENTRE_PLAN, x: 21, z: 16 },
  { ...CLINIC_PLAN, x: -22, z: 19 },
];

export const NEIGHBOURHOOD_SQUARE_PLAN = { x: -1, z: 4, width: 26, depth: 28 };

import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "../layout/radialRoutes";
import { TRAM_RING_RADII } from "../layout/ringBoulevard";
import {
  EDGE_PATH_WIDTH_M,
  greenwayPathStart,
  RING_LANE_INNER_RADII,
  ROW_LANES,
} from "../layout/townRoutes";
import {
  CENTRAL_SQUARE_RADIUS_M,
  LANE_WIDTH_M,
  SQUARE_RING_WIDTH_M,
  TOWN_RADIUS_M,
} from "../layout/townDimensions";

const circumference = (radius: number) => 2 * Math.PI * radius;

/**
 * Returns the length, in metres, of the centre lines of the town's streets and paths inside its edge,
 * counting the ring boulevard once, along its tram.
 */
export function streetNetworkLength() {
  const boulevardRadius =
    (Math.min(...TRAM_RING_RADII) + Math.max(...TRAM_RING_RADII)) / 2;
  const rings = [
    CENTRAL_SQUARE_RADIUS_M + SQUARE_RING_WIDTH_M / 2,
    ...RING_LANE_INNER_RADII.map((inner) => inner + LANE_WIDTH_M / 2),
    boulevardRadius,
    TOWN_RADIUS_M - EDGE_PATH_WIDTH_M / 2,
  ];
  const avenues =
    MAIN_PATH_ANGLES.length * (TOWN_RADIUS_M - CENTRAL_SQUARE_RADIUS_M);
  const greenwayPaths = GREENWAY_ANGLES.reduce(
    (sum, angle) => sum + TOWN_RADIUS_M - greenwayPathStart(angle),
    0,
  );
  const rowLanes = ROW_LANES.reduce(
    (sum, { radial, sites }) => sum + radial * sites.length,
    0,
  );
  const ringLength = rings.reduce(
    (sum, radius) => sum + circumference(radius),
    0,
  );
  return ringLength + avenues + greenwayPaths + rowLanes;
}

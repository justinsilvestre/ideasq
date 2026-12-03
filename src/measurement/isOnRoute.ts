import {
  RING_BOULEVARD,
  TRACK_BED_WIDTH_M,
  TRAM_RING_RADII,
} from "../layout/ringBoulevard";
import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "../layout/radialRoutes";
import {
  AVENUE_OVERRUN_M,
  EDGE_PATH_WIDTH_M,
  GREENWAY_PATH_WIDTH_M,
  greenwayPathStart,
  RING_LANE_INNER_RADII,
  ROW_LANES,
} from "../layout/townRoutes";
import {
  CENTRAL_SQUARE_RADIUS_M,
  LANE_WIDTH_M,
  MAIN_PATH_WIDTH_M,
  SQUARE_RING_WIDTH_M,
  TOWN_RADIUS_M,
} from "../layout/townDimensions";
import { isInsideFootprint } from "../layout/footprintCorners";

type Point = { x: number; z: number };

const ROW_LANE_FOOTPRINTS = ROW_LANES.flatMap(({ radial, sites }) =>
  sites.map((site) => ({ ...site, width: LANE_WIDTH_M, depth: radial })),
);

/** Returns whether a point lies on a straight strip running out from the centre at `angle`, between two distances from it. */
function isOnRadialStrip(
  point: Point,
  angle: number,
  from: number,
  to: number,
  width: number,
) {
  const along = point.x * Math.cos(angle) + point.z * Math.sin(angle);
  const across = -point.x * Math.sin(angle) + point.z * Math.cos(angle);
  return along >= from && along <= to && Math.abs(across) <= width / 2;
}

function isOnRing(radius: number, inner: number, width: number) {
  return radius >= inner && radius < inner + width;
}

/** Returns whether a point lies on a paved street or path: the avenues, the lanes, the street around the square, and the walking paths. */
export function isOnStreet(point: Point) {
  const radius = Math.hypot(point.x, point.z);
  return (
    isOnRing(radius, CENTRAL_SQUARE_RADIUS_M, SQUARE_RING_WIDTH_M) ||
    isOnRing(radius, TOWN_RADIUS_M - EDGE_PATH_WIDTH_M, EDGE_PATH_WIDTH_M) ||
    RING_LANE_INNER_RADII.some((inner) =>
      isOnRing(radius, inner, LANE_WIDTH_M),
    ) ||
    MAIN_PATH_ANGLES.some((angle) =>
      isOnRadialStrip(
        point,
        angle,
        CENTRAL_SQUARE_RADIUS_M,
        TOWN_RADIUS_M + AVENUE_OVERRUN_M,
        MAIN_PATH_WIDTH_M,
      ),
    ) ||
    GREENWAY_ANGLES.some((angle) =>
      isOnRadialStrip(
        point,
        angle,
        greenwayPathStart(angle),
        TOWN_RADIUS_M,
        GREENWAY_PATH_WIDTH_M,
      ),
    ) ||
    ROW_LANE_FOOTPRINTS.some((lane) => isInsideFootprint(point, lane, lane))
  );
}

/** Returns whether a point lies on the bed of the circle line's tracks around the ring boulevard. */
export function isOnTramway(point: Point) {
  const radius = Math.hypot(point.x, point.z);
  return TRAM_RING_RADII.some(
    (track) => Math.abs(radius - track) <= TRACK_BED_WIDTH_M / 2,
  );
}

/** Returns whether a point lies in the band of the ring boulevard. */
export function isOnRingBoulevard(point: Point) {
  const radius = Math.hypot(point.x, point.z);
  return (
    radius >= RING_BOULEVARD.innerRadius && radius < RING_BOULEVARD.outerRadius
  );
}

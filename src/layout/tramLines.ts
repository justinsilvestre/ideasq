import { densifyPolyline } from "./densifyPolyline";
import { NEIGHBOURHOODS } from "./neighbourhoodSites";
import { pointAtAngle } from "./polarPlacement";
import { MAIN_PATH_ANGLES } from "./radialRoutes";
import { TRAM_RING_RADII } from "./ringBoulevard";
import { smoothPath } from "./smoothPath";
import { MOUNTAIN_FOOT_Z } from "./siteGeography";
import { SPACESHIP_PLAZA_RADIUS_M } from "./spaceshipSize";
import {
  DISTRIBUTION_YARD_SITE,
  DISTRIBUTION_YARD_TRACK_Z,
  SPACESHIP_SITES,
} from "./townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  SQUARE_RING_WIDTH_M,
  TOWN_RADIUS_M,
} from "./townDimensions";

type PlanPoint = [number, number];

const degrees = (value: number) => (value / 180) * Math.PI;

const at = (angle: number, radius: number): PlanPoint => {
  const { x, z } = pointAtAngle(angle, radius);
  return [x, z];
};

/** The avenues that carry the cross line: north to the terraces, and south-east to the depot. */
const NORTH = MAIN_PATH_ANGLES[3] ?? 0;
const SOUTH_EAST = MAIN_PATH_ANGLES[0] ?? 0;

/** The cross line shares the street around the square, passing east of it. */
const SQUARE_RING_RADIUS_M = CENTRAL_SQUARE_RADIUS_M + SQUARE_RING_WIDTH_M / 2;

const CIRCLE_LINE_RADIUS_M =
  (Math.min(...TRAM_RING_RADII) + Math.max(...TRAM_RING_RADII)) / 2;

const YARD_TRACK_Z = DISTRIBUTION_YARD_SITE.z + DISTRIBUTION_YARD_TRACK_Z;

/** How far the track keeps from the edge of a spaceship's plaza. */
const SHIP_TRACK_CLEARANCE_M = 6;

const NORTH_SHIP = SPACESHIP_SITES[3] ?? { x: 0, z: 0 };

/** Points around the east side of the northern spaceship, from the mountains' foot to the town edge. */
const NORTH_SHIP_BYPASS = Array.from({ length: 13 }, (_, index) => {
  const angle = degrees(-90 + index * 15);
  const radius = SPACESHIP_PLAZA_RADIUS_M + SHIP_TRACK_CLEARANCE_M;
  return [
    NORTH_SHIP.x + Math.cos(angle) * radius,
    NORTH_SHIP.z + Math.sin(angle) * radius,
  ] satisfies PlanPoint;
});

/** The line's northern end, at the foot of the terraces, where the track turns south around the ship. */
const TERRACES_STOP = NORTH_SHIP_BYPASS[0] ?? [0, MOUNTAIN_FOOT_Z];

/** Points around the east side of the square, from the north avenue to the south-east avenue. */
const SQUARE_BYPASS = Array.from({ length: 22 }, (_, index) =>
  at(degrees(279 + index * 6), SQUARE_RING_RADIUS_M),
);

/**
 * The cross line's course, from the foot of the terraces to the buffalo pasture:
 * around the northern spaceship, down the north avenue, around the square, out along the south-east avenue,
 * past the south-eastern spaceship, through the distribution yard and over the river.
 */
const CROSS_LINE_WAYPOINTS: PlanPoint[] = [
  ...NORTH_SHIP_BYPASS,
  at(NORTH, 98),
  ...SQUARE_BYPASS,
  at(SOUTH_EAST, 98),
  at(SOUTH_EAST, 445),
  at(SOUTH_EAST, TOWN_RADIUS_M),
  [312, YARD_TRACK_Z],
  [735, YARD_TRACK_Z],
];

const WAYPOINT_SPACING_M = 10;
const SMOOTHING_ROUNDS = 3;

export const CROSS_LINE_PATH = smoothPath(
  densifyPolyline(CROSS_LINE_WAYPOINTS, WAYPOINT_SPACING_M),
  SMOOTHING_ROUNDS,
);

const stop = (name: string, [x, z]: PlanPoint) => ({ name, x, z });

/** The cross line's stops, from north to south-east. The two junctions are where it crosses the circle line. */
export const CROSS_LINE_STOPS = [
  stop("Terraces", TERRACES_STOP),
  stop("North spaceship", at(NORTH, 428)),
  stop("North junction", at(NORTH, CIRCLE_LINE_RADIUS_M)),
  stop("Government quarter", at(NORTH, 128)),
  stop("Hospital", at(degrees(345), SQUARE_RING_RADIUS_M)),
  stop("Gathering ground", at(SOUTH_EAST, 128)),
  stop("South-east junction", at(SOUTH_EAST, CIRCLE_LINE_RADIUS_M)),
  stop("Lakeside", at(SOUTH_EAST, 432)),
  stop("Depot", [DISTRIBUTION_YARD_SITE.x, YARD_TRACK_Z]),
  stop("Pasture", [728, YARD_TRACK_Z]),
];

/** The circle line stops at every neighbourhood centre. */
export const CIRCLE_LINE_STOPS = NEIGHBOURHOODS.map(({ bisector }) => ({
  angle: bisector,
  ...pointAtAngle(bisector, CIRCLE_LINE_RADIUS_M),
}));

/** A siding from the cross line into the west door of the repair workshop, where carriages are repaired. */
export const WORKSHOP_SIDING: PlanPoint[] = smoothPath(
  [
    [DISTRIBUTION_YARD_SITE.x - 75, YARD_TRACK_Z],
    [DISTRIBUTION_YARD_SITE.x - 55, YARD_TRACK_Z + 6],
    [DISTRIBUTION_YARD_SITE.x - 40, YARD_TRACK_Z + 18],
    [DISTRIBUTION_YARD_SITE.x - 25, YARD_TRACK_Z + 20],
  ],
  2,
);

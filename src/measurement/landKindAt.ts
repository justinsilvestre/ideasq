import { GATHERING_GROUND } from "../layout/townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  HOUSE_GROUP_INNER_LIMIT_M,
  TOWN_RADIUS_M,
} from "../layout/townDimensions";
import { isInsideFootprint } from "../layout/footprintCorners";
import { isOnRingBoulevard, isOnStreet, isOnTramway } from "./isOnRoute";
import { residualParkKindAt } from "./residualParkKindAt";
import {
  CIVIC_DISCS,
  CIVIC_FOOTPRINTS,
  HOME_FOOTPRINTS,
  POCKET_GREEN_FOOTPRINTS,
  PUBLIC_CIVIC_FOOTPRINTS,
} from "./townFootprints";

/** What a piece of ground inside the town is used for. Every kind but the first four is public open space. */
export type LandKind =
  | "home"
  | "civic"
  | "street"
  | "tramway"
  | "centralSquare"
  | "gatheringGround"
  | "playingField"
  | "pocketGreen"
  | "ringBoulevard"
  | "civicGreen"
  | "greenway"
  | "avenueVerge"
  | "plotGap";

type Point = { x: number; z: number };

/** Returns what the ground at a point is used for, or `undefined` beyond the town's edge. */
export function landKindAt(point: Point): LandKind | undefined {
  const radius = Math.hypot(point.x, point.z);
  if (radius > TOWN_RADIUS_M) return undefined;
  const isIn = (footprints: typeof HOME_FOOTPRINTS) =>
    footprints.some((footprint) =>
      isInsideFootprint(point, footprint, footprint),
    );
  if (isIn(HOME_FOOTPRINTS)) return "home";
  if (isIn(CIVIC_FOOTPRINTS) || isInDisc(point)) return "civic";
  if (isIn(PUBLIC_CIVIC_FOOTPRINTS)) return "playingField";
  if (isIn(POCKET_GREEN_FOOTPRINTS)) return "pocketGreen";
  if (isOnStreet(point)) return "street";
  if (isOnTramway(point)) return "tramway";
  return parkKindAt(point, radius);
}

/** Names the park that the ground at a point belongs to, once it is known to be neither built on nor paved. */
function parkKindAt(point: Point, radius: number): LandKind {
  if (radius < CENTRAL_SQUARE_RADIUS_M) return "centralSquare";
  if (isInGatheringGround(point, radius)) return "gatheringGround";
  if (isOnRingBoulevard(point)) return "ringBoulevard";
  if (radius < HOUSE_GROUP_INNER_LIMIT_M) return "civicGreen";
  return residualParkKindAt(point);
}

function isInDisc(point: Point) {
  return CIVIC_DISCS.some(
    (disc) => Math.hypot(point.x - disc.x, point.z - disc.z) <= disc.radius,
  );
}

function isInGatheringGround(point: Point, radius: number) {
  const { centreAngle, angle, innerRadius, outerRadius } = GATHERING_GROUND;
  const fromCentreLine = turnBetween(Math.atan2(point.z, point.x), centreAngle);
  return (
    radius >= innerRadius &&
    radius <= outerRadius &&
    fromCentreLine <= angle / 2
  );
}

/** Returns the smaller angle between two directions. */
function turnBetween(a: number, b: number) {
  return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
}

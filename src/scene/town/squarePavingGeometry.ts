import { BoxGeometry, RingGeometry } from "three";
import {
  PARLIAMENT_FORECOURT,
  SPIRITS_APRON,
  SQUARE_BASINS,
} from "../../layout/centralSquarePlan";
import type { Rect } from "../../layout/Rect";
import { MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import {
  CENTRAL_SQUARE_RADIUS_M,
  MAIN_PATH_WIDTH_M,
} from "../../layout/townDimensions";
import type { Vector } from "../models/modelParts";
import { box, mergeParts, part } from "../models/modelParts";

const BAND_COLOUR = "#d2c19a";
const STONE_COLOUR = "#c4ae86";
const RIM_COLOUR = "#b3a283";
const WATER_COLOUR = "#6fa9bd";

/** Bands of darker paving that mark distances from the House of Spirits across the square. */
const PAVING_BAND_RADII = [44, 62];

const JOINT_WIDTH_M = 0.45;
const LAKE_WALK_HALF_WIDTH_M = 4;
const RIM_WIDTH_M = 0.7;
const RIM_HEIGHT_M = 0.45;
const NORTH = (3 * Math.PI) / 2;

/** The avenues that cross the square's paving: every one but the north avenue, which the parliament closes. */
const PAVED_AVENUE_ANGLES = MAIN_PATH_ANGLES.filter(
  (angle) => Math.abs(angle - NORTH) > 0.01,
);

/**
 * Builds the patterns laid into the square's paving, as one geometry measured from the paving's surface:
 * bands around the centre, a stone ring around the House of Spirits, joint lines that carry the avenues and the walk to the lake across the square,
 * a forecourt before the parliament, and the stone rims of the basins.
 */
export function squarePavingGeometry() {
  const { innerRadius, outerRadius } = SPIRITS_APRON;
  return mergeParts([
    ...PAVING_BAND_RADII.map((radius) =>
      flatRing(radius, radius + 1.2, 0.03, BAND_COLOUR),
    ),
    flatRing(innerRadius, outerRadius, 0.02, STONE_COLOUR),
    ...PAVED_AVENUE_ANGLES.flatMap((angle) =>
      jointPair(angle, MAIN_PATH_WIDTH_M / 2),
    ),
    ...jointPair(Math.PI / 2, LAKE_WALK_HALF_WIDTH_M),
    flatRect(PARLIAMENT_FORECOURT, 0.04, STONE_COLOUR),
    ...SQUARE_BASINS.flatMap(basinRim),
  ]);
}

/** Builds the water in the square's basins, measured from the paving's surface. */
export function squareWaterGeometry() {
  return mergeParts(
    SQUARE_BASINS.map((basin) =>
      box(
        [basin.width, 0.1, basin.depth],
        [basin.x, RIM_HEIGHT_M - 0.2, basin.z],
        WATER_COLOUR,
      ),
    ),
  );
}

function flatRing(inner: number, outer: number, y: number, colour: string) {
  const ring = new RingGeometry(inner, outer, 128).rotateX(-Math.PI / 2);
  return part(ring, colour, [0, y, 0]);
}

function flatRect(rect: Rect, y: number, colour: string) {
  return box([rect.width, 0.02, rect.depth], [rect.x, y, rect.z], colour);
}

/** Returns two joint lines that run out from the stone ring to the square's edge along `angle`, `offset` metres to either side of it. */
function jointPair(angle: number, offset: number) {
  const start = SPIRITS_APRON.outerRadius;
  const length = CENTRAL_SQUARE_RADIUS_M - start;
  return [-offset, offset].map((side) => {
    const line = new BoxGeometry(length, 0.02, JOINT_WIDTH_M)
      .translate(start + length / 2, 0.035, side)
      .rotateY(-angle);
    return part(line, BAND_COLOUR);
  });
}

/** Returns the four sides of a low stone wall around a basin. */
function basinRim(basin: Rect) {
  const { x, z, width, depth } = basin;
  const outerWidth = width + 2 * RIM_WIDTH_M;
  const y = RIM_HEIGHT_M / 2;
  const alongX = [outerWidth, RIM_HEIGHT_M, RIM_WIDTH_M] satisfies Vector;
  const alongZ = [RIM_WIDTH_M, RIM_HEIGHT_M, depth] satisfies Vector;
  const zEdge = (depth + RIM_WIDTH_M) / 2;
  const xEdge = (width + RIM_WIDTH_M) / 2;
  return [
    box(alongX, [x, y, z - zEdge], RIM_COLOUR),
    box(alongX, [x, y, z + zEdge], RIM_COLOUR),
    box(alongZ, [x - xEdge, y, z], RIM_COLOUR),
    box(alongZ, [x + xEdge, y, z], RIM_COLOUR),
  ];
}

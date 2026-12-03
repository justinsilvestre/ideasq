import {
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "./parliamentPlan";
import type { Rect } from "./Rect";
import { HOUSE_OF_SPIRITS_RADIUS_M } from "./townDimensions";

/** Height of the square's paving above the town's datum, in metres. */
export const SQUARE_PAVING_Y = 0.9;

/** A ring of darker stone around the House of Spirits, between these distances from the centre. */
export const SPIRITS_APRON = {
  innerRadius: HOUSE_OF_SPIRITS_RADIUS_M,
  outerRadius: HOUSE_OF_SPIRITS_RADIUS_M + 6,
};

const PORCH_FRONT_Z =
  PARLIAMENT_SITE.z + PARLIAMENT_PORCH.z + PARLIAMENT_PORCH.depth / 2;
const FORECOURT_SOUTH_Z = -SPIRITS_APRON.outerRadius + 2;

/** The paved forecourt that runs from the parliament's porch to the stone ring around the House of Spirits. */
export const PARLIAMENT_FORECOURT = {
  x: 0,
  z: (PORCH_FRONT_Z + FORECOURT_SOUTH_Z) / 2,
  width: PARLIAMENT_PORCH.width + 8,
  depth: FORECOURT_SOUTH_Z - PORCH_FRONT_Z,
} satisfies Rect;

/** How far the parliament's wings reach east and west of its centre line. */
export const PARLIAMENT_HALF_SPAN_M = Math.max(
  ...PARLIAMENT_WINGS.map((wing) => Math.abs(wing.x) + wing.width / 2),
);

/** Two shallow basins of water flank the walk to the lake, on the square's south side. */
export const SQUARE_BASINS = [-9.5, 9.5].map((x) => ({
  x,
  z: 51,
  width: 6,
  depth: 20,
})) satisfies Rect[];

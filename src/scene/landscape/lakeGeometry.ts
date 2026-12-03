import { Color } from "three";
import { SHORE_Z } from "../../layout/siteGeography";
import type { GridVertex } from "./lakeAndRiverGrid";
import { createGridGeometry } from "./lakeAndRiverGrid";
import { lakeBeachWidthAt, lakeShoreZAt } from "./lakeShore";
import {
  BEACH_SAND_COLOUR,
  DEEP_WATER_COLOUR,
  MID_WATER_COLOUR,
  SHALLOW_WATER_COLOUR,
  WET_SAND_COLOUR,
} from "./waterColour";

export const LAKE_HALF_WIDTH_M = 6000;
export const LAKE_FAR_Z = SHORE_Z + 6000;
export const LAKE_SURFACE_Y = 0.3;
const BEACH_Y = 0.15;
const SAMPLE_SPACING_M = 5;
/** How far the sand runs on under the water, so that no gap shows at the waterline. */
const SAND_UNDER_WATER_M = 2;

const shallow = new Color(SHALLOW_WATER_COLOUR);
const mid = new Color(MID_WATER_COLOUR);
const deep = new Color(DEEP_WATER_COLOUR);

/** The lake's colour bands, as distances offshore in metres and the colour there. */
const DEPTH_BANDS: [number, Color][] = [
  [0, shallow],
  [12, shallow.clone().lerp(mid, 0.45)],
  [35, mid],
  [120, mid.clone().lerp(deep, 0.6)],
  [600, deep],
];

/** Builds the lake's surface, from its ragged shore to its far edge, shading from shallow to deep water. */
export function createLakeGeometry() {
  return createGridGeometry(
    shoreXs().map((x) => {
      const shoreZ = lakeShoreZAt(x);
      return [
        ...DEPTH_BANDS.map(([offshore, colour]) =>
          vertexAt(x, shoreZ + offshore, LAKE_SURFACE_Y, colour),
        ),
        vertexAt(x, LAKE_FAR_Z, LAKE_SURFACE_Y, deep),
      ];
    }),
  );
}

/** Builds the sand beach landward of the shore, dry inland and darker at the waterline. */
export function createLakeBeachGeometry() {
  const dry = new Color(BEACH_SAND_COLOUR);
  const wet = new Color(WET_SAND_COLOUR);
  return createGridGeometry(
    shoreXs().map((x) => {
      const shoreZ = lakeShoreZAt(x);
      return [
        vertexAt(x, shoreZ - lakeBeachWidthAt(x), BEACH_Y, dry),
        vertexAt(x, shoreZ + SAND_UNDER_WATER_M, BEACH_Y, wet),
      ];
    }),
  );
}

/** Returns the points along the lake, from west to east, at which the shore is sampled. */
export function shoreXs() {
  const count = (2 * LAKE_HALF_WIDTH_M) / SAMPLE_SPACING_M + 1;
  return Array.from(
    { length: count },
    (_, index) => -LAKE_HALF_WIDTH_M + index * SAMPLE_SPACING_M,
  );
}

function vertexAt(x: number, z: number, y: number, colour: Color) {
  return { position: [x, y, z], colour } satisfies GridVertex;
}

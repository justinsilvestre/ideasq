import { Color } from "three";
import { SHORE_Z } from "../../layout/siteGeography";
import type { GridVertex } from "./lakeAndRiverGrid";
import { createGridGeometry } from "./lakeAndRiverGrid";
import { lakeShoreZAt } from "./lakeShore";
import {
  DEEP_WATER_COLOUR,
  MID_WATER_COLOUR,
  SHALLOW_WATER_COLOUR,
} from "./waterColour";

export const LAKE_HALF_WIDTH_M = 6000;
export const LAKE_FAR_Z = SHORE_Z + 6000;
export const LAKE_SURFACE_Y = 0.3;
const SAMPLE_SPACING_M = 5;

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

/** Returns the colour of the lake's water at a given distance offshore, in metres. */
export function lakeColourAt(offshore: number) {
  const next = DEPTH_BANDS.findIndex(([distance]) => distance > offshore);
  if (next === -1) return deep.clone();
  const [from, fromColour] = DEPTH_BANDS[Math.max(next - 1, 0)]!;
  const [to, toColour] = DEPTH_BANDS[next]!;
  const progress = Math.max((offshore - from) / (to - from), 0);
  return fromColour.clone().lerp(toColour, progress);
}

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

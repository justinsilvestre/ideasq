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

/**
 * The shallow bands near the shore lie due south of it, stretched where the shore runs steeply,
 * so that they keep about the same width measured square to the shore. Bands further out are not stretched.
 */
const SQUARE_TO_SHORE_REACH_M = 35;
/** The stretch stops here, so that the shallow bands stay inside the band beyond them. */
const MOST_STRETCH = 2.5;
/** The shore's steepness is measured over this distance either way, so that its small ripples do not count. */
const SLOPE_SPAN_M = 40;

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
      const stretch = Math.min(shoreSteepnessAt(x), MOST_STRETCH);
      return [
        ...DEPTH_BANDS.map(([offshore, colour]) =>
          vertexAt(
            x,
            shoreZ +
              (offshore <= SQUARE_TO_SHORE_REACH_M
                ? offshore * stretch
                : offshore),
            LAKE_SURFACE_Y,
            colour,
          ),
        ),
        vertexAt(x, LAKE_FAR_Z, LAKE_SURFACE_Y, deep),
      ];
    }),
  );
}

/** Returns how much longer a step due south is than a step square to the shore, at a given distance east. */
function shoreSteepnessAt(x: number) {
  const slope =
    (lakeShoreZAt(x + SLOPE_SPAN_M) - lakeShoreZAt(x - SLOPE_SPAN_M)) /
    (2 * SLOPE_SPAN_M);
  return Math.hypot(slope, 1);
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

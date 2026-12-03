import { Color } from "three";
import { ribbonOutline } from "../../layout/ribbonOutline";
import { unterracedHeightAt } from "../../layout/siteGeography";
import type { GridVertex } from "./lakeAndRiverGrid";
import { createGridGeometry } from "./lakeAndRiverGrid";
import { RIVER_MOUTH_Z, riverCentreLine, riverWidthAt } from "./riverCourse";
import {
  RIVER_SILT_COLOUR,
  RIVERBANK_WATER_COLOUR,
  SHALLOW_WATER_COLOUR,
} from "./waterColour";

const SURFACE_ABOVE_GROUND_M = 1;
/** Where the vertices sit across the river, as shares of its half-width from the centre, from one bank to the other. */
const ACROSS_SHARES = [-1, -0.55, 0.55, 1];
/** How far into the lake the river's silt colour fades into the lake's. */
const MOUTH_FADE_M = 20;

const silt = new Color(RIVER_SILT_COLOUR);
const bank = new Color(RIVERBANK_WATER_COLOUR);
const lake = new Color(SHALLOW_WATER_COLOUR);

/**
 * Builds the river's water surface from the mountains to the lake, following its meanders and changes in width.
 * The silt colour is lighter toward the banks and fades into the lake's colour at the mouth.
 */
export function createRiverGeometry() {
  const centreLine = riverCentreLine();
  const heights = waterSurfaceHeights(centreLine);
  const outline = ribbonOutline(centreLine, 2);
  return createGridGeometry(
    centreLine.map(([x, z], index) => {
      const [leftX, leftZ] = outline[index]!.left;
      const halfWidth = riverWidthAt(z) / 2;
      const fade = Math.min(Math.max((z - RIVER_MOUTH_Z) / MOUTH_FADE_M, 0), 1);
      return ACROSS_SHARES.map((share) => {
        const colour = (Math.abs(share) === 1 ? bank : silt).clone();
        return {
          position: [
            x - share * halfWidth * (leftX - x),
            heights[index]!,
            z - share * halfWidth * (leftZ - z),
          ],
          colour: colour.lerp(lake, fade),
        } satisfies GridVertex;
      });
    }),
  );
}

/**
 * Returns the water's height at each point of a densely sampled line.
 * Each height clears the highest ground within two samples either way, so that terrace steps do not poke through the water.
 */
export function waterSurfaceHeights(points: [number, number][]) {
  const groundHeights = points.map(([x, z]) => unterracedHeightAt(x, z));
  return groundHeights.map(
    (_, index) =>
      Math.max(...groundHeights.slice(Math.max(0, index - 2), index + 3)) +
      SURFACE_ABOVE_GROUND_M,
  );
}

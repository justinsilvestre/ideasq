import { Color } from "three";
import { unterracedHeightAt } from "../../layout/siteGeography";
import type { GridVertex } from "./lakeAndRiverGrid";
import { createGridGeometry } from "./lakeAndRiverGrid";
import { lakeColourAt } from "./lakeGeometry";
import { lakeShoreZAt } from "./lakeShore";
import { riverBankLines } from "./riverBankLines";
import { RIVER_SILT_COLOUR, RIVERBANK_WATER_COLOUR } from "./waterColour";

const SURFACE_ABOVE_GROUND_M = 1;
/** Where the vertices sit across the river, as shares of the way from its centre line to its west bank, or its east bank if negative. */
const ACROSS_SHARES = [-1, -0.8, -0.55, -0.3, 0, 0.3, 0.55, 0.8, 1];
/** The water is silt-coloured in mid-stream out to this share of the way to a bank, and lightens from there to the bank. */
const SILT_SHARE = 0.55;
/** Out in the lake, the river's water turns toward the lake's colour and fades from opaque to clear between these distances offshore, in metres. */
const CLEARING_OFFSHORE_M = [4, 34] as const;

const silt = new Color(RIVER_SILT_COLOUR);
const bank = new Color(RIVERBANK_WATER_COLOUR);

/**
 * Builds the river's water surface from the mountains to the lake, following its meanders and changes in width.
 * The silt colour is lighter toward the banks. Out in the lake the water fades to clear, and it is clear all along its edges there.
 */
export function createRiverGeometry() {
  const { centreLine, west, east, shoreIndex } = riverBankLines();
  const heights = waterSurfaceHeights(centreLine);
  return createGridGeometry(
    centreLine.map(([centreX, centreZ], index) =>
      ACROSS_SHARES.map((share) => {
        const [bankX, bankZ] = (share < 0 ? east : west)[index]!;
        const x = centreX + Math.abs(share) * (bankX - centreX);
        const z = centreZ + Math.abs(share) * (bankZ - centreZ);
        const offshore = z - lakeShoreZAt(x);
        const clearing = smoothstep(...CLEARING_OFFSHORE_M, offshore);
        const isEdgeInLake = Math.abs(share) === 1 && index > shoreIndex;
        return {
          position: [x, heights[index]!, z],
          colour: colourAcross(share).lerp(lakeColourAt(offshore), clearing),
          opacity: isEdgeInLake ? 0 : 1 - clearing,
        } satisfies GridVertex;
      }),
    ),
  );
}

function colourAcross(share: number) {
  return silt.clone().lerp(bank, smoothstep(SILT_SHARE, 1, Math.abs(share)));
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

function smoothstep(from: number, to: number, value: number) {
  const progress = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return progress * progress * (3 - 2 * progress);
}

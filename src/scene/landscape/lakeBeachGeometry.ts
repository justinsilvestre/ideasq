import { Color } from "three";
import type { GridVertex } from "./lakeAndRiverGrid";
import { createGridGeometry } from "./lakeAndRiverGrid";
import { shoreXs } from "./lakeGeometry";
import { RIVER_MOUTH_SHORE_XS } from "./lakePlannedShore";
import { lakeBeachWidthAt, lakeShoreZAt } from "./lakeShore";
import { riverBankLines } from "./riverBankLines";
import { BEACH_SAND_COLOUR, WET_SAND_COLOUR } from "./waterColour";

type PlanPoint = [number, number];
/** A line across the beach, from its inland edge to the water's edge and the direction pointing inland there, with the beach's width. */
type BeachCrossing = { waterside: PlanPoint; inland: PlanPoint; width: number };

const BEACH_Y = 0.15;
/** How far the sand runs on under the water, so that no gap shows at the waterline. */
const SAND_UNDER_WATER_M = 2;
/** The beach narrows to nothing over this share of each river bank's curve at the mouth, counted back from the shore. */
const MOUTH_TAPER_SHARE = 0.85;

const dry = new Color(BEACH_SAND_COLOUR);
const wet = new Color(WET_SAND_COLOUR);

/**
 * Builds the sand beach landward of the shore, dry inland and darker at the waterline.
 * Its width is measured square to the shore, so that it stays even where the shore turns steeply.
 * At the river's mouth the beach turns up each bank of the river, following the bank's curve and narrowing to nothing.
 */
export function createLakeBeachGeometry() {
  const { west, east } = RIVER_MOUTH_SHORE_XS;
  const xs = shoreXs();
  const crossings = [
    ...xs.filter((x) => x <= west).map(shoreCrossingAt),
    ...riverBankCrossings("west").reverse(),
    ...riverBankCrossings("east"),
    ...xs.filter((x) => x >= east).map(shoreCrossingAt),
  ];
  return createGridGeometry(
    crossings.map(({ waterside: [x, z], inland, width }) => {
      const underWater = Math.min(width, SAND_UNDER_WATER_M);
      return [
        vertexAt(x + inland[0] * width, z + inland[1] * width, dry),
        vertexAt(x - inland[0] * underWater, z - inland[1] * underWater, wet),
      ];
    }),
  );
}

function shoreCrossingAt(x: number): BeachCrossing {
  const slope = (lakeShoreZAt(x + 1) - lakeShoreZAt(x - 1)) / 2;
  const length = Math.hypot(slope, 1);
  return {
    waterside: [x, lakeShoreZAt(x)],
    inland: [slope / length, -1 / length],
    width: lakeBeachWidthAt(x),
  };
}

/** Returns crossings of the beach along one river bank's curve at the mouth, running downstream to where the bank joins the shore. */
function riverBankCrossings(side: "west" | "east") {
  const { mouthStartIndex, shoreIndex, ...banks } = riverBankLines();
  const bankLine = banks[side].slice(mouthStartIndex, shoreIndex + 1);
  const fullWidth = lakeBeachWidthAt(RIVER_MOUTH_SHORE_XS[side]);
  return bankLine.map((point, index): BeachCrossing => {
    const before = bankLine[Math.max(index - 1, 0)]!;
    const after = bankLine[Math.min(index + 1, bankLine.length - 1)]!;
    const length = Math.hypot(after[0] - before[0], after[1] - before[1]);
    // Land lies to the right of the west bank as the river flows, and to the left of the east bank.
    const turn = (side === "west" ? 1 : -1) / length;
    const progress = index / (bankLine.length - 1);
    return {
      waterside: point,
      inland: [-(after[1] - before[1]) * turn, (after[0] - before[0]) * turn],
      width: fullWidth * smoothstep((progress - 1) / MOUTH_TAPER_SHARE + 1),
    };
  });
}

function vertexAt(x: number, z: number, colour: Color) {
  return { position: [x, BEACH_Y, z], colour } satisfies GridVertex;
}

function smoothstep(value: number) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return clamped * clamped * (3 - 2 * clamped);
}

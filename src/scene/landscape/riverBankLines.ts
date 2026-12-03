import { ribbonOutline } from "../../layout/ribbonOutline";
import { RIVER_MOUTH_SHORE_XS } from "./lakePlannedShore";
import { lakeShoreZAt } from "./lakeShore";
import {
  denseRiverCentreLine,
  RIVER_MOUTH_Z,
  riverWidthAt,
} from "./riverCourse";

type PlanPoint = [number, number];
type RiverSide = "west" | "east";

/** How far short of the lake, as a distance south, the river's banks begin to curve apart. */
export const RIVER_MOUTH_APPROACH_M = 50;
/** How far each bank's curve keeps to the river's direction at its start, and to the shore's at its end, as a share of its span. */
const CURVE_HOLD_SHARE = 0.45;
/**
 * Each bank joins the shore once the centre line has run this far out into the lake,
 * so that the lines drawn across the river, from bank to bank, never cross one another.
 */
const CENTRE_LEAD_M = 15;
/** Beyond the shore, each edge of the river's water runs this far on along the shore while moving this far out into the lake. */
const SPREAD_ALONG_SHORE_M = 40;
const SPREAD_OFFSHORE_M = 45;

/**
 * Returns the river's densely sampled centre line with the line of each bank beside it, point for point.
 * Upstream of `mouthStartIndex` the banks keep half the river's width from the centre line.
 * From there each bank follows the river's direction, then curves away gradually until it runs along the lake's shore,
 * which it joins at `shoreIndex`, by when the centre line has run a little way into the lake.
 * Beyond that the lines spread out into the lake, as the edges of the water that the river carries into it.
 */
export function riverBankLines() {
  const centreLine = denseRiverCentreLine();
  const mouthStartIndex = centreLine.findIndex(
    ([, z]) => z >= RIVER_MOUTH_Z - RIVER_MOUTH_APPROACH_M,
  );
  const shoreIndex = centreLine.findIndex(
    ([x, z]) => z >= lakeShoreZAt(x) + CENTRE_LEAD_M,
  );
  const outline = ribbonOutline(centreLine, 2);
  const bankLine = (side: RiverSide) => {
    const bankPointAt = (index: number): PlanPoint => {
      const [x, z] = centreLine[index]!;
      // The outline's right edge lies west of the line as the river runs south.
      const { right } = outline[index]!;
      const offset = ((side === "west" ? 1 : -1) * riverWidthAt(z)) / 2;
      return [x + (right[0] - x) * offset, z + (right[1] - z) * offset];
    };
    const curve = mouthCurve(
      bankPointAt(mouthStartIndex),
      directionBetween(
        centreLine[mouthStartIndex - 1]!,
        centreLine[mouthStartIndex + 1]!,
      ),
      side,
    );
    return centreLine.map((_, index) => {
      if (index <= mouthStartIndex) return bankPointAt(index);
      if (index <= shoreIndex)
        return curve(
          (index - mouthStartIndex) / (shoreIndex - mouthStartIndex),
        );
      return spreadPointAt(
        (index - shoreIndex) / (centreLine.length - 1 - shoreIndex),
        side,
      );
    });
  };
  return {
    centreLine,
    mouthStartIndex,
    shoreIndex,
    west: bankLine("west"),
    east: bankLine("east"),
  };
}

/**
 * Returns a bank's curve at the mouth, as a function from progress along it, between 0 and 1, to a point.
 * The curve leaves `start` in the river's direction, `flow`, and arrives at the shore running along it, away from the river.
 */
function mouthCurve(start: PlanPoint, flow: PlanPoint, side: RiverSide) {
  const shoreX = RIVER_MOUTH_SHORE_XS[side];
  const end: PlanPoint = [shoreX, lakeShoreZAt(shoreX)];
  const step = side === "west" ? -1 : 1;
  const alongShore = directionBetween(end, [
    shoreX + step,
    lakeShoreZAt(shoreX + step),
  ]);
  const hold =
    CURVE_HOLD_SHARE * Math.hypot(end[0] - start[0], end[1] - start[1]);
  const controls = [
    start,
    [start[0] + flow[0] * hold, start[1] + flow[1] * hold],
    [end[0] - alongShore[0] * hold, end[1] - alongShore[1] * hold],
    end,
  ] satisfies PlanPoint[];
  return (progress: number) => cubicBezierPoint(controls, progress);
}

/** Returns a point on the edge of the river's water in the lake, which leaves the shore gradually where the bank joined it. */
function spreadPointAt(progress: number, side: RiverSide): PlanPoint {
  const step = side === "west" ? -1 : 1;
  const x = RIVER_MOUTH_SHORE_XS[side] + step * progress * SPREAD_ALONG_SHORE_M;
  return [x, lakeShoreZAt(x) + SPREAD_OFFSHORE_M * progress * progress];
}

function cubicBezierPoint(controls: PlanPoint[], progress: number) {
  const rest = 1 - progress;
  const weights = [
    rest ** 3,
    3 * rest * rest * progress,
    3 * rest * progress * progress,
    progress ** 3,
  ];
  return [0, 1].map((axis) =>
    controls.reduce(
      (sum, control, index) => sum + weights[index]! * control[axis]!,
      0,
    ),
  ) as PlanPoint;
}

function directionBetween(from: PlanPoint, to: PlanPoint): PlanPoint {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  return [(to[0] - from[0]) / length, (to[1] - from[1]) / length];
}

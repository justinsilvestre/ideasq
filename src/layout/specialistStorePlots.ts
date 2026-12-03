import { PLOT_ROWS, rowPlotSize } from "./plotRows";
import type { Plot } from "./sectorPlots";
import { ALL_PLOTS } from "./sectorPlots";
import { fewestStoresWithinWalk } from "./specialistStoreCount";
import { LONGEST_WALK_M, TOWN_RADIUS_M } from "./townDimensions";

/** Specialist stores take plots in the second row, which backs onto the ring boulevard and its tram. */
const STORE_ROW = 1;

/** The first store stands beside the avenue that carries the tram to the depot. */
const FIRST_STORE_ANGLE = Math.PI / 4;

const storeRow = PLOT_ROWS[STORE_ROW] ?? { innerRadius: 0, isTurned: false };

export const STORE_RING_RADIUS_M =
  storeRow.innerRadius + rowPlotSize(storeRow).radial / 2;

/** The fewest stores that keep every home within the plan's longest walk of one. */
export const STORE_COUNT = fewestStoresWithinWalk(
  LONGEST_WALK_M,
  STORE_RING_RADIUS_M,
  TOWN_RADIUS_M,
);

/** Returns, for each of `count` directions spaced evenly from `firstAngle`, the plot standing nearest to it. */
export function plotsNearestEvenAngles(
  plots: Plot[],
  count: number,
  firstAngle: number,
) {
  return Array.from({ length: count }, (_, index) => {
    const target = firstAngle + (index / count) * 2 * Math.PI;
    return plots.reduce((nearest, plot) =>
      turnBetween(plot.angle, target) < turnBetween(nearest.angle, target)
        ? plot
        : nearest,
    );
  });
}

/** Returns the smaller angle between two directions. */
function turnBetween(a: number, b: number) {
  return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
}

export const SPECIALIST_STORE_PLOTS = plotsNearestEvenAngles(
  ALL_PLOTS.filter((plot) => plot.row === STORE_ROW),
  STORE_COUNT,
  FIRST_STORE_ANGLE,
);

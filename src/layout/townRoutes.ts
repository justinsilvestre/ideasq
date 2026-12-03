import { PLOT_ROWS, rowOuterRadius, rowPlotSize } from "./plotRows";
import { siteAt } from "./polarPlacement";
import { ALL_PLOTS } from "./sectorPlots";
import { GATHERING_GROUND } from "./townPlacements";
import { CIVIC_RING, HOUSE_GROUP_INNER_LIMIT_M } from "./townDimensions";

/** How far beyond the town edge each avenue runs, to its spaceship. */
export const AVENUE_OVERRUN_M = 30;

/** Width of the path along each greenway. */
export const GREENWAY_PATH_WIDTH_M = 3;

/** Width of the path around the town's edge. */
export const EDGE_PATH_WIDTH_M = 3;

const SOUTH = Math.PI / 2;

/** The lanes that follow an arc: around the town-wide buildings, and behind the first and third rows of plots. */
export const RING_LANE_INNER_RADII = [
  CIVIC_RING.outerRadius,
  rowOuterRadius(PLOT_ROWS[0]!),
  rowOuterRadius(PLOT_ROWS[2]!),
];

/** Returns where a greenway's path starts: the path to the lake at the back of the gathering ground, the others where the house groups begin. */
export function greenwayPathStart(angle: number) {
  return Math.abs(angle - SOUTH) < 0.01
    ? GATHERING_GROUND.outerRadius
    : HOUSE_GROUP_INNER_LIMIT_M;
}

/**
 * For each row, the lanes between neighbouring plots, by which delivery vans reach every house group.
 * Each lane runs outward from the centre, as long as the plots are deep.
 */
export const ROW_LANES = PLOT_ROWS.map((row, rowIndex) => {
  const { radial } = rowPlotSize(row);
  const plots = ALL_PLOTS.filter((plot) => plot.row === rowIndex);
  const sites = plots.flatMap((plot) =>
    plots
      .filter((o) => o.sector === plot.sector && o.index === plot.index + 1)
      .map((next) =>
        siteAt((plot.angle + next.angle) / 2, row.innerRadius + radial / 2),
      ),
  );
  return { radial, sites };
});

import { HOUSE_GROUP_PLOT } from "./houseGroupPlan";
import { LANE_WIDTH_M } from "./townDimensions";

/**
 * A row of house-group plots following an arc around the town centre, within one neighbourhood.
 * A turned plot has its long, street-facing side along a radius, and faces a lane between two plots of the row.
 */
export type PlotRow = {
  innerRadius: number;
  isTurned: boolean;
  count: number;
  /** How far the first plot keeps from the middle of the avenue on the neighbourhood's edge. */
  avenueSetback: number;
};

/**
 * The rows of every neighbourhood, innermost first.
 * The second and third rows stand either side of the ring boulevard.
 */
export const PLOT_ROWS = [
  { innerRadius: 188, isTurned: true, count: 2, avenueSetback: 6 },
  { innerRadius: 255.5, isTurned: false, count: 2, avenueSetback: 9 },
  { innerRadius: 339, isTurned: true, count: 3, avenueSetback: 9 },
  { innerRadius: 406.3, isTurned: true, count: 4, avenueSetback: 9 },
] satisfies PlotRow[];

/** Returns a row's plot size: `across` along the arc and `radial` away from the centre. */
export function rowPlotSize(row: Pick<PlotRow, "isTurned">) {
  const { width, depth } = HOUSE_GROUP_PLOT;
  return row.isTurned
    ? { across: depth, radial: width }
    : { across: width, radial: depth };
}

/**
 * Returns the angle between a line from the town centre and the middle of a plot beside it,
 * when the plot's nearer inner corner keeps `clearance` metres from the line.
 */
export function angleFromLineToPlot(
  innerRadius: number,
  across: number,
  clearance: number,
) {
  return (
    Math.asin(clearance / Math.hypot(innerRadius, across / 2)) +
    Math.atan(across / 2 / innerRadius)
  );
}

/** Returns the angle of each plot in a row, measured from the avenue, with a lane between neighbours. */
export function rowPlotAngles(row: PlotRow) {
  const { across } = rowPlotSize(row);
  const { innerRadius, avenueSetback } = row;
  const first = angleFromLineToPlot(innerRadius, across, avenueSetback);
  const pitch = 2 * angleFromLineToPlot(innerRadius, across, LANE_WIDTH_M / 2);
  return Array.from({ length: row.count }, (_, index) => first + index * pitch);
}

/**
 * Returns how far a row's last plot keeps from the middle of the greenway on the far edge of a neighbourhood
 * spanning `sectorAngle`. The room a row does not need is left to the greenway.
 */
export function greenwaySetback(row: PlotRow, sectorAngle: number) {
  const { across } = rowPlotSize(row);
  const lastAngle = rowPlotAngles(row).at(-1) ?? 0;
  const cornerAngle =
    sectorAngle - lastAngle - Math.atan(across / 2 / row.innerRadius);
  return Math.hypot(row.innerRadius, across / 2) * Math.sin(cornerAngle);
}

/** Returns how far a row's outer corners reach from the town centre. */
export function rowOuterRadius(row: PlotRow) {
  const { across, radial } = rowPlotSize(row);
  return Math.hypot(row.innerRadius + radial, across / 2);
}

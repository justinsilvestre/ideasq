import {
  PLOT_ROWS,
  rowOuterRadius,
  rowPlotAngles,
  rowPlotSize,
} from "../layout/plotRows";
import { greenwayDirection, SECTOR_ANGLE } from "../layout/sectorPlots";
import { SECTOR_START_ANGLE } from "../layout/townDimensions";

export type ResidualParkKind = "avenueVerge" | "greenway" | "plotGap";

/**
 * Names the strip of park left at a point among the rows of plots:
 * a verge between an avenue and the first plot of a row, the greenway beyond a row's last plot,
 * or a gap between two plots of the same row, which widens away from the centre because the plots are rectangles set on an arc.
 * Ground outside every row counts toward whichever boundary is nearer.
 */
export function residualParkKindAt(point: {
  x: number;
  z: number;
}): ResidualParkKind {
  const direction = Math.atan2(point.z, point.x);
  const radius = Math.hypot(point.x, point.z);
  const fromAvenue = angleFromAvenue(direction);
  const row = PLOT_ROWS.find(
    (candidate) =>
      radius >= candidate.innerRadius && radius <= rowOuterRadius(candidate),
  );
  if (!row) return fromAvenue < SECTOR_ANGLE / 2 ? "avenueVerge" : "greenway";
  const halfPlot = Math.atan(rowPlotSize(row).across / 2 / radius);
  const angles = rowPlotAngles(row);
  if (fromAvenue < (angles[0] ?? 0) - halfPlot) return "avenueVerge";
  if (fromAvenue > (angles.at(-1) ?? 0) + halfPlot) return "greenway";
  return "plotGap";
}

/** Returns the angle between a direction and the avenue on the edge of the neighbourhood it points into. */
function angleFromAvenue(direction: number) {
  const fullTurn = 2 * Math.PI;
  const intoSectors =
    (((direction - SECTOR_START_ANGLE) % fullTurn) + fullTurn) % fullTurn;
  const sector = Math.floor(intoSectors / SECTOR_ANGLE);
  const fromStart = intoSectors - sector * SECTOR_ANGLE;
  return greenwayDirection(sector) === 1 ? fromStart : SECTOR_ANGLE - fromStart;
}

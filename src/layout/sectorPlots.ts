import { PLOT_ROWS, rowPlotAngles, rowPlotSize } from "./plotRows";
import type { PlotRow } from "./plotRows";
import type { Site } from "./polarPlacement";
import { pointAtAngle, rotationFacingCentre } from "./polarPlacement";
import { hasAvenueAtStart } from "./radialRoutes";
import { NEIGHBOURHOOD_COUNT, SECTOR_START_ANGLE } from "./townDimensions";

export const SECTOR_ANGLE = (2 * Math.PI) / NEIGHBOURHOOD_COUNT;

/** A 60 × 50 m plot: `row` and `index` count outward from the centre and away from the avenue. */
export type Plot = {
  sector: number;
  row: number;
  index: number;
  angle: number;
  site: Site;
};

/** Returns the angle at which neighbourhood `sector` begins, measured from east toward south. */
export function sectorStartAngle(sector: number) {
  return SECTOR_START_ANGLE + sector * SECTOR_ANGLE;
}

/** Returns 1 when the greenway of neighbourhood `sector` lies toward larger angles than its avenue, and -1 otherwise. */
export function greenwayDirection(sector: number): 1 | -1 {
  return hasAvenueAtStart(sector) ? 1 : -1;
}

/**
 * Returns the plots of one neighbourhood. Each row starts beside the avenue,
 * so that neighbourhoods either side of an avenue mirror each other.
 */
export function sectorPlots(sector: number): Plot[] {
  const direction = greenwayDirection(sector);
  const avenueAngle =
    sectorStartAngle(sector) + (direction === 1 ? 0 : SECTOR_ANGLE);
  return PLOT_ROWS.flatMap((plotRow, row) =>
    rowPlotAngles(plotRow).map((fromAvenue, index) => {
      const angle = avenueAngle + direction * fromAvenue;
      const facing = index % 2 === 0 ? direction : -direction;
      return {
        sector,
        row,
        index,
        angle,
        site: plotSite(plotRow, angle, facing),
      };
    }),
  );
}

/**
 * Returns where a plot stands. An unturned plot faces the town centre.
 * A turned plot faces along the arc, toward larger angles when `facing` is 1.
 */
function plotSite(row: PlotRow, angle: number, facing: number): Site {
  const radius = row.innerRadius + rowPlotSize(row).radial / 2;
  const quarterTurns = row.isTurned ? facing : 0;
  return {
    ...pointAtAngle(angle, radius),
    rotation: rotationFacingCentre(angle) + (quarterTurns * Math.PI) / 2,
  };
}

export const ALL_PLOTS = Array.from(
  { length: NEIGHBOURHOOD_COUNT },
  (_, sector) => sectorPlots(sector),
).flat();

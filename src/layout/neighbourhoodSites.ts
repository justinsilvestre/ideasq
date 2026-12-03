import { pickSpread } from "./pickSpread";
import type { Plot } from "./sectorPlots";
import {
  ALL_PLOTS,
  greenwayDirection,
  SECTOR_ANGLE,
  sectorStartAngle,
} from "./sectorPlots";
import { SPECIALIST_STORE_PLOTS } from "./specialistStorePlots";
import { HOUSE_GROUP_COUNT, NEIGHBOURHOOD_COUNT } from "./townDimensions";

export type PlotUse = "houseGroup" | "specialistStore" | "pocketGreen";

/** A neighbourhood's pocket green takes the middle plot of the third row, behind the neighbourhood centre. */
const POCKET_GREEN = { row: 2, index: 1 };

const SECTORS = Array.from(
  { length: NEIGHBOURHOOD_COUNT },
  (_, index) => index,
);

const STORE_SECTORS = SPECIALIST_STORE_PLOTS.map((plot) => plot.sector);

/** Plots that neither house groups nor stores need become pocket greens, in neighbourhoods without a store. */
const POCKET_GREEN_SECTORS = pickSpread(
  SECTORS.filter((sector) => !STORE_SECTORS.includes(sector)),
  ALL_PLOTS.length - HOUSE_GROUP_COUNT - SPECIALIST_STORE_PLOTS.length,
);

function useOf(plot: Plot): PlotUse {
  if (SPECIALIST_STORE_PLOTS.includes(plot)) return "specialistStore";
  const isPocketGreen =
    POCKET_GREEN_SECTORS.includes(plot.sector) &&
    plot.row === POCKET_GREEN.row &&
    plot.index === POCKET_GREEN.index;
  return isPocketGreen ? "pocketGreen" : "houseGroup";
}

/**
 * Each neighbourhood: the direction of its middle line, where its tram stop and centre stand on the ring boulevard,
 * and its plots with their uses. Every neighbourhood has ten or eleven house groups.
 */
export const NEIGHBOURHOODS = SECTORS.map((sector) => ({
  sector,
  bisector: sectorStartAngle(sector) + SECTOR_ANGLE / 2,
  greenwayDirection: greenwayDirection(sector),
  plots: ALL_PLOTS.filter((plot) => plot.sector === sector).map((plot) => ({
    ...plot,
    use: useOf(plot),
  })),
}));

/** Returns every plot in the town with the given use. */
export function plotsOfUse(use: PlotUse) {
  return NEIGHBOURHOODS.flatMap((neighbourhood) =>
    neighbourhood.plots.filter((plot) => plot.use === use),
  );
}

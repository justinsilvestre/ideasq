import { useMemo } from "react";
import { PLOT_ROWS, rowPlotSize } from "../../layout/plotRows";
import { siteAt } from "../../layout/polarPlacement";
import { ALL_PLOTS } from "../../layout/sectorPlots";
import { LANE_WIDTH_M } from "../../layout/townDimensions";
import { flatPlane } from "./flatPlane";
import { LANE_COLOUR } from "./groundColours";
import { Instances } from "./InstancedBuildings";

/** For each row, the lanes between neighbouring plots: each runs outward from the centre, as long as the plots are deep. */
const ROW_LANES = PLOT_ROWS.map((row, rowIndex) => {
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

/** Draws the lanes between the plots of each row, by which delivery vans reach every house group. */
export function Lanes() {
  const geometries = useMemo(
    () => ROW_LANES.map(({ radial }) => flatPlane(LANE_WIDTH_M, radial)),
    [],
  );
  return ROW_LANES.map(({ sites }, index) => (
    <Instances key={index} geometry={geometries[index]!} sites={sites} y={0.7}>
      <meshStandardMaterial color={LANE_COLOUR} />
    </Instances>
  ));
}

import { describe, expect, it } from "vitest";
import { footprintCorners } from "./footprintCorners";
import { HOUSE_GROUP_PLOT } from "./houseGroupPlan";
import { placeInSite } from "./polarPlacement";
import { ALL_PLOTS, sectorPlots } from "./sectorPlots";
import { LANE_WIDTH_M } from "./townDimensions";

const cornersOf = (plot: (typeof ALL_PLOTS)[number]) =>
  footprintCorners(HOUSE_GROUP_PLOT, plot.site);

/** Returns the smallest distance between the corners of two plots. */
function cornerGap(
  a: (typeof ALL_PLOTS)[number],
  b: (typeof ALL_PLOTS)[number],
) {
  return Math.min(
    ...cornersOf(a).flatMap((p) =>
      cornersOf(b).map((q) => Math.hypot(p.x - q.x, p.z - q.z)),
    ),
  );
}

function distanceBetween(points: { x: number; z: number }[]) {
  const [p, q] = points;
  return Math.hypot(p!.x - q!.x, p!.z - q!.z);
}

const NEIGHBOUR_GAPS = ALL_PLOTS.flatMap((plot) =>
  ALL_PLOTS.filter(
    (other) =>
      other.sector === plot.sector &&
      other.row === plot.row &&
      other.index === plot.index + 1,
  ).map((other) => cornerGap(plot, other)),
);

describe("sectorPlots", () => {
  it("fits eleven plots in a neighbourhood", () => {
    expect(sectorPlots(0)).toHaveLength(11);
  });

  it("mirrors the neighbourhoods either side of an avenue", () => {
    const [even, odd] = [sectorPlots(0)[0]!, sectorPlots(1)[0]!];
    expect(even.angle + odd.angle).toBeCloseTo((2 * 54 * Math.PI) / 180);
  });

  it("turns the plots of a turned row to face each other across a lane", () => {
    const [a, b] = sectorPlots(0);
    const fronts = [a!, b!].map(({ site }) =>
      placeInSite({ x: 0, z: 25 }, site),
    );
    const backs = [a!, b!].map(({ site }) =>
      placeInSite({ x: 0, z: -25 }, site),
    );
    expect(distanceBetween(fronts)).toBeLessThan(distanceBetween(backs));
  });
});

describe("ALL_PLOTS", () => {
  it("leaves a lane between neighbouring plots in a row", () => {
    expect(Math.min(...NEIGHBOUR_GAPS)).toBeGreaterThanOrEqual(
      LANE_WIDTH_M - 0.01,
    );
  });
});

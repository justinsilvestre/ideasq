import { describe, expect, it } from "vitest";
import { distanceFromRadialLine, footprintCorners } from "./footprintCorners";
import { HOUSE_GROUP_PLOT } from "./houseGroupPlan";
import { NEIGHBOURHOODS, plotsOfUse } from "./neighbourhoodSites";
import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "./radialRoutes";
import { ALL_PLOTS } from "./sectorPlots";
import {
  farthestWalkAcrossGap,
  widestGapBetween,
} from "./specialistStoreCount";
import { STORE_COUNT, STORE_RING_RADIUS_M } from "./specialistStorePlots";
import {
  HOUSE_GROUP_COUNT,
  HOUSE_GROUP_INNER_LIMIT_M,
  LANE_WIDTH_M,
  LONGEST_WALK_M,
  MAIN_PATH_WIDTH_M,
  NEIGHBOURHOOD_COUNT,
  TOWN_RADIUS_M,
} from "./townDimensions";

const CORNERS = ALL_PLOTS.flatMap((plot) =>
  footprintCorners(HOUSE_GROUP_PLOT, plot.site),
);
const CORNER_RADII = CORNERS.map(({ x, z }) => Math.hypot(x, z));

const clearanceFrom = (angles: number[]) =>
  Math.min(
    ...CORNERS.flatMap((corner) =>
      angles.map((angle) => distanceFromRadialLine(corner, angle)),
    ),
  );

const houseGroupCounts = NEIGHBOURHOODS.map(
  ({ plots }) => plots.filter(({ use }) => use === "houseGroup").length,
);

describe("NEIGHBOURHOODS", () => {
  it("lays out one per sector", () => {
    expect(NEIGHBOURHOODS).toHaveLength(NEIGHBOURHOOD_COUNT);
  });

  it("houses every house group the town needs", () => {
    expect(plotsOfUse("houseGroup")).toHaveLength(HOUSE_GROUP_COUNT);
  });

  it("gives every neighbourhood at least ten house groups", () => {
    expect(Math.min(...houseGroupCounts)).toBe(10);
  });

  it("gives no neighbourhood more than eleven house groups", () => {
    expect(Math.max(...houseGroupCounts)).toBe(11);
  });

  it("keeps every plot beyond the town-wide buildings", () => {
    expect(Math.min(...CORNER_RADII)).toBeGreaterThanOrEqual(
      HOUSE_GROUP_INNER_LIMIT_M,
    );
  });

  it("keeps every plot within the town", () => {
    expect(Math.max(...CORNER_RADII)).toBeLessThan(TOWN_RADIUS_M);
  });

  it("keeps every plot clear of the avenues", () => {
    expect(clearanceFrom(MAIN_PATH_ANGLES)).toBeGreaterThanOrEqual(
      MAIN_PATH_WIDTH_M / 2 + 0.99,
    );
  });

  it("leaves at least a lane's width along every greenway", () => {
    expect(clearanceFrom(GREENWAY_ANGLES)).toBeGreaterThanOrEqual(
      LANE_WIDTH_M - 0.01,
    );
  });
});

describe("the specialist stores", () => {
  const stores = plotsOfUse("specialistStore");

  it("number the fewest that keep every home within the longest walk", () => {
    expect(stores).toHaveLength(STORE_COUNT);
  });

  it("stand in different neighbourhoods", () => {
    expect(new Set(stores.map(({ sector }) => sector)).size).toBe(STORE_COUNT);
  });

  it("keep every home within the plan's longest walk of one", () => {
    const widestGap = widestGapBetween(stores.map(({ angle }) => angle));
    expect(
      farthestWalkAcrossGap(widestGap, STORE_RING_RADIUS_M, TOWN_RADIUS_M),
    ).toBeLessThanOrEqual(LONGEST_WALK_M);
  });
});

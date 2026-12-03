import { describe, expect, it } from "vitest";
import {
  angleFromLineToPlot,
  greenwaySetback,
  PLOT_ROWS,
  rowOuterRadius,
  rowPlotAngles,
  rowPlotSize,
} from "./plotRows";
import { RING_BOULEVARD } from "./ringBoulevard";
import {
  HOUSE_GROUP_INNER_LIMIT_M,
  LANE_WIDTH_M,
  TOWN_RADIUS_M,
} from "./townDimensions";

const TENTH_OF_A_TURN = (2 * Math.PI) / 10;
const [first, second, third, fourth] = PLOT_ROWS;

describe("rowPlotSize", () => {
  it("lays a turned plot's long side along a radius", () => {
    expect(rowPlotSize({ isTurned: true })).toEqual({ across: 50, radial: 60 });
  });

  it("lays an unturned plot's long side along the arc", () => {
    expect(rowPlotSize({ isTurned: false })).toEqual({
      across: 60,
      radial: 50,
    });
  });
});

describe("angleFromLineToPlot", () => {
  it("leaves the clearance between the line and the plot's inner corner", () => {
    const angle = angleFromLineToPlot(200, 50, 6);
    expect(200 * Math.sin(angle) - 25 * Math.cos(angle)).toBeCloseTo(6);
  });
});

describe("rowPlotAngles", () => {
  it("returns an angle for every plot in the row", () => {
    expect(rowPlotAngles(fourth!)).toHaveLength(4);
  });

  it("leaves a lane between the inner corners of neighbouring plots", () => {
    const [a = 0, b = 0] = rowPlotAngles(first!);
    const halfTurn = (b - a) / 2;
    const gap = 2 * (188 * Math.sin(halfTurn) - 25 * Math.cos(halfTurn));
    expect(gap).toBeCloseTo(LANE_WIDTH_M);
  });
});

describe("greenwaySetback", () => {
  it("leaves the unused room of a row to the greenway", () => {
    expect(greenwaySetback(third!, TENTH_OF_A_TURN)).toBeGreaterThan(30);
  });
});

describe("PLOT_ROWS", () => {
  it("keeps every row's last plot at least half a lane from the greenway's middle", () => {
    const setbacks = PLOT_ROWS.map((row) =>
      greenwaySetback(row, TENTH_OF_A_TURN),
    );
    expect(Math.min(...setbacks)).toBeGreaterThanOrEqual(LANE_WIDTH_M);
  });

  it("starts beyond the town-wide buildings", () => {
    expect(first!.innerRadius).toBeGreaterThanOrEqual(
      HOUSE_GROUP_INNER_LIMIT_M,
    );
  });

  it("leaves a lane between the first and second rows", () => {
    expect(second!.innerRadius - rowOuterRadius(first!)).toBeGreaterThanOrEqual(
      LANE_WIDTH_M,
    );
  });

  it("keeps the second row inside the ring boulevard", () => {
    expect(rowOuterRadius(second!)).toBeLessThanOrEqual(
      RING_BOULEVARD.innerRadius,
    );
  });

  it("starts the third row outside the ring boulevard", () => {
    expect(third!.innerRadius).toBeGreaterThanOrEqual(
      RING_BOULEVARD.outerRadius,
    );
  });

  it("leaves a lane between the third and fourth rows", () => {
    expect(fourth!.innerRadius - rowOuterRadius(third!)).toBeGreaterThanOrEqual(
      LANE_WIDTH_M,
    );
  });

  it("stays within the town", () => {
    expect(rowOuterRadius(fourth!)).toBeLessThan(TOWN_RADIUS_M);
  });
});

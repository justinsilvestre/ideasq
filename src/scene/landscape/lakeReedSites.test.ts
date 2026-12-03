import { describe, expect, it } from "vitest";
import { RIVER_DELTA_TIP_X } from "./lakePlannedShore";
import { lakeReedSites } from "./lakeReedSites";
import { lakeShoreZAt, PLANNED_SHORE_X_RANGE } from "./lakeShore";

describe("lakeReedSites", () => {
  it("places fewer than 600 clumps", () => {
    expect(lakeReedSites().length).toBeLessThan(600);
  });

  it("places at least 300 clumps", () => {
    expect(lakeReedSites().length).toBeGreaterThanOrEqual(300);
  });

  it("gathers the clumps in dense runs, mostly within 10 m of each other", () => {
    const xs = lakeReedSites()
      .map(({ x }) => x)
      .sort((a, b) => a - b);
    const gaps = xs.slice(1).map((x, index) => x - xs[index]!);
    const closeGaps = gaps.filter((gap) => gap <= 10).length;
    expect(closeGaps / gaps.length).toBeGreaterThan(0.9);
  });

  it("keeps the shore in front of the town clear, apart from the delta's flanks", () => {
    const [west, east] = PLANNED_SHORE_X_RANGE;
    const townClumps = lakeReedSites().filter(
      ({ x }) => x >= west && x <= east,
    );
    expect(townClumps.every(({ x }) => x > 540 && x < 900)).toBe(true);
  });

  it("keeps clear of the river's mouth", () => {
    expect(
      lakeReedSites().some(({ x }) => Math.abs(x - RIVER_DELTA_TIP_X) < 50),
    ).toBe(false);
  });

  it("keeps every clump within a few metres of the shore", () => {
    const distances = lakeReedSites().map(({ x, z }) =>
      Math.abs(z - lakeShoreZAt(x)),
    );
    expect(Math.max(...distances)).toBeLessThanOrEqual(6);
  });

  it("places the same clumps on every call", () => {
    expect(lakeReedSites()).toEqual(lakeReedSites());
  });
});

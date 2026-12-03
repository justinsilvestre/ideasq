import { describe, expect, it } from "vitest";
import { MOUNTAIN_FOOT_Z, terrainHeightAt } from "../../layout/siteGeography";
import { createRiverGeometry, waterSurfaceHeights } from "./riverGeometry";

describe("waterSurfaceHeights", () => {
  it("sets the water 1 m above level ground", () => {
    expect(waterSurfaceHeights([[620, 0]])).toEqual([1]);
  });

  it("clears the highest ground among neighbouring points", () => {
    const upstream: [number, number] = [900, -2000];
    const downstream: [number, number] = [900, MOUNTAIN_FOOT_Z];
    expect(waterSurfaceHeights([upstream, downstream])[1]).toBe(
      terrainHeightAt(...upstream) + 1,
    );
  });
});

describe("createRiverGeometry", () => {
  it("places two vertices across the river at each sample point", () => {
    expect(createRiverGeometry(30).attributes.position!.count % 2).toBe(0);
  });
});

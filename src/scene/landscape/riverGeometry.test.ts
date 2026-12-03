import { describe, expect, it } from "vitest";
import {
  MOUNTAIN_FOOT_Z,
  unterracedHeightAt,
} from "../../layout/siteGeography";
import { denseRiverCentreLine, riverWidthAt } from "./riverCourse";
import { createRiverGeometry, waterSurfaceHeights } from "./riverGeometry";

describe("waterSurfaceHeights", () => {
  it("sets the water 1 m above level ground", () => {
    expect(waterSurfaceHeights([[620, 0]])).toEqual([1]);
  });

  it("clears the highest ground among neighbouring points", () => {
    const upstream: [number, number] = [900, -2000];
    const downstream: [number, number] = [900, MOUNTAIN_FOOT_Z];
    expect(waterSurfaceHeights([upstream, downstream])[1]).toBe(
      unterracedHeightAt(...upstream) + 1,
    );
  });
});

describe("createRiverGeometry", () => {
  it("places nine vertices across the river at each point of its densely sampled centre line", () => {
    expect(createRiverGeometry().attributes.position!.count).toBe(
      9 * denseRiverCentreLine().length,
    );
  });

  it("faces up", () => {
    expect(createRiverGeometry().attributes.normal!.getY(0)).toBeGreaterThan(
      0.5,
    );
  });

  it("spans the river's width at its source", () => {
    const positions = createRiverGeometry().attributes.position!;
    const width = Math.hypot(
      positions.getX(8) - positions.getX(0),
      positions.getZ(8) - positions.getZ(0),
    );
    expect(width).toBeCloseTo(riverWidthAt(denseRiverCentreLine()[0]![1]), 3);
  });

  it("is lighter at the banks than in mid-stream", () => {
    const colours = createRiverGeometry().attributes.color!;
    expect(colours.getX(0)).toBeGreaterThan(colours.getX(4));
  });
});

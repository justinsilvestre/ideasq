import { describe, expect, it } from "vitest";
import {
  farthestWalkAcrossGap,
  farthestWalkToNearestStore,
  fewestStoresWithinWalk,
  widestGapBetween,
} from "./specialistStoreCount";

describe("farthestWalkAcrossGap", () => {
  it("is the distance from the ring to the town edge when the two stores coincide", () => {
    expect(farthestWalkAcrossGap(0, 162, 470)).toBeCloseTo(308);
  });

  it("reaches across the centre when the gap is the whole circle", () => {
    expect(farthestWalkAcrossGap(2 * Math.PI, 162, 470)).toBeCloseTo(632);
  });
});

describe("widestGapBetween", () => {
  it("finds the widest gap between neighbouring directions", () => {
    expect(widestGapBetween([0, 1, 3])).toBeCloseTo(2 * Math.PI - 3);
  });

  it("ignores the order the directions are given in", () => {
    expect(widestGapBetween([4, 0, 1])).toBeCloseTo(3);
  });
});

describe("farthestWalkToNearestStore", () => {
  it("is the town radius when a single store stands at the centre", () => {
    expect(farthestWalkToNearestStore(1, 0, 470)).toBeCloseTo(470);
  });

  it("reaches to the town edge halfway between two neighbouring stores", () => {
    const halfway = Math.PI / 3;
    expect(farthestWalkToNearestStore(3, 162, 470)).toBeCloseTo(
      Math.hypot(470 * Math.cos(halfway) - 162, 470 * Math.sin(halfway)),
    );
  });
});

describe("fewestStoresWithinWalk", () => {
  it("returns three stores on the ring road for the plan's 470 m walk", () => {
    expect(fewestStoresWithinWalk(470, 162, 470)).toBe(3);
  });

  it("needs more stores for a shorter walk", () => {
    expect(fewestStoresWithinWalk(400, 162, 470)).toBe(4);
  });
});

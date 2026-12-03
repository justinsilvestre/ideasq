import { describe, expect, it } from "vitest";
import { sectorBoundaryAngles } from "./sectorBoundaryAngles";

describe("sectorBoundaryAngles", () => {
  it("returns one boundary per sector", () => {
    expect(sectorBoundaryAngles(7)).toHaveLength(7);
  });

  it("starts at zero", () => {
    expect(sectorBoundaryAngles(7)[0]).toBe(0);
  });

  it("spaces boundaries evenly around the circle", () => {
    expect(sectorBoundaryAngles(4)).toEqual([
      0,
      Math.PI / 2,
      Math.PI,
      (3 * Math.PI) / 2,
    ]);
  });
});

describe("sectorBoundaryAngles with a start angle", () => {
  it("turns every boundary by that angle", () => {
    expect(sectorBoundaryAngles(2, 1)).toEqual([1, 1 + Math.PI]);
  });
});

import { describe, expect, it } from "vitest";
import {
  distanceFromRadialLine,
  footprintCorners,
  isInsideFootprint,
} from "./footprintCorners";

describe("footprintCorners", () => {
  it("returns the corners of an unturned rectangle around its site", () => {
    const corners = footprintCorners(
      { width: 4, depth: 2 },
      { x: 10, z: 0, rotation: 0 },
    );
    expect(corners.map(({ x, z }) => [x, z])).toEqual([
      [8, -1],
      [12, -1],
      [12, 1],
      [8, 1],
    ]);
  });
});

describe("distanceFromRadialLine", () => {
  it("measures square to the line", () => {
    expect(distanceFromRadialLine({ x: 50, z: 3 }, 0)).toBeCloseTo(3);
  });

  it("measures to the centre for points behind it", () => {
    expect(distanceFromRadialLine({ x: -3, z: 4 }, 0)).toBe(5);
  });
});

describe("isInsideFootprint", () => {
  const site = { x: 10, z: 0, rotation: Math.PI / 2 };
  const shape = { width: 20, depth: 4 };

  it("finds a point along the turned rectangle's length", () => {
    expect(isInsideFootprint({ x: 10, z: 9 }, shape, site)).toBe(true);
  });

  it("rejects a point beyond the turned rectangle's depth", () => {
    expect(isInsideFootprint({ x: 13, z: 0 }, shape, site)).toBe(false);
  });

  it("accepts a point within the margin", () => {
    expect(isInsideFootprint({ x: 13, z: 0 }, shape, site, 2)).toBe(true);
  });
});

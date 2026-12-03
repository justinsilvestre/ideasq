import { describe, expect, it } from "vitest";
import {
  MOUNTAIN_FOOT_Z,
  TERRACE_STEP_M,
  riverXAt,
  terrainHeightAt,
} from "./siteGeography";

describe("riverXAt", () => {
  it("follows the river's course between its bends", () => {
    expect(riverXAt(-275)).toBe(650);
  });

  it("holds the last bend's position beyond the river's ends", () => {
    expect(riverXAt(10_000)).toBe(700);
  });
});

describe("terrainHeightAt", () => {
  it("is level where the town stands", () => {
    expect(terrainHeightAt(0, 0)).toBe(0);
  });

  it("rises north of the mountains' foot", () => {
    expect(terrainHeightAt(-1500, MOUNTAIN_FOOT_Z - 2000)).toBeGreaterThan(300);
  });

  describe("on the lower slopes", () => {
    it("steps up in terraces", () => {
      const height = terrainHeightAt(-1500, MOUNTAIN_FOOT_Z - 700);
      expect(height % TERRACE_STEP_M).toBe(0);
    });

    it("climbs above the first terrace", () => {
      expect(terrainHeightAt(-1500, MOUNTAIN_FOOT_Z - 700)).toBeGreaterThan(0);
    });
  });

  it("dips toward the river's valley", () => {
    const z = MOUNTAIN_FOOT_Z - 1500;
    expect(terrainHeightAt(riverXAt(z), z)).toBeLessThan(
      terrainHeightAt(riverXAt(z) - 1500, z),
    );
  });
});

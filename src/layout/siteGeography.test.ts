import { describe, expect, it } from "vitest";
import {
  MOUNTAIN_FOOT_Z,
  mountainFootZAt,
  TERRACE_STEP_M,
  riverXAt,
  terrainHeightAt,
  unterracedHeightAt,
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
    it("keeps much of the ground level, on terraces a whole step apart", () => {
      const heights = Array.from({ length: 100 }, (_, index) =>
        terrainHeightAt(-1500, MOUNTAIN_FOOT_Z - 100 - index * 2),
      );
      const onTerraces = heights.filter(
        (height) => height % TERRACE_STEP_M === 0,
      );
      expect(onTerraces.length).toBeGreaterThan(40);
    });

    it("climbs above the first terrace", () => {
      expect(terrainHeightAt(-1500, MOUNTAIN_FOOT_Z - 200)).toBeGreaterThan(0);
    });
  });

  it("rises steeply enough to stand close behind the town", () => {
    expect(terrainHeightAt(-400, mountainFootZAt(-400) - 1000)).toBeGreaterThan(
      400,
    );
  });

  it("dips toward the river's valley", () => {
    const z = MOUNTAIN_FOOT_Z - 1500;
    expect(terrainHeightAt(riverXAt(z), z)).toBeLessThan(
      terrainHeightAt(riverXAt(z) - 1500, z),
    );
  });
});

describe("unterracedHeightAt", () => {
  it("bends its contours around spurs and gullies", () => {
    const z = MOUNTAIN_FOOT_Z - 250;
    const heights = [-1800, -1760, -1720, -1680, -1640].map((x) =>
      unterracedHeightAt(x, z),
    );
    expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(10);
  });

  it("is level at the mountains' foot", () => {
    expect(unterracedHeightAt(-1500, MOUNTAIN_FOOT_Z)).toBe(0);
  });
});

describe("mountainFootZAt", () => {
  it("keeps to the planned line behind the town", () => {
    expect(mountainFootZAt(0)).toBe(MOUNTAIN_FOOT_Z);
  });

  it("never comes closer to the town than the planned line", () => {
    const feet = Array.from({ length: 200 }, (_, index) =>
      mountainFootZAt(-5000 + index * 50),
    );
    expect(Math.max(...feet)).toBeLessThanOrEqual(MOUNTAIN_FOOT_Z);
  });
});

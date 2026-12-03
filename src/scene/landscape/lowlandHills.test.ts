import { describe, expect, it } from "vitest";
import { MOUNTAIN_FOOT_Z, riverXAt, SHORE_Z } from "../../layout/siteGeography";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { lakeShoreZAt } from "./lakeShore";
import { hillHeightAt } from "./lowlandHills";

function heightsAlong(points: [number, number][]) {
  return points.map(([x, z]) => hillHeightAt(x, z));
}

describe("hillHeightAt", () => {
  it("keeps the town and its spaceships on level ground", () => {
    const ring = Array.from({ length: 72 }, (_, index): [number, number] => {
      const angle = (index / 72) * Math.PI * 2;
      const radius = TOWN_RADIUS_M + 100;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius];
    });
    expect(Math.max(...heightsAlong(ring))).toBe(0);
  });

  it("keeps the river and the meadow along its banks on level ground", () => {
    const riverbank = Array.from(
      { length: 60 },
      (_, index): [number, number] => {
        const z = MOUNTAIN_FOOT_Z + index * 20;
        return [riverXAt(z) + 200, z];
      },
    );
    expect(Math.max(...heightsAlong(riverbank))).toBe(0);
  });

  it("keeps the mountains' foot level, where the terraces begin", () => {
    expect(hillHeightAt(-2500, MOUNTAIN_FOOT_Z)).toBe(0);
  });

  it("sinks to level ground behind the beach", () => {
    expect(hillHeightAt(-2500, lakeShoreZAt(-2500) - 20)).toBe(0);
  });

  it("rises into hills well west of the town", () => {
    expect(
      hillHeightAt(-2500, (MOUNTAIN_FOOT_Z + SHORE_Z) / 2),
    ).toBeGreaterThan(40);
  });
});

import { describe, expect, it } from "vitest";
import { footprintCorners } from "./footprintCorners";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  RING_BOULEVARD,
  siteOnBoulevard,
  TRAM_RING_RADII,
} from "./ringBoulevard";

const TRACK_HALF_WIDTH_M = 1.3;

const CORNER_RADII = NEIGHBOURHOOD_CENTRE_PLAN.flatMap((building) =>
  footprintCorners(building, siteOnBoulevard(0, building, 1)),
).map(({ x, z }) => Math.hypot(x, z));

describe("siteOnBoulevard", () => {
  it("measures positive distances toward the greenway", () => {
    expect(siteOnBoulevard(0, { along: 30, radius: 300 }, -1).z).toBeLessThan(
      0,
    );
  });

  it("keeps the item at its distance from the town centre", () => {
    const { x, z } = siteOnBoulevard(1, { along: 30, radius: 300 }, 1);
    expect(Math.hypot(x, z)).toBeCloseTo(300);
  });
});

describe("NEIGHBOURHOOD_CENTRE_PLAN", () => {
  it("keeps every building clear of the tram tracks", () => {
    expect(Math.min(...CORNER_RADII)).toBeGreaterThan(
      Math.max(...TRAM_RING_RADII) + TRACK_HALF_WIDTH_M + 3,
    );
  });

  it("keeps every building within the boulevard", () => {
    expect(Math.max(...CORNER_RADII)).toBeLessThan(RING_BOULEVARD.outerRadius);
  });
});

import { describe, expect, it } from "vitest";
import {
  pebbleForVolume,
  pebbleVolume,
  spaceshipVolume,
} from "./spaceshipSize";

describe("spaceshipVolume", () => {
  it("divides the passengers' living space by the share of the hull it takes", () => {
    expect(spaceshipVolume(2000, 55, 0.5)).toBe(220_000);
  });
});

describe("pebbleVolume", () => {
  it("matches an ellipsoid when the outline is an ellipse", () => {
    const ellipsoid = (4 / 3) * Math.PI * 50 ** 2 * 20;
    expect(
      pebbleVolume({ diameter: 100, height: 40, exponent: 2 }),
    ).toBeCloseTo(ellipsoid, -1);
  });

  it("grows as the outline squares off", () => {
    const rounded = pebbleVolume({ diameter: 100, height: 40, exponent: 2 });
    expect(
      pebbleVolume({ diameter: 100, height: 40, exponent: 3 }),
    ).toBeGreaterThan(rounded);
  });
});

describe("pebbleForVolume", () => {
  it("returns a hull holding the given volume", () => {
    expect(pebbleVolume(pebbleForVolume(100_000, 0.35, 3))).toBeCloseTo(
      100_000,
      -1,
    );
  });

  it("makes the hull as tall as asked, relative to its width", () => {
    const { diameter, height } = pebbleForVolume(100_000, 0.35, 3);
    expect(height / diameter).toBeCloseTo(0.35);
  });
});

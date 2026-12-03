import { describe, expect, it } from "vitest";
import { pebbleProfile, pebbleRadiusAt } from "./spaceshipPebble";

const PEBBLE = { diameter: 100, height: 40, exponent: 3 };

describe("pebbleRadiusAt", () => {
  it("is the full radius halfway up", () => {
    expect(pebbleRadiusAt(PEBBLE, 20)).toBe(50);
  });

  it("is zero at the bottom", () => {
    expect(pebbleRadiusAt(PEBBLE, 0)).toBe(0);
  });

  it("is zero at the top", () => {
    expect(pebbleRadiusAt(PEBBLE, 40)).toBe(0);
  });

  it("is fuller than an ellipse a quarter of the way up", () => {
    const ellipseRadius = 50 * Math.sqrt(1 - 0.5 ** 2);
    expect(pebbleRadiusAt(PEBBLE, 10)).toBeGreaterThan(ellipseRadius);
  });
});

describe("pebbleProfile", () => {
  describe("over the whole height", () => {
    const profile = pebbleProfile(PEBBLE, [0, 40], 8);

    it("has one more point than steps", () => {
      expect(profile).toHaveLength(9);
    });

    it("starts on the axis", () => {
      expect(profile[0]?.x).toBeCloseTo(0);
    });

    it("starts at the bottom", () => {
      expect(profile[0]?.y).toBeCloseTo(0);
    });

    it("passes through the rim halfway up", () => {
      expect(profile[4]?.x).toBeCloseTo(50);
    });

    it("ends at the top", () => {
      expect(profile[8]?.y).toBeCloseTo(40);
    });

    it("follows the outline", () => {
      const point = profile[2] ?? { x: 0, y: 0 };
      expect(point.x).toBeCloseTo(pebbleRadiusAt(PEBBLE, point.y));
    });
  });

  describe("between two heights", () => {
    it("starts at the lower height", () => {
      expect(pebbleProfile(PEBBLE, [5, 30], 4)[0]?.y).toBeCloseTo(5);
    });
  });

  describe("with an outset", () => {
    it("lies that far outside the rim", () => {
      const profile = pebbleProfile(PEBBLE, [20, 20], 1, 0.5);
      expect(profile[0]?.x).toBeCloseTo(50.5);
    });
  });
});

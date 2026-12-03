import { describe, expect, it } from "vitest";
import { verticalFieldOfView } from "./verticalFieldOfView";

const limits = { minVerticalDeg: 45, minHorizontalDeg: 40 };

/** Returns the horizontal field of view, in degrees, that a vertical one gives at an aspect ratio. */
function horizontalDeg(verticalDeg: number, aspect: number) {
  const halfVertical = (verticalDeg / 360) * Math.PI;
  return (Math.atan(Math.tan(halfVertical) * aspect) * 360) / Math.PI;
}

describe("verticalFieldOfView", () => {
  describe("on a wide screen", () => {
    it("keeps the minimum vertical field of view", () => {
      expect(verticalFieldOfView(16 / 9, limits)).toBe(45);
    });
  });

  describe("on a phone held upright", () => {
    it("widens the view to the minimum horizontal field of view", () => {
      const aspect = 390 / 844;
      expect(
        horizontalDeg(verticalFieldOfView(aspect, limits), aspect),
      ).toBeCloseTo(40);
    });
  });
});

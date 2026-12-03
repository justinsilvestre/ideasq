import { describe, expect, it } from "vitest";
import { annularSectorOuterRadius } from "./annularSectorOuterRadius";

describe("annularSectorOuterRadius", () => {
  it("reaches the radius of a full circle of that area from the centre", () => {
    expect(annularSectorOuterRadius(Math.PI * 100, 0, 2 * Math.PI)).toBeCloseTo(
      10,
    );
  });

  it("reaches further for a narrower segment", () => {
    expect(annularSectorOuterRadius(Math.PI * 100, 0, Math.PI)).toBeCloseTo(
      Math.SQRT2 * 10,
    );
  });
});

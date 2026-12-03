import { describe, expect, it } from "vitest";
import { createLakeReedClumpGeometry } from "./lakeReedClumpGeometry";

function boundsOf() {
  const geometry = createLakeReedClumpGeometry();
  geometry.computeBoundingBox();
  return geometry.boundingBox!;
}

describe("createLakeReedClumpGeometry", () => {
  it("stands on the ground", () => {
    expect(boundsOf().min.y).toBeCloseTo(0);
  });

  it("is one unit tall", () => {
    expect(boundsOf().max.y).toBeCloseTo(1);
  });

  it("is about twice as wide as it is tall", () => {
    const { min, max } = boundsOf();
    expect(max.x - min.x).toBeGreaterThan(1.6);
  });
});

import { describe, expect, it } from "vitest";
import { nearestOnPolyline } from "./nearestOnPolyline";

const BEND: [number, number][] = [
  [0, 0],
  [10, 0],
  [10, 10],
];

describe("nearestOnPolyline", () => {
  it("measures the distance to the nearest segment", () => {
    expect(nearestOnPolyline({ x: 5, z: 3 }, BEND).distance).toBeCloseTo(3);
  });

  it("measures from a segment's end when the point lies beyond it", () => {
    expect(nearestOnPolyline({ x: -4, z: 3 }, BEND).distance).toBeCloseTo(5);
  });

  it("gives the heading of the nearest segment", () => {
    expect(nearestOnPolyline({ x: 12, z: 6 }, BEND).heading).toBeCloseTo(
      Math.PI / 2,
    );
  });
});

import { describe, expect, it } from "vitest";
import { densifyPolyline } from "./densifyPolyline";

describe("densifyPolyline", () => {
  it("inserts evenly spaced points between the given ones", () => {
    expect(
      densifyPolyline(
        [
          [0, 0],
          [30, 0],
        ],
        10,
      ),
    ).toEqual([
      [0, 0],
      [10, 0],
      [20, 0],
      [30, 0],
    ]);
  });

  it("keeps the last given point", () => {
    const points = densifyPolyline(
      [
        [0, 0],
        [0, 25],
        [7, 25],
      ],
      10,
    );
    expect(points.at(-1)).toEqual([7, 25]);
  });
});

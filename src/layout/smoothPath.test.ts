import { describe, expect, it } from "vitest";
import { smoothPath } from "./smoothPath";

const CORNER: [number, number][] = [
  [0, 0],
  [8, 0],
  [8, 8],
];

describe("smoothPath", () => {
  it("keeps the first point", () => {
    expect(smoothPath(CORNER, 2)[0]).toEqual([0, 0]);
  });

  it("keeps the last point", () => {
    expect(smoothPath(CORNER, 2).at(-1)).toEqual([8, 8]);
  });

  it("cuts the corner", () => {
    expect(smoothPath(CORNER, 1)).not.toContainEqual([8, 0]);
  });

  it("leaves a straight line straight", () => {
    const line: [number, number][] = [
      [0, 0],
      [4, 0],
      [8, 0],
    ];
    expect(smoothPath(line, 2).every(([, z]) => z === 0)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { windowOffsets } from "./windowOffsets";

describe("windowOffsets", () => {
  it("fits as many windows as the spacing allows with their centres inside the margins", () => {
    expect(windowOffsets(20, 3, 2)).toHaveLength(6);
  });

  it("centres the row on the face", () => {
    const offsets = windowOffsets(20, 3, 2);
    expect(offsets[0]! + offsets.at(-1)!).toBeCloseTo(0);
  });

  it("spaces neighbouring windows evenly", () => {
    const offsets = windowOffsets(20, 3, 2);
    expect(offsets[1]! - offsets[0]!).toBeCloseTo(3);
  });

  it("puts one window in the middle of a face too short for a row", () => {
    expect(windowOffsets(3, 3, 2)).toEqual([0]);
  });
});

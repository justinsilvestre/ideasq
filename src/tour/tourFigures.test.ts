import { describe, expect, it } from "vitest";
import { buildingHeight, floorArea, formatArea } from "./tourFigures";

describe("floorArea", () => {
  it("counts every storey", () => {
    expect(floorArea({ width: 10, depth: 20, storeys: 3 })).toBe(600);
  });

  it("counts open ground once", () => {
    expect(floorArea({ width: 10, depth: 20, storeys: 0 })).toBe(200);
  });
});

describe("formatArea", () => {
  it("rounds to the nearest ten square metres with thousands separated", () => {
    expect(formatArea(2996.4)).toBe("3,000 m²");
  });
});

describe("buildingHeight", () => {
  it("adds the roof to a hall's own height", () => {
    expect(
      buildingHeight({ width: 50, depth: 25, storeys: 1, heightM: 9 }),
    ).toBeGreaterThan(9);
  });
});

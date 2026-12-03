import { describe, expect, it } from "vitest";
import { CIVIC_BUILDINGS, schoolFloorArea } from "./civicBuildings";

function floorAreaOf(name: keyof typeof CIVIC_BUILDINGS) {
  const { width, depth, storeys } = CIVIC_BUILDINGS[name];
  return width * depth * storeys;
}

describe("schoolFloorArea", () => {
  it("gives primary pupils the English primary rate", () => {
    expect(schoolFloorArea(600, 0)).toBeCloseTo(2955);
  });

  it("gives older pupils the English secondary rate", () => {
    expect(schoolFloorArea(0, 640)).toBeCloseTo(5445);
  });
});

describe("CIVIC_BUILDINGS", () => {
  it("gives the school's two wings room for all 1,030 pupils", () => {
    const wings = 2 * floorAreaOf("schoolWing");
    expect(wings).toBeGreaterThan(0.97 * schoolFloorArea(600, 430));
  });

  it("gives the kindergarten its indoor play space and support rooms", () => {
    expect(floorAreaOf("kindergarten")).toBeGreaterThan(1500);
  });

  it("gives the kindergarten's yard its 3,100 m² of outdoor space", () => {
    const { width, depth } = CIVIC_BUILDINGS.kindergartenYard;
    expect(width * depth).toBeGreaterThanOrEqual(3100);
  });

  it("gives the hospital about 100 m² for each of its 51 beds", () => {
    expect(floorAreaOf("hospital") / 51).toBeCloseTo(100, -1);
  });
});

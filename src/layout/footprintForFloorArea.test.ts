import { describe, expect, it } from "vitest";
import { footprintForFloorArea } from "./footprintForFloorArea";

describe("footprintForFloorArea", () => {
  it("spreads the floor area over the storeys", () => {
    const { width, depth } = footprintForFloorArea(1200, 3, 4);
    expect(width * depth).toBe(400);
  });

  it("makes the building as many times wider than deep as asked", () => {
    const { width, depth } = footprintForFloorArea(1200, 3, 4);
    expect(width / depth).toBe(4);
  });

  it("rounds the depth to the nearest metre and the width up, so that whole metres hold the floor area", () => {
    expect(footprintForFloorArea(1000, 1, 3)).toEqual({ width: 56, depth: 18 });
  });

  it("never holds less than the floor area asked for", () => {
    const { width, depth } = footprintForFloorArea(3307, 3, 2);
    expect(width * depth * 3).toBeGreaterThanOrEqual(3307);
  });
});

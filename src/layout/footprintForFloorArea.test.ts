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

  it("rounds each side to the nearest metre", () => {
    expect(footprintForFloorArea(1000, 1, 3)).toEqual({ width: 55, depth: 18 });
  });
});

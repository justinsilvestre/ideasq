import { describe, expect, it } from "vitest";
import { forestLightnessAt } from "./terrainColour";

describe("forestLightnessAt", () => {
  it("stays between 0 and 1", () => {
    const values = Array.from({ length: 500 }, (_, index) =>
      forestLightnessAt(index * 31, index * -47),
    );
    expect(values.every((value) => value >= 0 && value <= 1)).toBe(true);
  });
});

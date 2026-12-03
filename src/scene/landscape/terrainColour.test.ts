import { describe, expect, it } from "vitest";
import {
  FOREST_COLOUR,
  PADDY_COLOURS,
  PLAIN_COLOUR,
  ROCK_COLOUR,
  terrainColour,
} from "./terrainColour";

describe("terrainColour", () => {
  it("colours level ground like the plain", () => {
    expect(terrainColour(0)).toBe(PLAIN_COLOUR);
  });

  describe("on the terraces", () => {
    it("uses the first paddy green on even terrace steps", () => {
      expect(terrainColour(10)).toBe(PADDY_COLOURS[0]);
    });

    it("uses the second paddy green on odd terrace steps", () => {
      expect(terrainColour(15)).toBe(PADDY_COLOURS[1]);
    });
  });

  it("colours the slopes above the terraces as forest", () => {
    expect(terrainColour(400)).toBe(FOREST_COLOUR);
  });

  it("colours the heights above the tree line as rock", () => {
    expect(terrainColour(700)).toBe(ROCK_COLOUR);
  });
});

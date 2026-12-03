import { describe, expect, it } from "vitest";
import {
  isOnOpenPaving,
  SQUARE_PEOPLE_COUNT,
  SQUARE_PEOPLE_SITES,
} from "./squarePeopleSites";

describe("isOnOpenPaving", () => {
  it("accepts a spot on the walk to the lake", () => {
    expect(isOnOpenPaving({ x: 0, z: 70 })).toBe(true);
  });

  it("rejects a spot in a basin", () => {
    expect(isOnOpenPaving({ x: 9.5, z: 51 })).toBe(false);
  });

  it("rejects a spot inside the House of Spirits", () => {
    expect(isOnOpenPaving({ x: 0, z: 20 })).toBe(false);
  });

  it("rejects a spot inside the parliament", () => {
    expect(isOnOpenPaving({ x: 0, z: -60 })).toBe(false);
  });
});

describe("SQUARE_PEOPLE_SITES", () => {
  it("stand only on open paving", () => {
    expect(SQUARE_PEOPLE_SITES.filter((site) => !isOnOpenPaving(site))).toEqual(
      [],
    );
  });

  it("hold the intended number of people", () => {
    expect(SQUARE_PEOPLE_SITES).toHaveLength(SQUARE_PEOPLE_COUNT);
  });
});

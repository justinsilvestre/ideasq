import { describe, expect, it } from "vitest";
import { EXPLORE_PLACES } from "./explorePlaces";

describe("EXPLORE_PLACES", () => {
  it("gives each place its own id", () => {
    const ids = EXPLORE_PLACES.map((place) => place.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives each place its own title", () => {
    const titles = EXPLORE_PLACES.map((place) => place.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("finds something to show at every place", () => {
    expect(
      EXPLORE_PLACES.filter((place) => place.footprints.length === 0),
    ).toEqual([]);
  });

  it("names ids that can stand in a link", () => {
    expect(
      EXPLORE_PLACES.filter((place) => !/^[a-z-]+$/.test(place.id)),
    ).toEqual([]);
  });

  it("frames the central square around both its buildings", () => {
    const square = EXPLORE_PLACES.find(
      (place) => place.id === "central-square",
    );
    expect(square?.footprints).toHaveLength(2);
  });
});

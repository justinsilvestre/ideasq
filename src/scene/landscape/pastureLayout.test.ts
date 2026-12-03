import { describe, expect, it } from "vitest";
import { riverXAt } from "../../layout/siteGeography";
import { pastureOutline, placeBuffalo } from "./pastureLayout";

describe("pastureOutline", () => {
  it("keeps the whole pasture east of the river", () => {
    const pointsOnOrWestOfRiver = pastureOutline().filter(
      ([x, z]) => x <= riverXAt(z),
    );
    expect(pointsOnOrWestOfRiver).toEqual([]);
  });
});

describe("placeBuffalo", () => {
  it("places the requested number of buffalo", () => {
    expect(placeBuffalo(20, 7)).toHaveLength(20);
  });

  it("places buffalo in the same spots for the same seed", () => {
    expect(placeBuffalo(5, 7)).toEqual(placeBuffalo(5, 7));
  });

  it("keeps the buffalo on the pasture side of the river", () => {
    const strays = placeBuffalo(50, 7).filter(
      ({ x, z }) => x <= riverXAt(z) + 40,
    );
    expect(strays).toEqual([]);
  });
});

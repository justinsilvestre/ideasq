import { describe, expect, it } from "vitest";
import type { LandKind } from "./landKindAt";
import { landShares, STREET_RULES } from "./landShares";

const AREAS = new Map<LandKind, number>([
  ["street", 20],
  ["greenway", 10],
  ["home", 50],
  ["civic", 5],
  ["centralSquare", 15],
]);

describe("landShares", () => {
  describe("when only paved land counts as streets", () => {
    it("counts the greenways as open space", () => {
      expect(landShares(AREAS, STREET_RULES.pavedOnly).openSpace).toBeCloseTo(
        0.25,
      );
    });
  });

  describe("when green routes count as streets", () => {
    it("counts the greenways as streets", () => {
      expect(
        landShares(AREAS, STREET_RULES.withGreenRoutes).streets,
      ).toBeCloseTo(0.3);
    });
  });
});

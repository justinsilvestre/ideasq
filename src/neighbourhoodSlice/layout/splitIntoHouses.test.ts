import { describe, expect, it } from "vitest";
import { createSeededRandom } from "../../createSeededRandom";
import type { Building } from "../../layout/Building";
import { splitIntoHouses } from "./splitIntoHouses";

const WING = {
  x: 0,
  z: 0,
  width: 72,
  depth: 11,
  storeys: 2,
  use: "home",
} satisfies Building;

const DEEP_WING = { ...WING, width: 11, depth: 40 } satisfies Building;

function totalFrontage(houses: { width: number }[]) {
  return houses.reduce((sum, house) => sum + house.width, 0);
}

describe("splitIntoHouses", () => {
  describe("for a home wing", () => {
    it("splits it into several houses", () => {
      const houses = splitIntoHouses(WING, createSeededRandom(1));
      expect(houses.length).toBeGreaterThan(4);
    });

    it("keeps the wing's full length", () => {
      const houses = splitIntoHouses(WING, createSeededRandom(1));
      expect(totalFrontage(houses)).toBeCloseTo(WING.width);
    });

    it("keeps the full length when the wing runs north to south", () => {
      const houses = splitIntoHouses(DEEP_WING, createSeededRandom(1));
      expect(totalFrontage(houses)).toBeCloseTo(DEEP_WING.depth);
    });

    it("keeps the wing's storey count in every section", () => {
      const houses = splitIntoHouses(WING, createSeededRandom(1));
      expect(houses.every((house) => Math.abs(house.height - 6.8) < 1)).toBe(
        true,
      );
    });

    it("gives the same result for the same seed", () => {
      expect(splitIntoHouses(WING, createSeededRandom(7))).toEqual(
        splitIntoHouses(WING, createSeededRandom(7)),
      );
    });
  });

  describe("for a shared building", () => {
    it("keeps it whole", () => {
      const hall = { ...WING, use: "hall" } satisfies Building;
      expect(splitIntoHouses(hall, createSeededRandom(1))).toHaveLength(1);
    });
  });
});

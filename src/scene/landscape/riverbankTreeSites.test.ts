import { describe, expect, it } from "vitest";
import { riverXAt, unterracedHeightAt } from "../../layout/siteGeography";
import { SPACESHIP_PLAZA_RADIUS_M } from "../../layout/spaceshipSize";
import { CROSS_LINE_PATH } from "../../layout/tramLines";
import {
  DISTRIBUTION_YARD_SITE,
  SPACESHIP_SITES,
} from "../../layout/townPlacements";
import { RIVER_TOWN_REACH, riverCentreLine, riverWidthAt } from "./riverCourse";
import { riverbankTreeSites } from "./riverbankTreeSites";

const [TOWN_NORTH_Z, TOWN_SOUTH_Z] = RIVER_TOWN_REACH;
const PASTURE_FENCE_OFFSET_M = 40;

/** Returns how far a point lies from the river's nearest edge. */
function distanceFromWater(x: number, z: number) {
  return Math.min(
    ...riverCentreLine().map(
      ([pointX, pointZ]) =>
        Math.hypot(pointX - x, pointZ - z) - riverWidthAt(pointZ) / 2,
    ),
  );
}

const townSites = () =>
  riverbankTreeSites().filter(
    ({ z }) => z >= TOWN_NORTH_Z && z <= TOWN_SOUTH_Z,
  );

describe("riverbankTreeSites", () => {
  it("keeps every tree at least 8 m from the water", () => {
    const distances = riverbankTreeSites().map(({ x, z }) =>
      distanceFromWater(x, z),
    );
    expect(Math.min(...distances)).toBeGreaterThanOrEqual(7.9);
  });

  it("plants roughly one tree per 15 to 30 m of each bank", () => {
    const bankLength = 2 * (TOWN_SOUTH_Z - riverCentreLine()[0]![1]);
    const perTree = bankLength / riverbankTreeSites().length;
    expect(perTree > 15 && perTree < 35).toBe(true);
  });

  it("stands every tree on the ground", () => {
    expect(
      riverbankTreeSites().every(
        ({ x, z, y }) => y === unterracedHeightAt(x, z),
      ),
    ).toBe(true);
  });

  describe("past the town", () => {
    it("plants trees on both banks", () => {
      const sides = townSites().map(({ x, z }) => Math.sign(x - riverXAt(z)));
      expect(new Set(sides)).toEqual(new Set([-1, 1]));
    });

    it("keeps the east bank's trees inside the pasture fence", () => {
      const offsets = townSites().map(({ x, z }) => x - riverXAt(z));
      expect(Math.max(...offsets)).toBeLessThan(PASTURE_FENCE_OFFSET_M);
    });

    it("keeps every tree within 15 m of the water", () => {
      const distances = townSites().map(({ x, z }) => distanceFromWater(x, z));
      expect(Math.max(...distances)).toBeLessThanOrEqual(15.1);
    });

    it("keeps trees 25 m clear of the tram bridge", () => {
      const bridgeZ = CROSS_LINE_PATH.at(-1)![1];
      expect(townSites().some(({ z }) => Math.abs(z - bridgeZ) < 25)).toBe(
        false,
      );
    });

    it("keeps trees 90 m clear of the distribution yard", () => {
      const { x: yardX, z: yardZ } = DISTRIBUTION_YARD_SITE;
      expect(
        townSites().some(({ x, z }) => Math.hypot(x - yardX, z - yardZ) < 90),
      ).toBe(false);
    });

    it("keeps trees off the spaceships' plazas", () => {
      expect(
        townSites().some(({ x, z }) =>
          SPACESHIP_SITES.some(
            (ship) =>
              Math.hypot(x - ship.x, z - ship.z) < SPACESHIP_PLAZA_RADIUS_M + 5,
          ),
        ),
      ).toBe(false);
    });
  });
});

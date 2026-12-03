import { describe, expect, it } from "vitest";
import { SHORE_Z } from "../../layout/siteGeography";
import { RIVER_MOUTH_SHORE_XS } from "./lakePlannedShore";
import {
  isReedyShoreAt,
  lakeBeachWidthAt,
  lakeShoreZAt,
  PLANNED_SHORE_X_RANGE,
} from "./lakeShore";

const [PLANNED_WEST, PLANNED_EAST] = PLANNED_SHORE_X_RANGE;
const TOWN_RADIUS_M = 470;
const [PLAZA_X, PLAZA_Z, PLAZA_RADIUS_M] = [315, 434, 63];

function xsBetween(from: number, to: number, step = 5) {
  const count = Math.floor((to - from) / step) + 1;
  return Array.from({ length: count }, (_, index) => from + index * step);
}

const PLANNED_XS = xsBetween(PLANNED_WEST, PLANNED_EAST);
const ALL_XS = xsBetween(-6000, 6000);
const WILD_XS = ALL_XS.filter((x) => x < -1200 || x > 1650);

describe("lakeShoreZAt", () => {
  describe("in front of the town", () => {
    const offsetsBetween = (from: number, to: number) =>
      xsBetween(from, to, 1).map((x) => lakeShoreZAt(x) - SHORE_Z);

    it("keeps at least 50 m from the town's edge", () => {
      const clearances = xsBetween(-470, 470, 1).map(
        (x) => lakeShoreZAt(x) - Math.sqrt(TOWN_RADIUS_M ** 2 - x ** 2),
      );
      expect(Math.min(...clearances)).toBeGreaterThanOrEqual(49.999);
    });

    it("follows the town's curve within 2 m in the middle", () => {
      const gaps = xsBetween(-235, 235, 1)
        .filter((x) => Math.abs(x) > 100)
        .map((x) => lakeShoreZAt(x) - Math.sqrt(520 ** 2 - x ** 2));
      expect(Math.max(...gaps)).toBeLessThanOrEqual(2.5);
    });

    it("holds the pier's stretch within 3 m south of the planned line", () => {
      const offsets = offsetsBetween(-60, 60);
      expect(Math.min(...offsets) >= 0 && Math.max(...offsets) <= 3).toBe(true);
    });

    it("keeps at least 20 m south of the southern spaceships' plazas", () => {
      const clearances = [-1, 1].flatMap((side) =>
        xsBetween(-62, 62, 1).map(
          (dx) =>
            lakeShoreZAt(side * PLAZA_X + dx) -
            (PLAZA_Z + Math.sqrt(PLAZA_RADIUS_M ** 2 - dx ** 2)),
        ),
      );
      expect(Math.min(...clearances)).toBeGreaterThanOrEqual(20);
    });

    it("curves north into a bay about 300 m south of the town centre to the west", () => {
      expect(Math.min(...xsBetween(-600, -400).map(lakeShoreZAt))).toBeCloseTo(
        300,
        -2,
      );
    });

    it("keeps within 10 m of the planned line between the spaceship and the delta", () => {
      const offsets = offsetsBetween(380, 520);
      expect(Math.min(...offsets) >= 0 && Math.max(...offsets) <= 10).toBe(
        true,
      );
    });

    it("bulges 80 to 90 m into the lake at the river's delta", () => {
      const tip = Math.max(...offsetsBetween(540, 900));
      expect(tip >= 80 && tip <= 90).toBe(true);
    });

    it("keeps within 8 m south of the pasture east of the delta", () => {
      const offsets = offsetsBetween(900, 1150);
      expect(Math.min(...offsets) >= 0 && Math.max(...offsets) <= 8).toBe(true);
    });

    it("bends smoothly, with no kinks", () => {
      const turns = xsBetween(-1000, PLANNED_EAST, 1).map(
        (x) => lakeShoreZAt(x + 1) - 2 * lakeShoreZAt(x) + lakeShoreZAt(x - 1),
      );
      expect(Math.max(...turns.map(Math.abs))).toBeLessThan(0.5);
    });
  });

  describe("away from the town", () => {
    it("reaches no more than 80 m into the land", () => {
      expect(Math.min(...WILD_XS.map(lakeShoreZAt))).toBeGreaterThanOrEqual(
        SHORE_Z - 80,
      );
    });

    it("reaches no more than 160 m into the lake", () => {
      expect(Math.max(...WILD_XS.map(lakeShoreZAt))).toBeLessThanOrEqual(
        SHORE_Z + 160,
      );
    });

    it("cuts bays at least 40 m into the land", () => {
      expect(Math.min(...WILD_XS.map(lakeShoreZAt))).toBeLessThan(SHORE_Z - 40);
    });

    it("pushes headlands at least 100 m into the lake", () => {
      expect(Math.max(...WILD_XS.map(lakeShoreZAt))).toBeGreaterThan(
        SHORE_Z + 100,
      );
    });
  });

  it("turns by no more than 4 m sideways for each metre along", () => {
    const slopes = ALL_XS.map((x) =>
      Math.abs(lakeShoreZAt(x + 1) - lakeShoreZAt(x)),
    );
    expect(Math.max(...slopes)).toBeLessThan(4);
  });

  it("makes headlands narrower than bays", () => {
    const southOfMiddle = WILD_XS.filter(
      (x) => lakeShoreZAt(x) > SHORE_Z + 40,
    ).length;
    expect(southOfMiddle).toBeLessThan(WILD_XS.length / 2);
  });
});

describe("lakeBeachWidthAt", () => {
  it("keeps a 15 m beach in front of the town, away from the river's mouth", () => {
    const awayFromMouth = PLANNED_XS.filter(
      (x) => x <= RIVER_MOUTH_SHORE_XS.west || x >= RIVER_MOUTH_SHORE_XS.east,
    );
    expect(new Set(awayFromMouth.map(lakeBeachWidthAt))).toEqual(new Set([15]));
  });

  it("leaves no beach across the river's mouth", () => {
    const { west, east } = RIVER_MOUTH_SHORE_XS;
    const mouthXs = xsBetween(west + 5, east - 5);
    expect(Math.max(...mouthXs.map(lakeBeachWidthAt))).toBe(0);
  });

  it("leaves no beach on the headlands", () => {
    const headlandXs = WILD_XS.filter((x) => lakeShoreZAt(x) > SHORE_Z + 60);
    expect(Math.max(...headlandXs.map(lakeBeachWidthAt))).toBe(0);
  });

  it("lays a full beach in the bays", () => {
    const bayXs = WILD_XS.filter((x) => lakeShoreZAt(x) < SHORE_Z - 25);
    expect(Math.min(...bayXs.map(lakeBeachWidthAt))).toBeCloseTo(15);
  });
});

describe("isReedyShoreAt", () => {
  it("grows reeds in front of the town only on the delta's flanks", () => {
    const reedyXs = PLANNED_XS.filter(isReedyShoreAt);
    expect(reedyXs.every((x) => x > 540 && x < 900)).toBe(true);
  });

  it("grows reeds on both of the delta's flanks", () => {
    expect([600, 800].every(isReedyShoreAt)).toBe(true);
  });

  it("grows reeds along some of the wild shore", () => {
    expect(WILD_XS.filter(isReedyShoreAt).length).toBeGreaterThan(
      WILD_XS.length / 6,
    );
  });

  it("grows no reeds where the wild shore has a beach", () => {
    const reedyXs = WILD_XS.filter(isReedyShoreAt);
    expect(Math.max(...reedyXs.map(lakeBeachWidthAt))).toBeLessThan(1);
  });
});

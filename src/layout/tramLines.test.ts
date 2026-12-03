import { describe, expect, it } from "vitest";
import { SPACESHIP_HULL } from "./spaceshipSize";
import { CIVIC_BUILDINGS } from "./civicBuildings";
import { isInsideFootprint } from "./footprintCorners";
import { HOUSE_GROUP_PLOT } from "./houseGroupPlan";
import { nearestOnPolyline } from "./nearestOnPolyline";
import { ALL_PLOTS } from "./sectorPlots";
import { MOUNTAIN_FOOT_Z, riverXAt } from "./siteGeography";
import {
  CIRCLE_LINE_STOPS,
  CROSS_LINE_PATH,
  CROSS_LINE_STOPS,
  WORKSHOP_SIDING,
} from "./tramLines";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  SPACESHIP_SITES,
} from "./townPlacements";
import { NEIGHBOURHOOD_COUNT } from "./townDimensions";

const TRACK_HALF_WIDTH_M = 1.3;

const PATH_POINTS = CROSS_LINE_PATH.map(([x, z]) => ({ x, z }));

const BUILDINGS = [...CIVIC_PLACEMENTS, ...DISTRIBUTION_YARD_PLACEMENTS].filter(
  ({ use }) => CIVIC_BUILDINGS[use].storeys > 0,
);

describe("CROSS_LINE_PATH", () => {
  it("starts at the foot of the terraces", () => {
    expect(CROSS_LINE_PATH[0]?.[1]).toBeLessThan(MOUNTAIN_FOOT_Z + 20);
  });

  it("ends across the river, at the pasture", () => {
    const [x = 0, z = 0] = CROSS_LINE_PATH.at(-1) ?? [];
    expect(x).toBeGreaterThan(riverXAt(z) + 40);
  });

  it("keeps clear of every spaceship's hull and legs, though it may cross the edge of a plaza", () => {
    const gaps = SPACESHIP_SITES.flatMap((ship) =>
      PATH_POINTS.map(({ x, z }) => Math.hypot(x - ship.x, z - ship.z)),
    );
    expect(Math.min(...gaps)).toBeGreaterThan(
      SPACESHIP_HULL.diameter / 2 + 5 + TRACK_HALF_WIDTH_M,
    );
  });

  it("crosses no house-group plot", () => {
    const crossed = ALL_PLOTS.filter((plot) =>
      PATH_POINTS.some((point) =>
        isInsideFootprint(
          point,
          HOUSE_GROUP_PLOT,
          plot.site,
          TRACK_HALF_WIDTH_M,
        ),
      ),
    );
    expect(crossed).toEqual([]);
  });

  it("runs clear of every town-wide building and yard building", () => {
    const struck = BUILDINGS.filter(({ use, site }) =>
      PATH_POINTS.some((point) =>
        isInsideFootprint(point, CIVIC_BUILDINGS[use], site, 3),
      ),
    );
    expect(struck).toEqual([]);
  });
});

describe("CROSS_LINE_STOPS", () => {
  it("all stand on the line", () => {
    const offsets = CROSS_LINE_STOPS.map(
      (stop) => nearestOnPolyline(stop, CROSS_LINE_PATH).distance,
    );
    expect(Math.max(...offsets)).toBeLessThan(1);
  });
});

describe("CIRCLE_LINE_STOPS", () => {
  it("has a stop for every neighbourhood", () => {
    expect(CIRCLE_LINE_STOPS).toHaveLength(NEIGHBOURHOOD_COUNT);
  });
});

describe("WORKSHOP_SIDING", () => {
  it("branches off the cross line", () => {
    const [x = 0, z = 0] = WORKSHOP_SIDING[0] ?? [];
    expect(nearestOnPolyline({ x, z }, CROSS_LINE_PATH).distance).toBeLessThan(
      1,
    );
  });

  it("ends at the repair workshop's west door", () => {
    const workshop = DISTRIBUTION_YARD_PLACEMENTS.find(
      ({ use }) => use === "repairWorkshop",
    );
    const [x = 0, z = 0] = WORKSHOP_SIDING.at(-1) ?? [];
    expect(
      isInsideFootprint(
        { x, z },
        CIVIC_BUILDINGS.repairWorkshop,
        workshop!.site,
        1,
      ),
    ).toBe(true);
  });
});

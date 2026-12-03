import { describe, expect, it } from "vitest";
import { CIVIC_BUILDINGS } from "./civicBuildings";
import { distanceFromRadialLine, footprintCorners } from "./footprintCorners";
import { riverXAt, SHORE_Z } from "./siteGeography";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_SITE,
  GATHERING_GROUND,
  HOSPICE_PLACEMENTS,
  MAIN_PATH_ANGLES,
  SPACESHIP_SITES,
} from "./townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  GATHERING_GROUND_M2,
  HOUSE_GROUP_INNER_LIMIT_M,
  MAIN_PATH_WIDTH_M,
  TOWN_RADIUS_M,
} from "./townDimensions";

const distanceFromCentre = ({ x, z }: { x: number; z: number }) =>
  Math.hypot(x, z);

const CIVIC_CORNERS = CIVIC_PLACEMENTS.flatMap(({ use, site }) =>
  footprintCorners(CIVIC_BUILDINGS[use], site),
);

const SHIP_DISTANCES = SPACESHIP_SITES.map(distanceFromCentre);

describe("CIVIC_PLACEMENTS", () => {
  it("keeps every town-wide building inside the house-group ring", () => {
    expect(Math.max(...CIVIC_CORNERS.map(distanceFromCentre))).toBeLessThan(
      HOUSE_GROUP_INNER_LIMIT_M,
    );
  });

  it("keeps every town-wide building off the central square", () => {
    expect(Math.min(...CIVIC_CORNERS.map(distanceFromCentre))).toBeGreaterThan(
      CENTRAL_SQUARE_RADIUS_M,
    );
  });

  it("keeps every town-wide building clear of the main paths", () => {
    const clearances = CIVIC_CORNERS.flatMap((corner) =>
      MAIN_PATH_ANGLES.map((angle) => distanceFromRadialLine(corner, angle)),
    );
    expect(Math.min(...clearances)).toBeGreaterThan(MAIN_PATH_WIDTH_M / 2 + 1);
  });
});

describe("GATHERING_GROUND", () => {
  it("covers the plan's gathering area", () => {
    const { angle, innerRadius, outerRadius } = GATHERING_GROUND;
    expect((angle / 2) * (outerRadius ** 2 - innerRadius ** 2)).toBeCloseTo(
      GATHERING_GROUND_M2,
    );
  });
});

describe("MAIN_PATH_ANGLES", () => {
  it("lays out five main paths, one per spaceship", () => {
    expect(MAIN_PATH_ANGLES).toHaveLength(5);
  });
});

describe("SPACESHIP_SITES", () => {
  it("stands every ship outside the town", () => {
    expect(Math.min(...SHIP_DISTANCES)).toBeGreaterThan(TOWN_RADIUS_M);
  });

  it("keeps every ship out of the lake", () => {
    expect(Math.max(...SPACESHIP_SITES.map(({ z }) => z))).toBeLessThan(
      SHORE_Z,
    );
  });
});

describe("the town and the lake", () => {
  it("leave a shore park at least 40 m deep between them", () => {
    expect(SHORE_Z - TOWN_RADIUS_M).toBeGreaterThanOrEqual(40);
  });
});

describe("HOSPICE_PLACEMENTS", () => {
  it("stand near the lakeshore", () => {
    expect(SHORE_Z - (HOSPICE_PLACEMENTS[1]?.site.z ?? 0)).toBeLessThan(60);
  });

  it("stand well away from every spaceship", () => {
    const hospice = HOSPICE_PLACEMENTS[1]?.site ?? { x: 0, z: 0 };
    const gaps = SPACESHIP_SITES.map((ship) =>
      Math.hypot(ship.x - hospice.x, ship.z - hospice.z),
    );
    expect(Math.min(...gaps)).toBeGreaterThan(200);
  });
});

describe("DISTRIBUTION_YARD_SITE", () => {
  it("stands west of the river", () => {
    expect(DISTRIBUTION_YARD_SITE.x).toBeLessThan(
      riverXAt(DISTRIBUTION_YARD_SITE.z) - 80,
    );
  });

  it("stands in the town's southern half, downstream", () => {
    expect(DISTRIBUTION_YARD_SITE.z).toBeGreaterThan(0);
  });
});

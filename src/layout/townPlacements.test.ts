import { describe, expect, it } from "vitest";
import { CIVIC_BUILDINGS } from "./civicBuildings";
import {
  distanceFromRadialLine,
  footprintCorners,
  isInsideFootprint,
} from "./footprintCorners";
import { HOUSE_GROUP_PLOT } from "./houseGroupPlan";
import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "./parliamentPlan";
import { placeInSite } from "./polarPlacement";
import { MAIN_PATH_ANGLES } from "./radialRoutes";
import { riverXAt, SHORE_Z } from "./siteGeography";
import { SPECIALIST_STORE_PLOTS } from "./specialistStorePlots";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PAVING,
  DISTRIBUTION_YARD_PLACEMENTS,
  DISTRIBUTION_YARD_SITE,
  GATHERING_GROUND,
  HOSPICE_PLACEMENTS,
  SPACESHIP_SITES,
  SPECIALIST_STORE_PLACEMENTS,
} from "./townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  CIVIC_RING,
  GATHERING_GROUND_M2,
  HOUSE_OF_SPIRITS_RADIUS_M,
  MAIN_PATH_WIDTH_M,
  TOWN_RADIUS_M,
} from "./townDimensions";

const distanceFromCentre = ({ x, z }: { x: number; z: number }) =>
  Math.hypot(x, z);

const CIVIC_CORNERS = CIVIC_PLACEMENTS.flatMap(({ use, site }) =>
  footprintCorners(CIVIC_BUILDINGS[use], site),
);

const SHIP_DISTANCES = SPACESHIP_SITES.map(distanceFromCentre);

const PARLIAMENT_CORNERS = PARLIAMENT_WINGS.flatMap((wing) =>
  footprintCorners(wing, placeInSite(wing, PARLIAMENT_SITE)),
);

describe("CIVIC_PLACEMENTS", () => {
  it("keeps every town-wide building inside the lane around the civic ring", () => {
    expect(Math.max(...CIVIC_CORNERS.map(distanceFromCentre))).toBeLessThan(
      CIVIC_RING.outerRadius,
    );
  });

  it("keeps every town-wide building off the street around the square", () => {
    expect(Math.min(...CIVIC_CORNERS.map(distanceFromCentre))).toBeGreaterThan(
      CIVIC_RING.innerRadius,
    );
  });

  it("keeps every town-wide building clear of the avenues", () => {
    const clearances = CIVIC_CORNERS.flatMap((corner) =>
      MAIN_PATH_ANGLES.map((angle) => distanceFromRadialLine(corner, angle)),
    );
    expect(Math.min(...clearances)).toBeGreaterThan(MAIN_PATH_WIDTH_M / 2 + 3);
  });
});

describe("the parliament", () => {
  it("stands within the central square", () => {
    expect(
      Math.max(...PARLIAMENT_CORNERS.map(distanceFromCentre)),
    ).toBeLessThan(CENTRAL_SQUARE_RADIUS_M);
  });

  it("leaves a forecourt between its porch and the House of Spirits", () => {
    const porchFront =
      PARLIAMENT_SITE.z + PARLIAMENT_PORCH.z + PARLIAMENT_PORCH.depth / 2;
    expect(-HOUSE_OF_SPIRITS_RADIUS_M - porchFront).toBeGreaterThan(12);
  });

  it("keeps its chamber within the central square", () => {
    expect(-PARLIAMENT_SITE.z + PARLIAMENT_CHAMBER.radius).toBeLessThan(
      CENTRAL_SQUARE_RADIUS_M,
    );
  });
});

describe("GATHERING_GROUND", () => {
  it("covers the plan's gathering area", () => {
    const { angle, innerRadius, outerRadius } = GATHERING_GROUND;
    expect((angle / 2) * (outerRadius ** 2 - innerRadius ** 2)).toBeCloseTo(
      GATHERING_GROUND_M2,
    );
  });

  it("stays within the civic ring", () => {
    expect(GATHERING_GROUND.outerRadius).toBeLessThan(CIVIC_RING.outerRadius);
  });
});

describe("SPECIALIST_STORE_PLACEMENTS", () => {
  it("keeps every store building on its plot", () => {
    const corners = SPECIALIST_STORE_PLACEMENTS.flatMap(({ use, site }) =>
      footprintCorners(CIVIC_BUILDINGS[use], site),
    );
    const offPlot = corners.filter(
      (corner) =>
        !SPECIALIST_STORE_PLOTS.some((plot) =>
          isInsideFootprint(corner, HOUSE_GROUP_PLOT, plot.site),
        ),
    );
    expect(offPlot).toEqual([]);
  });
});

describe("SPACESHIP_SITES", () => {
  it("stands one ship at the end of each avenue", () => {
    expect(SPACESHIP_SITES).toHaveLength(MAIN_PATH_ANGLES.length);
  });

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

describe("the distribution yard", () => {
  const pavingCorners = footprintCorners(
    DISTRIBUTION_YARD_PAVING,
    DISTRIBUTION_YARD_SITE,
  );

  it("stands west of the river", () => {
    expect(DISTRIBUTION_YARD_SITE.x).toBeLessThan(
      riverXAt(DISTRIBUTION_YARD_SITE.z) - 80,
    );
  });

  it("stands in the town's southern half, downstream", () => {
    expect(DISTRIBUTION_YARD_SITE.z).toBeGreaterThan(0);
  });

  it("lies outside the town", () => {
    expect(Math.min(...pavingCorners.map(distanceFromCentre))).toBeGreaterThan(
      TOWN_RADIUS_M,
    );
  });

  it("keeps its buildings on the paving", () => {
    const reach = DISTRIBUTION_YARD_PLACEMENTS.flatMap(({ use, site }) =>
      footprintCorners(CIVIC_BUILDINGS[use], site),
    ).map(({ z }) => Math.abs(z - DISTRIBUTION_YARD_SITE.z));
    expect(Math.max(...reach)).toBeLessThanOrEqual(
      DISTRIBUTION_YARD_PAVING.depth / 2,
    );
  });
});

import { describe, expect, it } from "vitest";
import { landShares, STREET_RULES } from "./landShares";
import { measureLandKinds } from "./measureLandKinds";
import { measureHousing } from "./housingMeasures";
import { PLAN_FIGURES } from "./planFigures";

/** Sampling the whole town takes a few seconds, so the tests below share one measurement. */
const AREAS = measureLandKinds(2);
const TOTAL_HA = [...AREAS.values()].reduce((sum, area) => sum + area, 0) / 1e4;

const isWithin = (range: { min: number; max: number }) => (value: number) =>
  value >= range.min && value <= range.max;

describe("measureLandKinds", () => {
  it("covers about 70 ha of built area", () => {
    expect(TOTAL_HA).toSatisfy(isWithin(PLAN_FIGURES.builtAreaHa));
  });

  it("houses 135–150 people per ha", () => {
    expect(measureHousing().residentsHoused / TOTAL_HA).toSatisfy(
      isWithin(PLAN_FIGURES.peoplePerHa),
    );
  });

  describe("when the greenways and the ring boulevard count as streets", () => {
    const shares = landShares(AREAS, STREET_RULES.withGreenRoutes);

    it("gives at least 30% of the land to streets and paths", () => {
      expect(shares.streets).toBeGreaterThanOrEqual(
        PLAN_FIGURES.streetShareMin,
      );
    });

    it("keeps 15–20% of the land as open public space", () => {
      expect(shares.openSpace).toSatisfy(isWithin(PLAN_FIGURES.openSpaceShare));
    });
  });
});

import { describe, expect, it } from "vitest";
import { measureHousing, residentsPerNeighbourhood } from "./housingMeasures";
import { PLAN_FIGURES } from "./planFigures";

describe("measureHousing", () => {
  it("counts the plan's 104 house groups", () => {
    expect(measureHousing().houseGroupCount).toBe(PLAN_FIGURES.houseGroupCount);
  });

  it("counts about 730 clusters", () => {
    expect(measureHousing().clusterCount).toBeCloseTo(
      PLAN_FIGURES.clusterCount,
      -1,
    );
  });

  it("houses all but a handful of the 10,000 people", () => {
    expect(measureHousing().residentsHoused).toBeGreaterThan(
      0.99 * PLAN_FIGURES.population,
    );
  });

  it("puts 12–14 people in each cluster", () => {
    const { min, max } = PLAN_FIGURES.peoplePerCluster;
    expect(measureHousing().peoplePerCluster).toSatisfy(
      (people: number) => people >= min && people <= max,
    );
  });

  it("gives each person 30–35 m² of floor space, counting the common house", () => {
    const { min, max } = PLAN_FIGURES.floorAreaPerPersonM2;
    expect(measureHousing().floorAreaPerPersonM2).toSatisfy(
      (area: number) => area >= min && area <= max,
    );
  });
});

describe("residentsPerNeighbourhood", () => {
  it("puts about 1,000 people in every neighbourhood", () => {
    const { min, max } = PLAN_FIGURES.neighbourhoodSize;
    expect(
      residentsPerNeighbourhood().every(
        (people) => people >= min && people <= max,
      ),
    ).toBe(true);
  });
});

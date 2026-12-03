import { describe, expect, it } from "vitest";
import { EDGE_PATH_WIDTH_M } from "../layout/townRoutes";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { PLAN_FIGURES } from "./planFigures";
import { farthestHomeDistance, longestWalksToCentre } from "./walkingMeasures";

describe("farthestHomeDistance", () => {
  it("keeps every house group's plot inside the path around the town's edge", () => {
    expect(farthestHomeDistance()).toBeLessThanOrEqual(
      TOWN_RADIUS_M - EDGE_PATH_WIDTH_M,
    );
  });
});

describe("longestWalksToCentre", () => {
  it("keeps every home within 10 minutes' walk of the centre at 0.8 m/s", () => {
    expect(longestWalksToCentre().toCentreMinutes).toBeLessThanOrEqual(
      PLAN_FIGURES.longestWalkMinutes,
    );
  });
});

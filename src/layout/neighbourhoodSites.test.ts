import { describe, expect, it } from "vitest";
import { NEIGHBOURHOODS } from "./neighbourhoodSites";
import {
  HOUSE_GROUP_COUNT,
  HOUSE_GROUP_INNER_LIMIT_M,
  NEIGHBOURHOOD_COUNT,
  TOWN_RADIUS_M,
} from "./townDimensions";

const HOUSE_GROUPS = NEIGHBOURHOODS.flatMap((n) => n.houseGroups);
const distances = HOUSE_GROUPS.map(({ x, z }) => Math.hypot(x, z));

describe("NEIGHBOURHOODS", () => {
  it("lays out one per sector", () => {
    expect(NEIGHBOURHOODS).toHaveLength(NEIGHBOURHOOD_COUNT);
  });

  it("houses every house group the town needs", () => {
    expect(HOUSE_GROUPS).toHaveLength(HOUSE_GROUP_COUNT);
  });

  it("keeps every house group beyond the town-wide buildings", () => {
    expect(Math.min(...distances)).toBeGreaterThan(HOUSE_GROUP_INNER_LIMIT_M);
  });

  it("keeps every house group within the town", () => {
    expect(Math.max(...distances)).toBeLessThan(TOWN_RADIUS_M);
  });
});

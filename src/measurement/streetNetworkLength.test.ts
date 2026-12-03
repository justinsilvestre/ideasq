import { describe, expect, it } from "vitest";
import { TOWN_RADIUS_M } from "../layout/townDimensions";
import { streetNetworkLength } from "./streetNetworkLength";

/** UN-Habitat's least length of streets per km² [26]. */
const LEAST_KM_PER_KM2 = 18;

describe("streetNetworkLength", () => {
  it("gives the town at least 18 km of streets per km²", () => {
    const areaKm2 = (Math.PI * TOWN_RADIUS_M ** 2) / 1e6;
    expect(streetNetworkLength() / 1000 / areaKm2).toBeGreaterThanOrEqual(
      LEAST_KM_PER_KM2,
    );
  });
});

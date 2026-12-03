import { describe, expect, it } from "vitest";
import { buildingPlace, groundPlace, SLICE_PLACES } from "./slicePlaces";

const clusterHouse = {
  x: 10,
  z: -4,
  width: 18,
  depth: 11,
  storeys: 2,
  use: "home",
} as const;

describe("buildingPlace", () => {
  it("names a home as a cluster house", () => {
    expect(buildingPlace(clusterHouse).name).toBe("Cluster house");
  });

  it("describes the building's footprint and storeys", () => {
    expect(buildingPlace(clusterHouse).size).toBe("18 × 11 m, 2 storeys");
  });

  it("speaks of a single storey in the singular", () => {
    expect(buildingPlace({ ...clusterHouse, storeys: 1 }).size).toBe(
      "18 × 11 m, 1 storey",
    );
  });

  it("covers the building's footprint", () => {
    expect(buildingPlace(clusterHouse)).toMatchObject({
      x: 10,
      z: -4,
      width: 18,
      depth: 11,
    });
  });

  it("shows its label above the building's roof", () => {
    const place = buildingPlace(clusterHouse);
    expect(place.labelY).toBeGreaterThan(place.height);
  });
});

describe("groundPlace", () => {
  it("describes an open ground by its size", () => {
    expect(
      groundPlace("Square", { x: 0, z: 0, width: 44, depth: 50 }).size,
    ).toBe("44 × 50 m");
  });
});

describe("SLICE_PLACES", () => {
  it("includes the square", () => {
    expect(SLICE_PLACES.some((place) => place.name === "Square")).toBe(true);
  });
});

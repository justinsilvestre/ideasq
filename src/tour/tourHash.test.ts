import { describe, expect, it } from "vitest";
import { hashOfStop, isExploreHash, stopInHash, viewIdOf } from "./tourHash";

describe("stopInHash", () => {
  it("reads a tour stop from a tour hash", () => {
    expect(stopInHash("#tour/court")).toEqual({ route: "tour", id: "court" });
  });

  it("reads a place from a places hash", () => {
    expect(stopInHash("#places/school")).toEqual({
      route: "places",
      id: "school",
    });
  });

  it("reads the overview from an empty hash", () => {
    expect(stopInHash("")).toEqual({ route: "tour", id: "overview" });
  });

  it("reads the overview from a bare hash sign", () => {
    expect(stopInHash("#")).toEqual({ route: "tour", id: "overview" });
  });

  it("ignores a hash that belongs to neither route", () => {
    expect(stopInHash("#somewhere-else")).toBeUndefined();
  });

  it("decodes an escaped id", () => {
    expect(stopInHash("#tour/central%20storage")?.id).toBe("central storage");
  });
});

describe("isExploreHash", () => {
  it("recognises the hash for free exploration", () => {
    expect(isExploreHash("#explore")).toBe(true);
  });

  it("rejects a tour hash", () => {
    expect(isExploreHash("#tour/court")).toBe(false);
  });
});

describe("hashOfStop", () => {
  it("writes a building's stop as a tour hash", () => {
    expect(hashOfStop("tour", "court")).toBe("#tour/court");
  });

  it("writes a place as a places hash", () => {
    expect(hashOfStop("places", "school")).toBe("#places/school");
  });

  it("writes the overview as an empty hash", () => {
    expect(hashOfStop("tour", "overview")).toBe("");
  });
});

describe("viewIdOf", () => {
  it("names a tour stop by its own id", () => {
    expect(viewIdOf("tour", "court")).toBe("court");
  });

  it("names a place by its route and id", () => {
    expect(viewIdOf("places", "school")).toBe("places/school");
  });
});

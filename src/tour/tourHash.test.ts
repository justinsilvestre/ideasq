import { describe, expect, it } from "vitest";
import { hashOfStop, isExploreHash, stopIdInHash } from "./tourHash";

describe("stopIdInHash", () => {
  it("reads the stop's id from a tour hash", () => {
    expect(stopIdInHash("#tour/court")).toBe("court");
  });

  it("reads the overview from an empty hash", () => {
    expect(stopIdInHash("")).toBe("overview");
  });

  it("reads the overview from a bare hash sign", () => {
    expect(stopIdInHash("#")).toBe("overview");
  });

  it("ignores a hash that does not belong to the tour", () => {
    expect(stopIdInHash("#somewhere-else")).toBeUndefined();
  });

  it("decodes an escaped id", () => {
    expect(stopIdInHash("#tour/central%20storage")).toBe("central storage");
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
    expect(hashOfStop("court")).toBe("#tour/court");
  });

  it("writes the overview as an empty hash", () => {
    expect(hashOfStop("overview")).toBe("");
  });
});

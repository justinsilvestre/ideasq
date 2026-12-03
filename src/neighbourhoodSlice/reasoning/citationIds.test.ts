import { describe, expect, it } from "vitest";
import { citationIds } from "./citationIds";

describe("citationIds", () => {
  it("finds citation numbers in order of first appearance", () => {
    expect(citationIds("Paths [52], halls [35][21].")).toEqual([52, 35, 21]);
  });

  it("lists each citation once", () => {
    expect(citationIds("[21] and again [21]")).toEqual([21]);
  });

  it("reads citations across several texts", () => {
    expect(citationIds("[13]", "[14][13]")).toEqual([13, 14]);
  });
});

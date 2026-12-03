import { describe, expect, it } from "vitest";
import { easeInOut, interpolateView } from "./glideProgress";

const FROM = { position: [0, 100, 0], target: [0, 0, 0] } as const;
const TO = { position: [100, 200, 50], target: [10, 0, -10] } as const;

describe("easeInOut", () => {
  it("starts at zero", () => {
    expect(easeInOut(0)).toBe(0);
  });

  it("ends at one", () => {
    expect(easeInOut(1)).toBe(1);
  });

  it("passes the halfway mark at the middle", () => {
    expect(easeInOut(0.5)).toBeCloseTo(0.5);
  });

  it("starts slowly", () => {
    expect(easeInOut(0.1)).toBeLessThan(0.1);
  });

  it("holds at one past the end", () => {
    expect(easeInOut(1.5)).toBe(1);
  });
});

describe("interpolateView", () => {
  it("returns the starting position at the start", () => {
    expect(interpolateView(FROM, TO, 0).position).toEqual([0, 100, 0]);
  });

  it("returns the final target at the end", () => {
    expect(interpolateView(FROM, TO, 1).target).toEqual([10, 0, -10]);
  });

  it("returns the midpoint halfway", () => {
    expect(interpolateView(FROM, TO, 0.5).position).toEqual([50, 150, 25]);
  });
});

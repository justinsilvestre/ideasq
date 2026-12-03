import { describe, expect, it } from "vitest";
import { riverXAt, unterracedHeightAt } from "../../layout/siteGeography";
import { lakeShoreZAt } from "./lakeShore";
import { isWoodedAt, surfaceHeightAt, woodlandAt } from "./forestCover";

describe("isWoodedAt", () => {
  it("leaves the river's valley floor in the mountains open", () => {
    expect(isWoodedAt(riverXAt(-1500), -1500)).toBe(false);
  });

  it("leaves the town's surroundings open", () => {
    expect(isWoodedAt(0, -550)).toBe(false);
  });

  it("woods the plain east of the river, downstream of the town", () => {
    expect(isWoodedAt(1000, 400)).toBe(true);
  });

  it("leaves the beach open", () => {
    expect(isWoodedAt(-2500, lakeShoreZAt(-2500) - 10)).toBe(false);
  });
});

describe("woodlandAt", () => {
  it("changes smoothly, with no jumps between points a metre apart", () => {
    const steps = Array.from({ length: 2000 }, (_, index) => {
      const x = -3000 + index;
      return Math.abs(woodlandAt(x + 1, -300) - woodlandAt(x, -300));
    });
    expect(Math.max(...steps)).toBeLessThan(5);
  });
});

describe("surfaceHeightAt", () => {
  it("raises the forest's canopy above the mountainside", () => {
    expect(surfaceHeightAt(0, -2500)).toBeGreaterThan(
      unterracedHeightAt(0, -2500) + 5,
    );
  });
});

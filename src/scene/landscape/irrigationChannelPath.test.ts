import { describe, expect, it } from "vitest";
import { riverXAt, terrainHeightAt } from "../../layout/siteGeography";
import { irrigationChannelPath, terraceMiddleZ } from "./irrigationChannelPath";

describe("terraceMiddleZ", () => {
  it("finds a point on the terrace at the given height", () => {
    expect(terrainHeightAt(0, terraceMiddleZ(0, 80)!)).toBe(80);
  });
});

describe("irrigationChannelPath", () => {
  it("stays west of the river", () => {
    const pointsOnOrEastOfRiver = irrigationChannelPath(80).filter(
      ([x, , z]) => x >= riverXAt(z),
    );
    expect(pointsOnOrEastOfRiver).toEqual([]);
  });

  it("runs along the terrace at the given height", () => {
    const pointsOffTerrace = irrigationChannelPath(80).filter(
      ([x, , z]) => terrainHeightAt(x, z) !== 80,
    );
    expect(pointsOffTerrace).toEqual([]);
  });
});

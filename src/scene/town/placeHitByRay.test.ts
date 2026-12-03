import { describe, expect, it } from "vitest";
import { placeHitByRay } from "./placeHitByRay";

const box = (name: string, x: number, z: number, rotation = 0) => ({
  name,
  x,
  z,
  rotation,
  width: 20,
  depth: 2,
  height: 10,
});

/** A ray pointing straight down onto the ground at a point. */
const downAt = (x: number, z: number) => ({
  origin: [x, 100, z] as const,
  direction: [0, -1, 0] as const,
});

describe("placeHitByRay", () => {
  it("picks the place whose box the ray passes through", () => {
    expect(placeHitByRay(downAt(5, 0), [box("hall", 0, 0)])?.name).toBe("hall");
  });

  it("picks nothing when the ray passes beside every box", () => {
    expect(placeHitByRay(downAt(0, 5), [box("hall", 0, 0)])).toBeUndefined();
  });

  it("picks the place nearest along the ray", () => {
    const ray = {
      origin: [-100, 5, 0] as const,
      direction: [1, 0, 0] as const,
    };
    expect(
      placeHitByRay(ray, [box("far", 50, 0), box("near", 0, 0)])?.name,
    ).toBe("near");
  });

  it("picks nothing behind the ray's origin", () => {
    const ray = { origin: [100, 5, 0] as const, direction: [1, 0, 0] as const };
    expect(placeHitByRay(ray, [box("hall", 0, 0)])).toBeUndefined();
  });

  describe("when a box is turned a quarter round", () => {
    it("is hit along its turned length", () => {
      expect(
        placeHitByRay(downAt(0, 8), [box("hall", 0, 0, Math.PI / 2)])?.name,
      ).toBe("hall");
    });

    it("is missed across its former length", () => {
      expect(
        placeHitByRay(downAt(8, 0), [box("hall", 0, 0, Math.PI / 2)]),
      ).toBeUndefined();
    });
  });
});

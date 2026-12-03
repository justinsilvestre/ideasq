import { describe, expect, it } from "vitest";
import {
  createPlainGroundGeometry,
  meadowPatchAt,
} from "./plainGroundGeometry";

describe("createPlainGroundGeometry", () => {
  it("gives every vertex a colour", () => {
    const geometry = createPlainGroundGeometry(1000, 100);
    expect(geometry.attributes.color!.count).toBe(
      geometry.attributes.position!.count,
    );
  });

  it("lies flat at ground level", () => {
    const positions = createPlainGroundGeometry(1000, 100).attributes.position!;
    const heights = Array.from({ length: positions.count }, (_, index) =>
      Math.abs(positions.getY(index)),
    );
    expect(Math.max(...heights)).toBeLessThan(1e-6);
  });
});

describe("meadowPatchAt", () => {
  it("stays between -1 and 1", () => {
    const values = Array.from({ length: 500 }, (_, index) =>
      meadowPatchAt(index * 37, index * -53),
    );
    expect(values.every((value) => Math.abs(value) <= 1)).toBe(true);
  });
});

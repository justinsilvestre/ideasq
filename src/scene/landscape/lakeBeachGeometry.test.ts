import { describe, expect, it } from "vitest";
import { createLakeBeachGeometry } from "./lakeBeachGeometry";
import { LAKE_SURFACE_Y } from "./lakeGeometry";

describe("createLakeBeachGeometry", () => {
  it("faces up", () => {
    const normals = createLakeBeachGeometry().attributes.normal!;
    expect(normals.getY(0)).toBeCloseTo(1);
  });

  it("lies below the water", () => {
    expect(Math.max(...heightsOf(createLakeBeachGeometry()))).toBeLessThan(
      LAKE_SURFACE_Y,
    );
  });
});

function heightsOf(geometry: ReturnType<typeof createLakeBeachGeometry>) {
  const positions = geometry.attributes.position!;
  return Array.from({ length: positions.count }, (_, index) =>
    positions.getY(index),
  );
}

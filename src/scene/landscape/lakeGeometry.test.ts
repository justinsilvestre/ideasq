import { describe, expect, it } from "vitest";
import type { BufferGeometry } from "three";
import {
  createLakeBeachGeometry,
  createLakeGeometry,
  LAKE_HALF_WIDTH_M,
  LAKE_SURFACE_Y,
} from "./lakeGeometry";
import { lakeShoreZAt } from "./lakeShore";

function columnOf(geometry: BufferGeometry, axis: "X" | "Y" | "Z") {
  const positions = geometry.attributes.position!;
  return Array.from({ length: positions.count }, (_, index) =>
    positions[`get${axis}`](index),
  );
}

describe("createLakeGeometry", () => {
  it("lies flat at the lake's surface height", () => {
    const heights = columnOf(createLakeGeometry(), "Y");
    expect(
      Math.max(...heights.map((y) => Math.abs(y - LAKE_SURFACE_Y))),
    ).toBeLessThan(0.001);
  });

  it("faces up", () => {
    const normals = createLakeGeometry().attributes.normal!;
    expect(normals.getY(0)).toBeCloseTo(1);
  });

  it("reaches the lake's eastern end", () => {
    expect(Math.max(...columnOf(createLakeGeometry(), "X"))).toBe(
      LAKE_HALF_WIDTH_M,
    );
  });

  it("starts at the shore", () => {
    const geometry = createLakeGeometry();
    const x = geometry.attributes.position!.getX(0);
    expect(geometry.attributes.position!.getZ(0)).toBeCloseTo(
      lakeShoreZAt(x),
      3,
    );
  });

  it("is lighter at the shore than far out", () => {
    const colours = createLakeGeometry().attributes.color!;
    const brightnessAt = (index: number) =>
      colours.getX(index) + colours.getY(index) + colours.getZ(index);
    expect(brightnessAt(0)).toBeGreaterThan(brightnessAt(5));
  });
});

describe("createLakeBeachGeometry", () => {
  it("faces up", () => {
    const normals = createLakeBeachGeometry().attributes.normal!;
    expect(normals.getY(0)).toBeCloseTo(1);
  });

  it("lies below the water", () => {
    expect(Math.max(...columnOf(createLakeBeachGeometry(), "Y"))).toBeLessThan(
      LAKE_SURFACE_Y,
    );
  });
});

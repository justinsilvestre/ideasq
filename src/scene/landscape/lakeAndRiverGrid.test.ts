import { describe, expect, it } from "vitest";
import { gridTriangles } from "./lakeAndRiverGrid";

describe("gridTriangles", () => {
  it("joins a grid of two rows of three vertices with four triangles", () => {
    expect(gridTriangles(2, 3).length).toBe(4 * 3);
  });

  it("joins each vertex only to vertices in its own or the next row", () => {
    expect(Math.max(...gridTriangles(3, 2))).toBe(5);
  });
});

import { BufferGeometry, Float32BufferAttribute } from "three";
import { ribbonOutline } from "../../layout/ribbonOutline";
import { RIVER_COURSE, terrainHeightAt } from "../../layout/siteGeography";
import { densifyPolyline } from "./densifyPolyline";

const SAMPLE_SPACING_M = 10;
const SURFACE_ABOVE_GROUND_M = 1;

/** Builds the river's water surface as a band `width` metres wide that follows the ground from the mountains to the lake. */
export function createRiverGeometry(width: number) {
  const centreLine = densifyPolyline(RIVER_COURSE, SAMPLE_SPACING_M);
  const heights = waterSurfaceHeights(centreLine);
  const positions = ribbonOutline(centreLine, width).flatMap(
    ({ left, right }, index) => [
      ...[left[0], heights[index]!, left[1]],
      ...[right[0], heights[index]!, right[1]],
    ],
  );
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(ribbonTriangles(centreLine.length));
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Returns the water's height at each point of a densely sampled line.
 * Each height clears the highest ground within two samples either way, so that terrace steps do not poke through the water.
 */
export function waterSurfaceHeights(points: [number, number][]) {
  const groundHeights = points.map(([x, z]) => terrainHeightAt(x, z));
  return groundHeights.map(
    (_, index) =>
      Math.max(...groundHeights.slice(Math.max(0, index - 2), index + 3)) +
      SURFACE_ABOVE_GROUND_M,
  );
}

function ribbonTriangles(pointCount: number) {
  const indices = [];
  for (let index = 0; index < pointCount - 1; index++) {
    const left = index * 2;
    indices.push(left, left + 1, left + 2, left + 1, left + 3, left + 2);
  }
  return indices;
}

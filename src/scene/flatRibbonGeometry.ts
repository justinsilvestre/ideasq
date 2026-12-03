import { BufferGeometry, Float32BufferAttribute } from "three";
import { ribbonOutline } from "../layout/ribbonOutline";
import { ribbonTriangles } from "./ribbonTriangles";

/** Builds a level band `width` metres wide that follows a line through `points`, given as [x, z], at height `y`. */
export function flatRibbonGeometry(
  points: [number, number][],
  width: number,
  y: number,
) {
  const positions = ribbonOutline(points, width).flatMap(({ left, right }) => [
    ...[left[0], y, left[1]],
    ...[right[0], y, right[1]],
  ]);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(ribbonTriangles(points.length));
  geometry.computeVertexNormals();
  return geometry;
}

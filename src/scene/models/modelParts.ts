import type { BufferGeometry } from "three";
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** A point or size in metres, as x, y and z. */
export type Vector = [number, number, number];

/**
 * Gives a geometry a single colour per vertex and moves it into place, so that it can be merged with parts of other colours.
 * Merged parts draw as one mesh, whose material must set `vertexColors`.
 */
export function part(
  geometry: BufferGeometry,
  colour: string,
  at: Vector = [0, 0, 0],
) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  flat.deleteAttribute("uv");
  if (!flat.getAttribute("normal")) flat.computeVertexNormals();
  const { r, g, b } = new Color(colour);
  const count = flat.getAttribute("position").count;
  const colours = Array.from({ length: count }, () => [r, g, b]).flat();
  flat.setAttribute("color", new Float32BufferAttribute(colours, 3));
  return flat.translate(...at);
}

/** Returns a box of the given size, centred on `at`. */
export function box(size: Vector, at: Vector, colour: string) {
  return part(new BoxGeometry(...size), colour, at);
}

/** Returns an upright cylinder standing with its base at `at`. */
export function column(
  radius: number,
  height: number,
  at: Vector,
  colour: string,
) {
  const geometry = new CylinderGeometry(radius * 0.88, radius, height, 8);
  return part(geometry, colour, [at[0], at[1] + height / 2, at[2]]);
}

/** Merges parts into one geometry. */
export function mergeParts(parts: BufferGeometry[]) {
  return mergeGeometries(parts) as BufferGeometry;
}

/** Returns a triangular gable of the given width, height and depth, with its base centred on `at`. */
export function pediment(size: Vector, at: Vector, colour: string) {
  const geometry = new BoxGeometry(...size);
  const positions = geometry.getAttribute("position");
  for (let index = 0; index < positions.count; index++) {
    if (positions.getY(index) > 0) positions.setX(index, 0);
  }
  geometry.computeVertexNormals();
  return part(geometry, colour, [at[0], at[1] + size[1] / 2, at[2]]);
}

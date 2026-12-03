import { PlaneGeometry } from "three";

/** Returns a rectangle lying flat on the ground, so that instances of it turn about the vertical axis. */
export function flatPlane(width: number, depth: number) {
  return new PlaneGeometry(width, depth).rotateX(-Math.PI / 2);
}

import type { Random } from "../../createSeededRandom";
import { randomBetween } from "../../createSeededRandom";
import type { InstanceSite } from "./InstancedBuildings";

const CROWN_COLOURS = ["#4f8a3c", "#5d9645", "#437a38", "#6aa04c", "#5a8f52"];

/** Returns a tree at a point, with a crown radius between `minSize` and `maxSize` metres and one of a few greens. */
export function treeAt(
  point: { x: number; z: number },
  random: Random,
  [minSize, maxSize]: [number, number] = [2.2, 3.4],
): InstanceSite {
  return {
    x: point.x,
    z: point.z,
    rotation: randomBetween(random, 0, Math.PI),
    scale: randomBetween(random, minSize, maxSize),
    color: CROWN_COLOURS[Math.floor(random() * CROWN_COLOURS.length)],
  };
}

/** Returns the point `radius` metres from the town centre along `angle`, moved `offset` metres to the side. */
export function besideRadial(angle: number, radius: number, offset: number) {
  return {
    x: Math.cos(angle) * radius - Math.sin(angle) * offset,
    z: Math.sin(angle) * radius + Math.cos(angle) * offset,
  };
}

/** Returns numbers from `from` up to `to`, `step` apart. */
export function steps(from: number, to: number, step: number) {
  const count = Math.max(0, Math.floor((to - from) / step) + 1);
  return Array.from({ length: count }, (_, index) => from + index * step);
}

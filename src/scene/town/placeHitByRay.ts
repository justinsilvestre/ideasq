type Vector = readonly [number, number, number];

/** A named place's box: centred on `x` and `z`, turned `rotation` radians about the vertical, and standing on the ground. */
export type PlaceBox = {
  name: string;
  x: number;
  z: number;
  rotation: number;
  width: number;
  depth: number;
  height: number;
};

/** Returns the place whose box a ray meets first, if it meets any. */
export function placeHitByRay<Box extends PlaceBox>(
  ray: { origin: Vector; direction: Vector },
  boxes: readonly Box[],
) {
  let nearest: Box | undefined;
  let nearestDistance = Infinity;
  for (const box of boxes) {
    const distance = distanceAlongRayTo(box, ray);
    if (distance === undefined || distance >= nearestDistance) continue;
    nearest = box;
    nearestDistance = distance;
  }
  return nearest;
}

/**
 * Measures how far along the ray it first enters the box, or returns undefined if it misses.
 * The ray is turned into the box's own frame, where the box is aligned with the axes, and clipped against each pair of faces in turn.
 */
function distanceAlongRayTo(
  box: PlaceBox,
  { origin, direction }: { origin: Vector; direction: Vector },
) {
  const cos = Math.cos(box.rotation);
  const sin = Math.sin(box.rotation);
  const toLocal = (x: number, z: number) =>
    [cos * x - sin * z, sin * x + cos * z] as const;
  const [originX, originZ] = toLocal(origin[0] - box.x, origin[2] - box.z);
  const [directionX, directionZ] = toLocal(direction[0], direction[2]);
  const slabs = [
    [originX, directionX, -box.width / 2, box.width / 2],
    [origin[1], direction[1], 0, box.height],
    [originZ, directionZ, -box.depth / 2, box.depth / 2],
  ] as const;
  let enter = 0;
  let exit = Infinity;
  for (const [start, step, low, high] of slabs) {
    if (step === 0) {
      if (start < low || start > high) return undefined;
      continue;
    }
    const [near, far] = [(low - start) / step, (high - start) / step].sort(
      (a, b) => a - b,
    );
    enter = Math.max(enter, near ?? 0);
    exit = Math.min(exit, far ?? Infinity);
  }
  return enter <= exit ? enter : undefined;
}

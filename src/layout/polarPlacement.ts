/**
 * A position and a turn about the vertical axis, in metres and radians.
 * Coordinates follow the scene: x runs east and z runs south.
 */
export type Site = { x: number; z: number; rotation: number };

/** Returns the point `radius` metres from the town centre at `angle`, measured from east toward south. */
export function pointAtAngle(angle: number, radius: number) {
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
}

/** Returns the rotation that turns a plan's front, its +z side, toward the town centre from `angle`. */
export function rotationFacingCentre(angle: number) {
  return Math.atan2(-Math.cos(angle), -Math.sin(angle));
}

/** Returns a site at `angle` and `radius`, turned to face the town centre. */
export function siteAt(angle: number, radius: number) {
  return {
    ...pointAtAngle(angle, radius),
    rotation: rotationFacingCentre(angle),
  } satisfies Site;
}

/** Moves an item from a plan's own coordinates into the town's, given where the plan stands. */
export function placeInSite(
  item: { x: number; z: number; rotation?: number },
  site: Site,
): Site {
  const cos = Math.cos(site.rotation);
  const sin = Math.sin(site.rotation);
  return {
    x: site.x + item.x * cos + item.z * sin,
    z: site.z - item.x * sin + item.z * cos,
    rotation: site.rotation + (item.rotation ?? 0),
  };
}

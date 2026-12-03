import { BufferAttribute, Color, PlaneGeometry } from "three";

const MEADOW_PALETTE = ["#94ae6f", "#a3b97a", "#8ea86c"].map(
  (hex) => new Color(hex),
);

/**
 * Builds the level ground of the plain as a square `size` metres across, lying flat,
 * with vertices `spacing` metres apart, coloured in broad, faint patches of meadow.
 */
export function createPlainGroundGeometry(size: number, spacing: number) {
  const divisions = Math.round(size / spacing);
  const geometry = new PlaneGeometry(size, size, divisions, divisions);
  geometry.rotateX(-Math.PI / 2);
  const positions = geometry.attributes.position!;
  const colours = new Float32Array(positions.count * 3);
  for (let index = 0; index < positions.count; index++)
    meadowColourAt(positions.getX(index), positions.getZ(index)).toArray(
      colours,
      index * 3,
    );
  geometry.setAttribute("color", new BufferAttribute(colours, 3));
  return geometry;
}

/** Returns the colour of open meadow at a point, lusher or drier in broad patches. */
export function meadowColourAt(x: number, z: number) {
  const [plain, lush, dry] = MEADOW_PALETTE as [Color, Color, Color];
  const patch = meadowPatchAt(x, z);
  return patch < 0
    ? new Color().lerpColors(dry, plain, patch + 1)
    : new Color().lerpColors(plain, lush, patch);
}

/** Returns a smooth value between -1 and 1 that varies over a few hundred metres, marking drier and lusher patches. */
export function meadowPatchAt(x: number, z: number) {
  return (
    0.6 * Math.sin(x / 210 + Math.sin(z / 330)) * Math.cos(z / 170 - x / 520) +
    0.4 * Math.sin((x + z) / 95)
  );
}

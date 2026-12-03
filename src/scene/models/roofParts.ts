import { BufferGeometry, Float32BufferAttribute } from "three";
import { hippedRoofGeometry } from "../hippedRoofGeometry";
import type { Vector } from "./modelParts";
import { box, part } from "./modelParts";

/**
 * Roofs for a `width` × `depth` building whose walls stop `y` metres up.
 * Each returns parts to merge into the building's model.
 */

/** Returns a hipped roof reaching `overhang` metres past the walls, rising `pitch` metres per metre from the eaves. */
export function hippedRoof(
  size: { width: number; depth: number; y: number },
  pitch: number,
  overhang: number,
  colour: string,
) {
  const length = Math.max(size.width, size.depth) + 2 * overhang;
  const span = Math.min(size.width, size.depth) + 2 * overhang;
  const geometry = hippedRoofGeometry(length, span, (span / 2) * pitch);
  if (size.depth > size.width) geometry.rotateY(Math.PI / 2);
  return [part(geometry, colour, [0, size.y, 0])];
}

/** Returns a roof with its ridge along x, a `rise` metres above the eaves, and gable walls in the colour `wall`. */
export function gabledRoof(
  size: { width: number; depth: number; y: number },
  rise: number,
  overhang: number,
  colours: { roof: string; wall: string },
) {
  const L = size.width / 2 + overhang;
  const S = size.depth / 2 + overhang;
  const w = size.width / 2;
  const d = size.depth / 2;
  const gableRise = (rise * d) / S;
  const slopes = triangles([
    [
      [-L, 0, S],
      [L, 0, S],
      [L, rise, 0],
    ],
    [
      [-L, 0, S],
      [L, rise, 0],
      [-L, rise, 0],
    ],
    [
      [L, 0, -S],
      [-L, 0, -S],
      [-L, rise, 0],
    ],
    [
      [L, 0, -S],
      [-L, rise, 0],
      [L, rise, 0],
    ],
  ]);
  const gables = triangles([
    [
      [w, 0, -d],
      [w, gableRise, 0],
      [w, 0, d],
    ],
    [
      [-w, 0, -d],
      [-w, 0, d],
      [-w, gableRise, 0],
    ],
  ]);
  return [
    part(slopes, colours.roof, [0, size.y, 0]),
    part(gables, colours.wall, [0, size.y, 0]),
  ];
}

/**
 * Returns a sawtooth roof of `teeth` ridges running along x, each with a glazed upright face toward −z
 * and a slope `rise` metres tall falling toward +z, as on a workshop lit from the north.
 */
export function sawtoothRoof(
  size: { width: number; depth: number; y: number },
  teeth: number,
  rise: number,
  colours: { roof: string; wall: string; glass: string },
) {
  const L = size.width / 2;
  const pitch = size.depth / teeth;
  return Array.from({ length: teeth }, (_, index) => {
    const z0 = -size.depth / 2 + index * pitch;
    const z1 = z0 + pitch;
    const slope = triangles([
      [
        [-L, 0, z1],
        [L, 0, z1],
        [L, rise, z0],
      ],
      [
        [-L, 0, z1],
        [L, rise, z0],
        [-L, rise, z0],
      ],
    ]);
    const ends = triangles([
      [
        [L, 0, z0],
        [L, rise, z0],
        [L, 0, z1],
      ],
      [
        [-L, 0, z0],
        [-L, 0, z1],
        [-L, rise, z0],
      ],
    ]);
    return [
      part(slope, colours.roof, [0, size.y, 0]),
      part(ends, colours.wall, [0, size.y, 0]),
      box(
        [size.width - 0.4, rise - 0.3, 0.2],
        [0, size.y + rise / 2, z0],
        colours.glass,
      ),
    ];
  }).flat();
}

/** Returns a flat roof behind a low parapet. */
export function flatRoof(
  size: { width: number; depth: number; y: number },
  colours: { roof: string; parapet: string },
) {
  const { width, depth, y } = size;
  const parapet = (length: number, at: Vector, alongX: boolean) =>
    box(alongX ? [length, 1, 0.45] : [0.45, 1, length], at, colours.parapet);
  return [
    box([width - 0.4, 0.3, depth - 0.4], [0, y + 0.15, 0], colours.roof),
    parapet(width + 0.3, [0, y + 0.5, depth / 2], true),
    parapet(width + 0.3, [0, y + 0.5, -depth / 2], true),
    parapet(depth, [width / 2, y + 0.5, 0], false),
    parapet(depth, [-width / 2, y + 0.5, 0], false),
  ];
}

function triangles(list: [Vector, Vector, Vector][]) {
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(list.flat(2), 3),
  );
  geometry.computeVertexNormals();
  return geometry;
}

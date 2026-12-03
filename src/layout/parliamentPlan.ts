import { CENTRAL_SQUARE_RADIUS_M } from "./townDimensions";

/**
 * The parliament: a round, domed chamber for the 22 members and the public, after the round table of Liechtenstein's Landtag,
 * between two office wings, with a columned porch facing the square. Its sizes are our choice.
 * Positions are relative to the chamber's centre, with the porch toward +z.
 */
export const PARLIAMENT_CHAMBER = { radius: 11, wallHeight: 13 };

export const PARLIAMENT_WINGS = [-22, 22].map((x) => ({
  x,
  z: 0,
  width: 22,
  depth: 12,
  storeys: 2,
}));

export const PARLIAMENT_PORCH = {
  z: 13.5,
  width: 24,
  depth: 5,
  columnCount: 6,
  columnHeight: 9,
};

/** The parliament closes the north side of the square, on the line from the mountains to the lake. */
export const PARLIAMENT_SITE = {
  x: 0,
  z: -(CENTRAL_SQUARE_RADIUS_M - 19),
  rotation: 0,
};

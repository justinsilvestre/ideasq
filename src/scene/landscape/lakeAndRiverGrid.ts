import { BufferGeometry, Color, Float32BufferAttribute } from "three";

/** A vertex of a grid, as its position [x, y, z], its colour and, where the surface fades out, its opacity. */
export type GridVertex = {
  position: [number, number, number];
  colour: Color;
  opacity?: number;
};

/**
 * Builds a vertex-coloured surface from rows of vertices that all have the same length.
 * Where any vertex has an opacity, the colours carry opacity too, for a material that draws vertex colours with transparency.
 * The surface faces up when each row runs to the right of the direction the rows advance in, as seen from above.
 */
export function createGridGeometry(rows: GridVertex[][]) {
  const vertices = rows.flat();
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(
      vertices.flatMap((vertex) => vertex.position),
      3,
    ),
  );
  const hasOpacity = vertices.some((vertex) => vertex.opacity !== undefined);
  geometry.setAttribute(
    "color",
    new Float32BufferAttribute(
      vertices.flatMap((vertex) => [
        ...vertex.colour.toArray(),
        ...(hasOpacity ? [vertex.opacity ?? 1] : []),
      ]),
      hasOpacity ? 4 : 3,
    ),
  );
  geometry.setIndex(gridTriangles(rows.length, rows[0]?.length ?? 0));
  geometry.computeVertexNormals();
  return geometry;
}

/** Returns the triangle indices joining each row of a grid's vertices to the next. */
export function gridTriangles(rowCount: number, columnCount: number) {
  const indices = [];
  for (let row = 0; row < rowCount - 1; row++) {
    for (let column = 0; column < columnCount - 1; column++) {
      const corner = row * columnCount + column;
      const below = corner + columnCount;
      indices.push(corner, corner + 1, below, corner + 1, below + 1, below);
    }
  }
  return indices;
}

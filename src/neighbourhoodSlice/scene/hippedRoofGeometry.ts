import { BufferGeometry, Float32BufferAttribute } from "three";

/**
 * Builds a hipped roof whose base is a `length` × `span` rectangle on the xz plane, with its ridge along x.
 * A roof shorter than it is wide comes to a point.
 */
export function hippedRoofGeometry(length: number, span: number, rise: number) {
  const halfLength = length / 2;
  const halfSpan = span / 2;
  const halfRidge = Math.max(0, (length - span) / 2);
  const a = [-halfLength, 0, -halfSpan];
  const b = [halfLength, 0, -halfSpan];
  const c = [halfLength, 0, halfSpan];
  const d = [-halfLength, 0, halfSpan];
  const westRidge = [-halfRidge, rise, 0];
  const eastRidge = [halfRidge, rise, 0];
  // Each triangle winds counter-clockwise when seen from outside the roof.
  const triangles = [
    [d, c, eastRidge],
    [d, eastRidge, westRidge],
    [b, a, westRidge],
    [b, westRidge, eastRidge],
    [c, b, eastRidge],
    [a, d, westRidge],
    [a, b, c],
    [a, c, d],
  ];
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(triangles.flat(2), 3),
  );
  geometry.computeVertexNormals();
  return geometry;
}

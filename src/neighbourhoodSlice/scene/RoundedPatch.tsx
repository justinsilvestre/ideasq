import { useMemo } from "react";
import { Shape } from "three";
import type { Rect } from "../layout/sitePlan";

/** Lays a flat rectangle with rounded corners on the ground. */
export function RoundedPatch({
  rect,
  radius,
  height,
  color,
}: {
  rect: Rect;
  radius: number;
  height: number;
  color: string;
}) {
  const shape = useMemo(
    () => roundedRectShape(rect.width, rect.depth, radius),
    [rect.width, rect.depth, radius],
  );
  return (
    <mesh
      position={[rect.x, height, rect.z]}
      rotation-x={-Math.PI / 2}
      receiveShadow
    >
      <shapeGeometry args={[shape, 8]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function roundedRectShape(width: number, depth: number, radius: number) {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const shape = new Shape();
  shape.moveTo(-halfWidth + radius, -halfDepth);
  shape.lineTo(halfWidth - radius, -halfDepth);
  shape.quadraticCurveTo(halfWidth, -halfDepth, halfWidth, -halfDepth + radius);
  shape.lineTo(halfWidth, halfDepth - radius);
  shape.quadraticCurveTo(halfWidth, halfDepth, halfWidth - radius, halfDepth);
  shape.lineTo(-halfWidth + radius, halfDepth);
  shape.quadraticCurveTo(-halfWidth, halfDepth, -halfWidth, halfDepth - radius);
  shape.lineTo(-halfWidth, -halfDepth + radius);
  shape.quadraticCurveTo(
    -halfWidth,
    -halfDepth,
    -halfWidth + radius,
    -halfDepth,
  );
  return shape;
}

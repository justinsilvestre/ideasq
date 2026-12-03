import { useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

/** Draws a winding footpath through the given ground points, given as [x, z] pairs. */
export function FootPath({
  points,
  width,
  color,
}: {
  points: [number, number][];
  width: number;
  color: string;
}) {
  const curve = useMemo(
    () => new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, 0, z))),
    [points],
  );
  // A tube squashed flat makes a ribbon with softly rounded edges.
  return (
    <mesh position-y={0.12} scale-y={0.03} receiveShadow>
      <tubeGeometry args={[curve, 64, width / 2, 8, false]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

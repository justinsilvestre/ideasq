/** Draws a straight strip on the ground running out from the town centre at `angle`, between two distances from it. */
export function RadialStrip({
  angle,
  from,
  to,
  width,
  y,
  color,
}: {
  angle: number;
  from: number;
  to: number;
  width: number;
  y: number;
  color: string;
}) {
  const middle = (from + to) / 2;
  return (
    <mesh
      position={[Math.cos(angle) * middle, y, Math.sin(angle) * middle]}
      rotation={[-Math.PI / 2, 0, -angle]}
      receiveShadow
    >
      <planeGeometry args={[to - from, width]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

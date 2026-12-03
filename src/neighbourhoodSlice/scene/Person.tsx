const BODY_RADIUS_M = 0.22;
const BODY_LENGTH_M = 1;
const HEAD_RADIUS_M = 0.14;

/** Draws a simple figure 1.7 m tall, as a rounded body and a head, to show the scene's scale. */
export function Person({
  x,
  z,
  color,
}: {
  x: number;
  z: number;
  color: string;
}) {
  const bodyHeight = BODY_LENGTH_M + 2 * BODY_RADIUS_M;
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={bodyHeight / 2} castShadow>
        <capsuleGeometry args={[BODY_RADIUS_M, BODY_LENGTH_M, 4, 10]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position-y={bodyHeight + HEAD_RADIUS_M} castShadow>
        <sphereGeometry args={[HEAD_RADIUS_M, 12, 8]} />
        <meshStandardMaterial color="#e2b48f" />
      </mesh>
    </group>
  );
}

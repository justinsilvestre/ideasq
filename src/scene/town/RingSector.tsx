/**
 * Draws a flat piece of a ring on the ground, centred on the town centre:
 * the part between two distances from the centre, spanning `angle` radians about the direction `centreAngle`.
 * Angles are measured from east toward south.
 */
export function RingSector({
  innerRadius,
  outerRadius,
  centreAngle = 0,
  angle = Math.PI * 2,
  y,
  color,
}: {
  innerRadius: number;
  outerRadius: number;
  centreAngle?: number;
  angle?: number;
  y: number;
  color: string;
}) {
  const segments = Math.max(8, Math.ceil((angle / (Math.PI * 2)) * 160));
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y} receiveShadow>
      {/* The ring is drawn in the xy plane, where angles run the other way once it lies on the ground. */}
      <ringGeometry
        args={[
          innerRadius,
          outerRadius,
          segments,
          1,
          -(centreAngle + angle / 2),
          angle,
        ]}
      />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

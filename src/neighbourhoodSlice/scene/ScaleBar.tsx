import { GroundNote } from "./GroundNote";

const SEGMENT_M = 2;
const SEGMENT_COUNT = 5;
const SEGMENT_COLORS = ["#4f4a45", "#fbf6ec"];

/** Lays a 10 m scale bar of alternating 2 m bands on the ground, starting at its west end. */
export function ScaleBar({ x, z }: { x: number; z: number }) {
  const length = SEGMENT_M * SEGMENT_COUNT;
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: SEGMENT_COUNT }, (_, index) => (
        <mesh key={index} position={[(index + 0.5) * SEGMENT_M, 0.12, 0]}>
          <boxGeometry args={[SEGMENT_M, 0.2, 0.8]} />
          <meshStandardMaterial
            color={SEGMENT_COLORS[index % SEGMENT_COLORS.length]}
          />
        </mesh>
      ))}
      <GroundNote position={[length / 2, 0.3, 1.8]}>10 m</GroundNote>
    </group>
  );
}

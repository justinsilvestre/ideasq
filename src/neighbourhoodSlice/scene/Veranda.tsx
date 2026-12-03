const DEPTH_M = 2.6;
const ROOF_HEIGHT_M = 3;
const POST_SPACING_M = 3.2;
const WOOD_COLOR = "#f3e6cf";

/**
 * Draws a ground-floor veranda along one long side of a building that runs along x:
 * a raised deck, a row of slim posts, and a shading roof.
 * `wallOffset` is the distance from the building's centre to that wall, and `side` picks the +z or −z wall.
 */
export function Veranda({
  length,
  wallOffset,
  side,
}: {
  length: number;
  wallOffset: number;
  side: 1 | -1;
}) {
  const centreZ = side * (wallOffset + DEPTH_M / 2);
  const postZ = side * (wallOffset + DEPTH_M - 0.3);
  const postCount = Math.max(2, Math.round(length / POST_SPACING_M) + 1);
  const postSpacing = (length - 0.6) / (postCount - 1);
  return (
    <group>
      <mesh position={[0, 0.15, centreZ]} receiveShadow>
        <boxGeometry args={[length, 0.3, DEPTH_M]} />
        <meshStandardMaterial color="#e6d2ad" />
      </mesh>
      {Array.from({ length: postCount }, (_, index) => (
        <mesh
          key={index}
          position={[
            -length / 2 + 0.3 + index * postSpacing,
            ROOF_HEIGHT_M / 2,
            postZ,
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.14, 0.14, ROOF_HEIGHT_M, 8]} />
          <meshStandardMaterial color={WOOD_COLOR} />
        </mesh>
      ))}
      <mesh
        position={[0, ROOF_HEIGHT_M + 0.1, centreZ]}
        rotation-x={side * 0.12}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[length + 0.4, 0.2, DEPTH_M + 0.4]} />
        <meshStandardMaterial color="#c9d8c0" />
      </mesh>
    </group>
  );
}

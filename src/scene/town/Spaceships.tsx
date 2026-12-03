import { SPACESHIP_SITES } from "../../layout/townPlacements";

const HULL_RADIUS_M = 9;
const HULL_HEIGHT_M = 48;
const NOSE_HEIGHT_M = 18;
const FIN_COUNT = 4;

/**
 * Draws the five spaceships standing upright at the ends of the main paths, each on a paved clearing.
 * Their real sizes are not yet known; these are illustrative.
 */
export function Spaceships() {
  return SPACESHIP_SITES.map((site, index) => (
    <group key={index} position={[site.x, 0, site.z]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.7}>
        <circleGeometry args={[28, 40]} />
        <meshStandardMaterial color="#d8d2c4" />
      </mesh>
      <mesh position-y={HULL_HEIGHT_M / 2 + 4}>
        <cylinderGeometry
          args={[HULL_RADIUS_M, HULL_RADIUS_M * 1.1, HULL_HEIGHT_M, 32]}
        />
        <meshStandardMaterial color="#dfe4ea" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position-y={HULL_HEIGHT_M + 4 + NOSE_HEIGHT_M / 2}>
        <coneGeometry args={[HULL_RADIUS_M, NOSE_HEIGHT_M, 32]} />
        <meshStandardMaterial color="#b9534a" />
      </mesh>
      {Array.from({ length: FIN_COUNT }, (_, fin) => (
        <mesh
          key={fin}
          rotation-y={(fin / FIN_COUNT) * Math.PI * 2}
          position-y={8}
        >
          <boxGeometry args={[HULL_RADIUS_M * 3.4, 16, 1.2]} />
          <meshStandardMaterial color="#9aa6b2" />
        </mesh>
      ))}
    </group>
  ));
}

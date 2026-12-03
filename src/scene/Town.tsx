import { Line } from "@react-three/drei";
import { sectorBoundaryAngles } from "../layout/sectorBoundaryAngles";
import {
  CENTRAL_SQUARE_RADIUS_M,
  NEIGHBOURHOOD_COUNT,
  TOWN_RADIUS_M,
} from "../layout/townDimensions";

// Small heights keep the flat layers from flickering against each other.
const TOWN_HEIGHT_M = 0.5;
const SQUARE_HEIGHT_M = 1;
const LINE_HEIGHT_M = 1.5;

/** Shows the town's built area, its central square, and the boundaries between neighbourhoods. */
export function Town() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={TOWN_HEIGHT_M} receiveShadow>
        <circleGeometry args={[TOWN_RADIUS_M, 96]} />
        <meshStandardMaterial color="#e8e2d0" />
      </mesh>
      <mesh
        rotation-x={-Math.PI / 2}
        position-y={SQUARE_HEIGHT_M}
        receiveShadow
      >
        <circleGeometry args={[CENTRAL_SQUARE_RADIUS_M, 48]} />
        <meshStandardMaterial color="#c9a98a" />
      </mesh>
      {sectorBoundaryAngles(NEIGHBOURHOOD_COUNT).map((angle) => (
        <Line
          key={angle}
          points={[
            [
              Math.cos(angle) * CENTRAL_SQUARE_RADIUS_M,
              LINE_HEIGHT_M,
              Math.sin(angle) * CENTRAL_SQUARE_RADIUS_M,
            ],
            [
              Math.cos(angle) * TOWN_RADIUS_M,
              LINE_HEIGHT_M,
              Math.sin(angle) * TOWN_RADIUS_M,
            ],
          ]}
          color="#a8a08a"
          lineWidth={1.5}
        />
      ))}
    </group>
  );
}

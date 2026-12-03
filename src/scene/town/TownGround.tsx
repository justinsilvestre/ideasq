import { Line } from "@react-three/drei";
import { sectorBoundaryAngles } from "../../layout/sectorBoundaryAngles";
import { MAIN_PATH_ANGLES } from "../../layout/townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  HOUSE_GROUP_INNER_LIMIT_M,
  MAIN_PATH_WIDTH_M,
  NEIGHBOURHOOD_COUNT,
  RING_ROAD_WIDTH_M,
  SECTOR_START_ANGLE,
  TOWN_RADIUS_M,
} from "../../layout/townDimensions";

const PATH_COLOR = "#d9c7a4";

/** How far beyond the town edge each main path runs, to its spaceship. */
const PATH_OVERRUN_M = 30;

/**
 * Draws the town's ground and its routes: ring roads around the square, between the town-wide buildings
 * and the neighbourhoods, and along the town edge for deliveries; the main paths; and faint neighbourhood boundaries.
 */
export function TownGround() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.5} receiveShadow>
        <circleGeometry args={[TOWN_RADIUS_M, 128]} />
        <meshStandardMaterial color="#ebe3cf" />
      </mesh>
      <RingRoad radius={CENTRAL_SQUARE_RADIUS_M + RING_ROAD_WIDTH_M / 2} />
      <RingRoad radius={HOUSE_GROUP_INNER_LIMIT_M - RING_ROAD_WIDTH_M / 2} />
      <RingRoad radius={TOWN_RADIUS_M - RING_ROAD_WIDTH_M / 2} />
      {MAIN_PATH_ANGLES.map((angle) => (
        <MainPath key={angle} angle={angle} />
      ))}
      {sectorBoundaryAngles(NEIGHBOURHOOD_COUNT, SECTOR_START_ANGLE).map(
        (angle) => (
          <Line
            key={angle}
            points={[
              [
                Math.cos(angle) * HOUSE_GROUP_INNER_LIMIT_M,
                0.75,
                Math.sin(angle) * HOUSE_GROUP_INNER_LIMIT_M,
              ],
              [
                Math.cos(angle) * TOWN_RADIUS_M,
                0.75,
                Math.sin(angle) * TOWN_RADIUS_M,
              ],
            ]}
            color="#b8ab8e"
            lineWidth={1}
            dashed
            dashSize={8}
            gapSize={6}
          />
        ),
      )}
    </group>
  );
}

function RingRoad({ radius }: { radius: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={0.7}>
      <ringGeometry
        args={[
          radius - RING_ROAD_WIDTH_M / 2,
          radius + RING_ROAD_WIDTH_M / 2,
          128,
        ]}
      />
      <meshStandardMaterial color={PATH_COLOR} />
    </mesh>
  );
}

function MainPath({ angle }: { angle: number }) {
  const start = CENTRAL_SQUARE_RADIUS_M;
  const end = TOWN_RADIUS_M + PATH_OVERRUN_M;
  const middle = (start + end) / 2;
  return (
    <mesh
      position={[Math.cos(angle) * middle, 0.72, Math.sin(angle) * middle]}
      rotation={[-Math.PI / 2, 0, -angle]}
    >
      <planeGeometry args={[end - start, MAIN_PATH_WIDTH_M]} />
      <meshStandardMaterial color={PATH_COLOR} />
    </mesh>
  );
}

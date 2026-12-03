import { SHORE_Z } from "../../layout/siteGeography";
import { WATER_COLOUR } from "./waterColour";

const LAKE_WIDTH_M = 12_000;
const LAKE_DEPTH_M = 6_000;
const SHORE_STRIP_DEPTH_M = 15;

/** Draws the lake south of the town and the public sandy shore along its edge. */
export function Lake() {
  return (
    <>
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, 0.3, SHORE_Z + LAKE_DEPTH_M / 2]}
      >
        <planeGeometry args={[LAKE_WIDTH_M, LAKE_DEPTH_M]} />
        <meshStandardMaterial color={WATER_COLOUR} roughness={0.2} />
      </mesh>
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, 0.15, SHORE_Z - SHORE_STRIP_DEPTH_M / 2]}
        receiveShadow
      >
        <planeGeometry args={[LAKE_WIDTH_M, SHORE_STRIP_DEPTH_M]} />
        <meshStandardMaterial color="#e3d3a4" />
      </mesh>
    </>
  );
}

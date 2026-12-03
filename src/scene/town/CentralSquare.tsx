import { GATHERING_GROUND, PARLIAMENT_SITE } from "../../layout/townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  PARLIAMENT_RADIUS_M,
  PARLIAMENT_WALL_HEIGHT_M as PARLIAMENT_WALL_M,
} from "../../layout/townDimensions";
import { HouseOfSpirits } from "./HouseOfSpirits";

const { centreAngle, angle, innerRadius, outerRadius } = GATHERING_GROUND;

/**
 * Draws the central square with the House of Spirits at its centre and the round parliament beside it,
 * and the open gathering ground across the ring road toward the lake.
 */
export function CentralSquare() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={1} receiveShadow>
        <circleGeometry args={[CENTRAL_SQUARE_RADIUS_M, 64]} />
        <meshStandardMaterial color="#e9dcc2" />
      </mesh>
      {/* The ring is drawn in the xy plane, where angles run the other way once it lies on the ground. */}
      <mesh rotation-x={-Math.PI / 2} position-y={0.9} receiveShadow>
        <ringGeometry
          args={[
            innerRadius,
            outerRadius,
            48,
            1,
            -(centreAngle + angle / 2),
            angle,
          ]}
        />
        <meshStandardMaterial color="#cfe0a8" />
      </mesh>
      <HouseOfSpirits />
      <group position={[PARLIAMENT_SITE.x, 0, PARLIAMENT_SITE.z]}>
        <mesh position-y={PARLIAMENT_WALL_M / 2}>
          <cylinderGeometry
            args={[
              PARLIAMENT_RADIUS_M,
              PARLIAMENT_RADIUS_M,
              PARLIAMENT_WALL_M,
              40,
            ]}
          />
          <meshStandardMaterial color="#f2ede3" />
        </mesh>
        <mesh position-y={PARLIAMENT_WALL_M}>
          <sphereGeometry
            args={[
              PARLIAMENT_RADIUS_M * 0.8,
              32,
              12,
              0,
              Math.PI * 2,
              0,
              Math.PI / 2,
            ]}
          />
          <meshStandardMaterial color="#6f9aa8" />
        </mesh>
      </group>
    </group>
  );
}

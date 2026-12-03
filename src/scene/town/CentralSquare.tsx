import { GATHERING_GROUND } from "../../layout/townPlacements";
import { CENTRAL_SQUARE_RADIUS_M } from "../../layout/townDimensions";
import { PAVING_COLOUR } from "./groundColours";
import { HouseOfSpirits } from "./HouseOfSpirits";
import { Parliament } from "./Parliament";
import { RingSector } from "./RingSector";

/** Bands of darker paving that mark distances from the House of Spirits across the square. */
const PAVING_BAND_RADII = [44, 62];

/**
 * Draws the central square with the House of Spirits at its centre and the parliament on its north side,
 * and the open gathering ground that fans out from its south side toward the lake.
 */
export function CentralSquare() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.9} receiveShadow>
        <circleGeometry args={[CENTRAL_SQUARE_RADIUS_M, 96]} />
        <meshStandardMaterial color={PAVING_COLOUR} />
      </mesh>
      {PAVING_BAND_RADII.map((radius) => (
        <RingSector
          key={radius}
          innerRadius={radius}
          outerRadius={radius + 1.2}
          y={0.93}
          color="#d2c19a"
        />
      ))}
      <RingSector {...GATHERING_GROUND} y={0.8} color="#cfe0a8" />
      <HouseOfSpirits />
      <Parliament />
    </group>
  );
}

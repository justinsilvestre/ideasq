import { SQUARE_PAVING_Y } from "../../layout/centralSquarePlan";
import { GATHERING_GROUND } from "../../layout/townPlacements";
import { CENTRAL_SQUARE_RADIUS_M } from "../../layout/townDimensions";
import { PAVING_COLOUR } from "./groundColours";
import { HouseOfSpirits } from "./HouseOfSpirits";
import { Parliament } from "./Parliament";
import { RingSector } from "./RingSector";
import { SquareFurniture } from "./SquareFurniture";
import { SquarePaving } from "./SquarePaving";

/**
 * Draws the central square with the House of Spirits at its centre and the parliament on its north side,
 * its patterned paving, basins, benches, lamps and people,
 * and the open gathering ground that fans out from its south side toward the lake.
 */
export function CentralSquare() {
  return (
    <group>
      <mesh
        rotation-x={-Math.PI / 2}
        position-y={SQUARE_PAVING_Y}
        receiveShadow
      >
        <circleGeometry args={[CENTRAL_SQUARE_RADIUS_M, 96]} />
        <meshStandardMaterial color={PAVING_COLOUR} />
      </mesh>
      <SquarePaving />
      <RingSector {...GATHERING_GROUND} y={0.8} color="#cfe0a8" />
      <SquareFurniture />
      <HouseOfSpirits />
      <Parliament />
    </group>
  );
}

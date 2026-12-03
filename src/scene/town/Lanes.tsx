import { useMemo } from "react";
import { ROW_LANES } from "../../layout/townRoutes";
import { LANE_WIDTH_M } from "../../layout/townDimensions";
import { flatPlane } from "./flatPlane";
import { LANE_COLOUR } from "./groundColours";
import { Instances } from "./InstancedBuildings";

/** Draws the lanes between the plots of each row, by which delivery vans reach every house group. */
export function Lanes() {
  const geometries = useMemo(
    () => ROW_LANES.map(({ radial }) => flatPlane(LANE_WIDTH_M, radial)),
    [],
  );
  return ROW_LANES.map(({ sites }, index) => (
    <Instances key={index} geometry={geometries[index]!} sites={sites} y={0.7}>
      <meshStandardMaterial color={LANE_COLOUR} />
    </Instances>
  ));
}

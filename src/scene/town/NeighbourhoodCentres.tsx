import { useMemo } from "react";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  NEIGHBOURHOOD_SQUARE_PLAN,
  NEIGHBOURHOODS,
} from "../../layout/neighbourhoodSites";
import { placeInSite } from "../../layout/polarPlacement";
import { flatPlane } from "./flatPlane";
import { InstancedBuildings, Instances } from "./InstancedBuildings";

const CENTRE_SITES = NEIGHBOURHOODS.map((n) => n.centre);

const ROOF_COLORS = {
  hall: "#7c8fb0",
  workshop: "#8a9a6a",
  clinic: "#d46a6a",
  distribution: "#e0a63c",
} satisfies Record<(typeof NEIGHBOURHOOD_CENTRE_PLAN)[number]["use"], string>;

/** Draws each neighbourhood's centre: a small square with the meeting hall, workshops, clinic and distribution centre. */
export function NeighbourhoodCentres() {
  const square = useMemo(
    () =>
      flatPlane(
        NEIGHBOURHOOD_SQUARE_PLAN.width,
        NEIGHBOURHOOD_SQUARE_PLAN.depth,
      ),
    [],
  );
  return (
    <group>
      <Instances
        geometry={square}
        sites={CENTRE_SITES.map((site) =>
          placeInSite(NEIGHBOURHOOD_SQUARE_PLAN, site),
        )}
        y={0.8}
      >
        <meshStandardMaterial color="#ecd9b8" />
      </Instances>
      {NEIGHBOURHOOD_CENTRE_PLAN.map((building) => (
        <InstancedBuildings
          key={building.use}
          shape={building}
          sites={CENTRE_SITES.map((site) => placeInSite(building, site))}
          wallColor="#f6e8cf"
          roofColor={ROOF_COLORS[building.use]}
        />
      ))}
    </group>
  );
}

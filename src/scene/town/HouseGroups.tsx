import { useMemo } from "react";
import {
  COURTYARD_PLAN,
  HOUSE_GROUP_PLAN,
  HOUSE_GROUP_PLOT,
} from "../../layout/houseGroupPlan";
import { flatPlane } from "./flatPlane";
import { COURTYARD_COLOUR, PLOT_COLOUR } from "./groundColours";
import {
  HOMEGARDEN_TREE_SITES,
  HOUSE_GROUP_BUILDING_SITES,
  HOUSE_GROUP_SITES,
} from "./houseGroupVariants";
import { InstancedBuildings, Instances } from "./InstancedBuildings";
import { Trees } from "./Trees";

/** Draws every house group in the town: its plot, courtyard homegarden, trees, cluster houses and common house. */
export function HouseGroups() {
  const geometries = useMemo(
    () => ({
      plot: flatPlane(HOUSE_GROUP_PLOT.width, HOUSE_GROUP_PLOT.depth),
      courtyard: flatPlane(COURTYARD_PLAN.width, COURTYARD_PLAN.depth),
    }),
    [],
  );
  return (
    <group>
      <Instances geometry={geometries.plot} sites={HOUSE_GROUP_SITES} y={0.8}>
        <meshStandardMaterial color={PLOT_COLOUR} />
      </Instances>
      <Instances
        geometry={geometries.courtyard}
        sites={HOUSE_GROUP_SITES}
        y={0.9}
      >
        <meshStandardMaterial color={COURTYARD_COLOUR} />
      </Instances>
      <Trees sites={HOMEGARDEN_TREE_SITES} />
      {HOUSE_GROUP_PLAN.map((building, index) => (
        <InstancedBuildings
          key={index}
          shape={building}
          sites={HOUSE_GROUP_BUILDING_SITES[index] ?? []}
          wallColor="#f3dcc0"
        />
      ))}
    </group>
  );
}

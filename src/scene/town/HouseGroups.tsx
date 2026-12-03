import { useMemo } from "react";
import { SphereGeometry } from "three";
import { NEIGHBOURHOODS } from "../../layout/neighbourhoodSites";
import { placeInSite } from "../../layout/polarPlacement";
import {
  COURTYARD_PLAN,
  HOUSE_GROUP_PLAN,
  HOUSE_GROUP_PLOT,
} from "../../neighbourhoodSlice/layout/sitePlan";
import { flatPlane } from "./flatPlane";
import { InstancedBuildings, Instances } from "./InstancedBuildings";

const HOUSE_GROUP_SITES = NEIGHBOURHOODS.flatMap((n) => n.houseGroups);

/** Fruit and shade trees of the homegardens, in a house group's own coordinates. */
const HOMEGARDEN_TREES = [
  [-12, -8],
  [-4, -4],
  [4, -9],
  [11, -3],
  [14, 7],
  [-14, 6],
  [-6, 9],
  [6, 6],
  [27, -22],
  [-28, 12],
] satisfies [number, number][];

const TREE_SITES = HOUSE_GROUP_SITES.flatMap((site) =>
  HOMEGARDEN_TREES.map(([x, z]) => placeInSite({ x, z }, site)),
);

const ROOF_COLORS = {
  home: "#c8664a",
  commonHouse: "#d98b4a",
} satisfies Record<string, string>;

/** Draws every house group in the town: its plot, courtyard homegarden, trees, cluster houses and common house. */
export function HouseGroups() {
  const geometries = useMemo(
    () => ({
      plot: flatPlane(HOUSE_GROUP_PLOT.width, HOUSE_GROUP_PLOT.depth),
      courtyard: flatPlane(COURTYARD_PLAN.width, COURTYARD_PLAN.depth),
      tree: new SphereGeometry(3, 8, 6),
    }),
    [],
  );
  return (
    <group>
      <Instances geometry={geometries.plot} sites={HOUSE_GROUP_SITES} y={0.8}>
        <meshStandardMaterial color="#b5cf8a" />
      </Instances>
      <Instances
        geometry={geometries.courtyard}
        sites={HOUSE_GROUP_SITES}
        y={0.9}
      >
        <meshStandardMaterial color="#8fbb62" />
      </Instances>
      <Instances geometry={geometries.tree} sites={TREE_SITES} y={4}>
        <meshStandardMaterial color="#4f8a3c" />
      </Instances>
      {HOUSE_GROUP_PLAN.map((building, index) => (
        <InstancedBuildings
          key={index}
          shape={building}
          sites={HOUSE_GROUP_SITES.map((site) => placeInSite(building, site))}
          wallColor="#f3dcc0"
          roofColor={
            building.use === "home" ? ROOF_COLORS.home : ROOF_COLORS.commonHouse
          }
        />
      ))}
    </group>
  );
}

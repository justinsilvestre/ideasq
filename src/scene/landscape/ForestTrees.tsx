import { useEffect, useMemo } from "react";
import { IcosahedronGeometry } from "three";
import { Instances } from "../town/InstancedBuildings";
import { forestTreeSites } from "./forestTreeSites";

const FOREST_SEED = 3301;

/** Draws a few crowns along the forests' edges and above their canopy, as faceted shapes too far away for their trunks to show. */
export function ForestTrees() {
  const sites = useMemo(() => forestTreeSites(FOREST_SEED), []);
  const crown = useMemo(
    () => new IcosahedronGeometry(1, 0).scale(1, 0.8, 1),
    [],
  );
  useEffect(() => () => crown.dispose(), [crown]);
  return (
    <Instances geometry={crown} sites={sites} y={0.55}>
      <meshStandardMaterial color="#ffffff" flatShading roughness={0.9} />
    </Instances>
  );
}

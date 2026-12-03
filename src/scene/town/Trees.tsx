import { useMemo } from "react";
import { CylinderGeometry, IcosahedronGeometry } from "three";
import type { InstanceSite } from "./InstancedBuildings";
import { Instances } from "./InstancedBuildings";

/** Draws a tree at every site: a trunk under a faceted crown. A site's scale is the crown's radius in metres. */
export function Trees({ sites }: { sites: InstanceSite[] }) {
  const geometries = useMemo(
    () => ({
      crown: new IcosahedronGeometry(1, 1),
      trunk: new CylinderGeometry(0.09, 0.12, 1, 6),
    }),
    [],
  );
  const trunkSites = useMemo(
    () =>
      sites.map(({ x, z, y, rotation, scale }) => ({
        x,
        z,
        y,
        rotation,
        scale,
      })),
    [sites],
  );
  return (
    <>
      <Instances geometry={geometries.trunk} sites={trunkSites} y={0.5}>
        <meshStandardMaterial color="#7a5c3e" />
      </Instances>
      <Instances geometry={geometries.crown} sites={sites} y={1.55} castShadow>
        <meshStandardMaterial color="#ffffff" flatShading />
      </Instances>
    </>
  );
}

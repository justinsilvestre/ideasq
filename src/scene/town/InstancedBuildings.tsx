import { useLayoutEffect, useMemo, useRef } from "react";
import type { InstancedMesh } from "three";
import { BoxGeometry, Object3D } from "three";
import type { Site } from "../../layout/polarPlacement";
import { hippedRoofGeometry } from "../../neighbourhoodSlice/scene/hippedRoofGeometry";
import { eaveHeightOf } from "../../neighbourhoodSlice/layout/splitIntoHouses";

type Shape = {
  width: number;
  depth: number;
  storeys: number;
  heightM?: number;
};

const EAVE_OVERHANG_M = 1.5;
const ROOF_PITCH = 0.38;

/** Draws many copies of one building, as plain walls under a hipped roof, at each of the given sites. */
export function InstancedBuildings({
  shape,
  sites,
  wallColor,
  roofColor,
}: {
  shape: Shape;
  sites: Site[];
  wallColor: string;
  roofColor: string;
}) {
  const eaveHeight = wallHeightOf(shape);
  const geometries = useMemo(() => buildingGeometries(shape), [shape]);
  return (
    <>
      <Instances geometry={geometries.walls} sites={sites} y={eaveHeight / 2}>
        <meshStandardMaterial color={wallColor} />
      </Instances>
      <Instances geometry={geometries.roof} sites={sites} y={eaveHeight}>
        <meshStandardMaterial color={roofColor} flatShading />
      </Instances>
    </>
  );
}

/** Returns the height of the walls: a hall's own height, or that of its storeys. */
function wallHeightOf(shape: Shape) {
  return shape.heightM ?? eaveHeightOf(shape);
}

function buildingGeometries(shape: Shape) {
  const { width, depth } = shape;
  const walls = new BoxGeometry(width, wallHeightOf(shape), depth);
  const length = Math.max(width, depth) + 2 * EAVE_OVERHANG_M;
  const span = Math.min(width, depth) + 2 * EAVE_OVERHANG_M;
  const roof = hippedRoofGeometry(length, span, (span / 2) * ROOF_PITCH);
  if (depth > width) roof.rotateY(Math.PI / 2);
  return { walls, roof };
}

/** Places one instanced mesh at every site, raised to height `y`. */
export function Instances({
  geometry,
  sites,
  y,
  children,
}: {
  geometry: InstancedMesh["geometry"];
  sites: Site[];
  y: number;
  children: React.ReactNode;
}) {
  const meshRef = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new Object3D();
    sites.forEach((site, index) => {
      dummy.position.set(site.x, y, site.z);
      dummy.rotation.set(0, site.rotation, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [sites, y]);
  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, sites.length]}
      receiveShadow
    >
      {children}
    </instancedMesh>
  );
}

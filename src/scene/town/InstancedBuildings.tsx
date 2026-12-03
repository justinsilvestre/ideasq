import { useLayoutEffect, useMemo, useRef } from "react";
import type { InstancedMesh } from "three";
import { BoxGeometry, Color, Object3D } from "three";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import type { Site } from "../../layout/polarPlacement";
import { hippedRoofGeometry } from "../hippedRoofGeometry";

type Shape = {
  width: number;
  depth: number;
  storeys: number;
  heightM?: number;
};

/**
 * Where one copy stands, with an optional size relative to the geometry, an optional colour of its own,
 * and the height of the ground beneath it where that is not level.
 */
export type InstanceSite = Site & {
  scale?: number;
  color?: string;
  y?: number;
};

const EAVE_OVERHANG_M = 1.5;
const ROOF_PITCH = 0.38;

/**
 * Draws many copies of one building, as plain walls under a hipped roof, at each of the given sites.
 * A site's own colour, where it has one, colours the roof in place of `roofColor`.
 */
export function InstancedBuildings({
  shape,
  sites,
  wallColor,
  roofColor = "#ffffff",
}: {
  shape: Shape;
  sites: InstanceSite[];
  wallColor: string;
  roofColor?: string;
}) {
  const eaveHeight = wallHeightOf(shape);
  const geometries = useMemo(() => buildingGeometries(shape), [shape]);
  const wallSites = useMemo(() => sites.map(withoutColor), [sites]);
  return (
    <>
      <Instances
        geometry={geometries.walls}
        sites={wallSites}
        y={eaveHeight / 2}
        castShadow
      >
        <meshStandardMaterial color={wallColor} />
      </Instances>
      <Instances
        geometry={geometries.roof}
        sites={sites}
        y={eaveHeight}
        castShadow
      >
        <meshStandardMaterial color={roofColor} flatShading />
      </Instances>
    </>
  );
}

function withoutColor({ x, z, rotation, y }: InstanceSite): InstanceSite {
  return { x, z, rotation, y };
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

/**
 * Places one instanced mesh at every site, raised to height `y` times the site's scale above the site's ground.
 * Copies cast shadows only when `castShadow` is set.
 * A `name` lets other parts of the site find the mesh in the scene.
 */
export function Instances({
  geometry,
  sites,
  y,
  castShadow = false,
  name,
  children,
}: {
  geometry: InstancedMesh["geometry"];
  sites: InstanceSite[];
  y: number;
  castShadow?: boolean;
  name?: string;
  children: React.ReactNode;
}) {
  const meshRef = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    if (meshRef.current) placeInstances(meshRef.current, sites, y);
  }, [sites, y]);
  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, sites.length]}
      castShadow={castShadow}
      receiveShadow
      name={name}
    >
      {children}
    </instancedMesh>
  );
}

function placeInstances(mesh: InstancedMesh, sites: InstanceSite[], y: number) {
  const dummy = new Object3D();
  const color = new Color();
  sites.forEach((site, index) => {
    const scale = site.scale ?? 1;
    dummy.position.set(site.x, (site.y ?? 0) + y * scale, site.z);
    dummy.rotation.set(0, site.rotation, 0);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
    if (site.color) mesh.setColorAt(index, color.set(site.color));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
}

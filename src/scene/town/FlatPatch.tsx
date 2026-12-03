import type { Site } from "../../layout/polarPlacement";

/** Draws a flat coloured rectangle on the ground, such as a yard or a paved square. */
export function FlatPatch({
  site,
  width,
  depth,
  y,
  color,
}: {
  site: Site;
  width: number;
  depth: number;
  y: number;
  color: string;
}) {
  return (
    <mesh
      position={[site.x, y, site.z]}
      rotation={[-Math.PI / 2, 0, site.rotation]}
      receiveShadow
    >
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

import { useMemo } from "react";
import { DoubleSide } from "three";
import { SPACESHIP_PLAZA_RADIUS_M } from "../../layout/spaceshipSize";
import { SPACESHIP_SITES } from "../../layout/townPlacements";
import { spaceshipGeometries } from "./spaceshipGeometries";
import { HULL_SINK_M } from "./spaceshipPortal";
import { SPACESHIP_TREE_SITES } from "./spaceshipTreeSites";
import { Trees } from "./Trees";

const PLAZA_Y_M = 0.7;
const PEARL = "#f1eadd";

/**
 * Draws the five ships that carried the settlers, long since settled into the land just outside the town
 * as its cultural houses and archives. Each rests on a round, tree-lined plaza, banked with earth,
 * and opens toward the town through one tall entrance.
 */
export function Spaceships() {
  const geometries = useMemo(() => spaceshipGeometries(), []);
  return (
    <>
      {SPACESHIP_SITES.map((site, index) => (
        <group
          key={index}
          position={[site.x, PLAZA_Y_M, site.z]}
          rotation-y={site.rotation}
        >
          <Spaceship geometries={geometries} />
        </group>
      ))}
      <Trees sites={SPACESHIP_TREE_SITES} />
    </>
  );
}

function Spaceship({
  geometries,
}: {
  geometries: ReturnType<typeof spaceshipGeometries>;
}) {
  return (
    <>
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[SPACESHIP_PLAZA_RADIUS_M, 72]} />
        <meshStandardMaterial color="#e4ddcf" />
      </mesh>
      <mesh geometry={geometries.berm} position-y={0.05}>
        <meshStandardMaterial color="#7fa062" side={DoubleSide} flatShading />
      </mesh>
      <group position-y={-HULL_SINK_M}>
        <mesh geometry={geometries.hull}>
          <meshPhysicalMaterial
            color={PEARL}
            emissive="#6a604f"
            emissiveIntensity={0.5}
            roughness={0.55}
            clearcoat={0.3}
            clearcoatRoughness={0.4}
          />
        </mesh>
        <mesh geometry={geometries.solarSkin}>
          <meshStandardMaterial color="#b4aa99" roughness={0.65} />
        </mesh>
        <mesh geometry={geometries.windows}>
          <meshStandardMaterial
            color="#7d9a9c"
            roughness={0.25}
            side={DoubleSide}
          />
        </mesh>
        <mesh geometry={geometries.portalReveal}>
          <meshStandardMaterial color="#cdc1ad" side={DoubleSide} />
        </mesh>
        <mesh geometry={geometries.portalBack}>
          <meshStandardMaterial
            color="#f4e2bf"
            emissive="#f0c98a"
            emissiveIntensity={0.8}
            side={DoubleSide}
          />
        </mesh>
      </group>
    </>
  );
}

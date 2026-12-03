import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "../../layout/parliamentPlan";
import { InstancedBuildings } from "./InstancedBuildings";

const WALL_COLOUR = "#f2ede3";
const DOME_COLOUR = "#6f9aa8";
const STONE_COLOUR = "#e3dccb";

const { radius, wallHeight } = PARLIAMENT_CHAMBER;
const PORCH = PARLIAMENT_PORCH;
const PLINTH_HEIGHT_M = 1.2;
const LINTEL_HEIGHT_M = 1.4;

const WING_SHAPE = PARLIAMENT_WINGS[0]!;
const WING_SITES = PARLIAMENT_WINGS.map(({ x, z }) => ({ x, z, rotation: 0 }));

const COLUMN_XS = Array.from(
  { length: PORCH.columnCount },
  (_, index) => (index / (PORCH.columnCount - 1) - 0.5) * (PORCH.width - 2),
);

/** Draws the parliament: a round, domed chamber between two wings, with a columned porch facing the square. */
export function Parliament() {
  return (
    <group position={[PARLIAMENT_SITE.x, 0.9, PARLIAMENT_SITE.z]}>
      <mesh position-y={wallHeight / 2}>
        <cylinderGeometry args={[radius, radius, wallHeight, 48]} />
        <meshStandardMaterial color={WALL_COLOUR} />
      </mesh>
      <mesh position-y={wallHeight}>
        <sphereGeometry
          args={[radius * 0.94, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshStandardMaterial color={DOME_COLOUR} />
      </mesh>
      <mesh position-y={wallHeight + radius * 0.94 + 1.2}>
        <cylinderGeometry args={[1.3, 1.6, 2.6, 16]} />
        <meshStandardMaterial color={WALL_COLOUR} />
      </mesh>
      <InstancedBuildings
        shape={WING_SHAPE}
        sites={WING_SITES}
        wallColor={WALL_COLOUR}
        roofColor="#8796a0"
      />
      <Porch />
    </group>
  );
}

function Porch() {
  const lintelY = PLINTH_HEIGHT_M + PORCH.columnHeight + LINTEL_HEIGHT_M / 2;
  return (
    <group position-z={PORCH.z}>
      <mesh position-y={PLINTH_HEIGHT_M / 2} receiveShadow>
        <boxGeometry
          args={[PORCH.width + 4, PLINTH_HEIGHT_M, PORCH.depth + 3]}
        />
        <meshStandardMaterial color={STONE_COLOUR} />
      </mesh>
      {COLUMN_XS.map((x) => (
        <mesh
          key={x}
          position={[x, PLINTH_HEIGHT_M + PORCH.columnHeight / 2, 1]}
        >
          <cylinderGeometry args={[0.55, 0.65, PORCH.columnHeight, 12]} />
          <meshStandardMaterial color={WALL_COLOUR} />
        </mesh>
      ))}
      <mesh position-y={lintelY}>
        <boxGeometry args={[PORCH.width, LINTEL_HEIGHT_M, PORCH.depth]} />
        <meshStandardMaterial color={STONE_COLOUR} />
      </mesh>
    </group>
  );
}

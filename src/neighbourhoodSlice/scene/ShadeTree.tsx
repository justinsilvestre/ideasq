import type { Tree } from "../layout/sitePlan";
import { createSeededRandom, randomBetween } from "../../createSeededRandom";

const CANOPY_COLORS = ["#6f9e4f", "#83b25a", "#79a853"];

/** Draws a broad shade tree, like a rain tree or acacia, with a wide, flat umbrella canopy on a tall trunk. */
export function ShadeTree({ tree, seed }: { tree: Tree; seed: number }) {
  const random = createSeededRandom(seed);
  const trunkHeight = tree.size * randomBetween(random, 1.1, 1.35);
  const canopyRadius = tree.size * randomBetween(random, 1.05, 1.25);
  const tilt = randomBetween(random, -0.08, 0.08);
  return (
    <group position={[tree.x, 0, tree.z]}>
      <mesh position-y={trunkHeight / 2} rotation-z={tilt} castShadow>
        <cylinderGeometry args={[0.25, 0.45, trunkHeight, 6]} />
        <meshStandardMaterial color="#7a5236" />
      </mesh>
      {CANOPY_COLORS.map((color, layer) => (
        <mesh
          key={color}
          position={[
            randomBetween(random, -0.6, 0.6),
            trunkHeight + layer * 0.7,
            randomBetween(random, -0.6, 0.6),
          ]}
          scale={[1, 0.3, 1]}
          castShadow
        >
          <icosahedronGeometry args={[canopyRadius * (1 - layer * 0.22), 2]} />
          <meshStandardMaterial color={color} flatShading />
        </mesh>
      ))}
    </group>
  );
}

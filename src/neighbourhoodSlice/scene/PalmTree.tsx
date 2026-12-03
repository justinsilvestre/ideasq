import type { Tree } from "../layout/sitePlan";
import { createSeededRandom, randomBetween } from "../../createSeededRandom";

const TRUNK_SEGMENT_COUNT = 6;
const FROND_COUNT = 8;

/** Draws a palm with a slender, gently curving trunk and a crown of drooping fronds. */
export function PalmTree({ tree, seed }: { tree: Tree; seed: number }) {
  const random = createSeededRandom(seed);
  const height = tree.size * randomBetween(random, 2, 2.4);
  const lean = randomBetween(random, 0.04, 0.09);
  const heading = randomBetween(random, 0, Math.PI * 2);
  const segmentHeight = height / TRUNK_SEGMENT_COUNT;
  const crownOffset = trunkOffset(TRUNK_SEGMENT_COUNT, segmentHeight, lean);
  return (
    <group position={[tree.x, 0, tree.z]} rotation-y={heading}>
      {Array.from({ length: TRUNK_SEGMENT_COUNT }, (_, index) => (
        <mesh
          key={index}
          position={[
            trunkOffset(index + 0.5, segmentHeight, lean),
            (index + 0.5) * segmentHeight,
            0,
          ]}
          rotation-z={-lean * (index + 0.5)}
          castShadow
        >
          <cylinderGeometry args={[0.22, 0.28, segmentHeight + 0.1, 6]} />
          <meshStandardMaterial color="#a07d5a" />
        </mesh>
      ))}
      <group position={[crownOffset, height, 0]}>
        {Array.from({ length: FROND_COUNT }, (_, index) => (
          <group key={index} rotation-y={(index / FROND_COUNT) * Math.PI * 2}>
            <mesh position={[1.8, -0.5, 0]} rotation-z={-0.5} castShadow>
              <boxGeometry args={[3.8, 0.08, 0.9]} />
              <meshStandardMaterial color="#6e9f58" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Returns how far the trunk has drifted sideways after a number of segments, as it bends a little more each segment. */
function trunkOffset(segments: number, segmentHeight: number, lean: number) {
  return (lean * segmentHeight * segments * segments) / 2;
}

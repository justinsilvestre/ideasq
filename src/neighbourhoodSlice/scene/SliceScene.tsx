import { RoundedBox } from "@react-three/drei";
import { createSeededRandom, randomBetween } from "../createSeededRandom";
import type { Tree } from "../layout/sitePlan";
import {
  BUILDINGS,
  COURTYARD_PATHS,
  COURTYARDS,
  GARDEN_BEDS,
  GROUND,
  PLAY_YARD,
  SQUARE,
  STREETS,
  TREES,
} from "../layout/sitePlan";
import { BuildingModel } from "./BuildingModel";
import { FootPath } from "./FootPath";
import { NorthArrow } from "./NorthArrow";
import { PalmTree } from "./PalmTree";
import { PlaceLabels } from "./PlaceLabels";
import { RoundedPatch } from "./RoundedPatch";
import { ScaleBar } from "./ScaleBar";
import { ShadeTree } from "./ShadeTree";
import { StrollingPeople } from "./StrollingPeople";
import { Sun } from "./Sun";

const TREE_JITTER_M = 2.5;

const LOOSE_TREES = TREES.map((tree, index) => {
  const random = createSeededRandom(100 + index);
  return {
    x: tree.x + randomBetween(random, -TREE_JITTER_M, TREE_JITTER_M),
    z: tree.z + randomBetween(random, -TREE_JITTER_M, TREE_JITTER_M) * 0.5,
    size: tree.size * randomBetween(random, 0.8, 1.25),
  };
}) satisfies Tree[];

const PALM_EVERY = 4;

/** The scale bar's west end, on open ground near the front edge between the lane and the workshops. */
const SCALE_BAR = { x: 2, z: GROUND.z + GROUND.depth / 2 - 4 };

const PATH_COLOR = "#e8d6b0";

/**
 * Pastel houses with deep eaves and shaded verandas on a rounded slab of earth, like a tabletop diorama,
 * with shade trees, a few people, place names, a scale bar, and a north arrow.
 */
export function SliceScene() {
  return (
    <>
      <color attach="background" args={["#f7ead7"]} />
      <hemisphereLight args={["#fff6e5", "#9bb37a", 1.4]} />
      <Sun />
      <RoundedBox
        args={[GROUND.width, 12, GROUND.depth]}
        radius={5}
        smoothness={4}
        position-y={-6.8}
        receiveShadow
      >
        <meshStandardMaterial color="#8a6247" />
      </RoundedBox>
      <RoundedBox
        args={[GROUND.width + 0.6, 1.6, GROUND.depth + 0.6]}
        radius={0.8}
        smoothness={4}
        position-y={-0.8}
        receiveShadow
      >
        <meshStandardMaterial color="#a8c47e" />
      </RoundedBox>
      {STREETS.map((street, index) => (
        <RoundedPatch
          key={index}
          rect={street}
          radius={4}
          height={0.05}
          color={PATH_COLOR}
        />
      ))}
      <RoundedPatch rect={SQUARE} radius={14} height={0.07} color="#ecd9b8" />
      <Fountain x={SQUARE.x} z={SQUARE.z} />
      <PlayYard />
      {COURTYARDS.map((courtyard, index) => (
        <RoundedPatch
          key={index}
          rect={courtyard}
          radius={6}
          height={0.06}
          color="#9dc070"
        />
      ))}
      {COURTYARD_PATHS.map((points, index) => (
        <FootPath key={index} points={points} width={2.4} color={PATH_COLOR} />
      ))}
      {GARDEN_BEDS.map((bed, index) => (
        <RoundedBox
          key={index}
          args={[bed.width, 0.6, bed.depth]}
          radius={0.25}
          position={[bed.x, 0.3, bed.z]}
          receiveShadow
        >
          <meshStandardMaterial color="#7a5a3a" />
        </RoundedBox>
      ))}
      {BUILDINGS.map((building, index) => (
        <BuildingModel key={index} building={building} seed={index + 1} />
      ))}
      {LOOSE_TREES.map((tree, index) =>
        index % PALM_EVERY === PALM_EVERY - 1 ? (
          <PalmTree key={index} tree={tree} seed={200 + index} />
        ) : (
          <ShadeTree key={index} tree={tree} seed={200 + index} />
        ),
      )}
      <StrollingPeople />
      <PlaceLabels />
      <ScaleBar x={SCALE_BAR.x} z={SCALE_BAR.z} />
      <NorthArrow
        x={GROUND.x + GROUND.width / 2 - 8}
        z={GROUND.z + GROUND.depth / 2 - 8}
      />
    </>
  );
}

function PlayYard() {
  return (
    <group>
      <RoundedPatch rect={PLAY_YARD} radius={3} height={0.06} color="#b9d68a" />
      <mesh position={[PLAY_YARD.x - 4, 0.3, PLAY_YARD.z + 4]} receiveShadow>
        <cylinderGeometry args={[3, 3, 0.6, 24]} />
        <meshStandardMaterial color="#efe0b8" />
      </mesh>
      <mesh position={[PLAY_YARD.x + 5, 1.2, PLAY_YARD.z - 5]} castShadow>
        <boxGeometry args={[3, 2.4, 3]} />
        <meshStandardMaterial color="#e0a63c" />
      </mesh>
    </group>
  );
}

function Fountain({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={0.5} castShadow receiveShadow>
        <cylinderGeometry args={[5, 5.4, 1, 32]} />
        <meshStandardMaterial color="#d9c6a3" />
      </mesh>
      <mesh position-y={1.02} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[4.4, 32]} />
        <meshStandardMaterial color="#8ec5d6" />
      </mesh>
      <mesh position-y={2} castShadow>
        <cylinderGeometry args={[0.5, 0.8, 2, 12]} />
        <meshStandardMaterial color="#d9c6a3" />
      </mesh>
    </group>
  );
}

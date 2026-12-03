import { RoundedBox } from "@react-three/drei";
import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import type { Rect } from "../../layout/Rect";
import type { Tree } from "../layout/sitePlan";
import {
  BUILDINGS,
  CLINIC,
  COURTYARD_PATHS,
  COURTYARDS,
  DISTRIBUTION_CENTRE,
  GARDEN_BEDS,
  GROUND,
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
const SQUARE_COLOR = "#ecd9b8";

const CLINIC_SOUTH_Z = CLINIC.z + CLINIC.depth / 2;
const DISTRIBUTION_NORTH_Z =
  DISTRIBUTION_CENTRE.z - DISTRIBUTION_CENTRE.depth / 2;

/** The paved ground between the clinic and the distribution centre, where their verandas face each other. */
const FORECOURT = {
  x: CLINIC.x,
  z: (CLINIC_SOUTH_Z + DISTRIBUTION_NORTH_Z) / 2,
  width: CLINIC.width,
  depth: DISTRIBUTION_NORTH_Z - CLINIC_SOUTH_Z,
} satisfies Rect;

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
      <RoundedPatch
        rect={SQUARE}
        radius={14}
        height={0.07}
        color={SQUARE_COLOR}
      />
      <Fountain x={SQUARE.x} z={SQUARE.z} />
      <RoundedPatch
        rect={FORECOURT}
        radius={3}
        height={0.065}
        color={SQUARE_COLOR}
      />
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

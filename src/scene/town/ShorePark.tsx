import { useEffect, useMemo } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";
import { SHORE_Z } from "../../layout/siteGeography";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { flatRibbonGeometry } from "../flatRibbonGeometry";
import { ribbonTriangles } from "../ribbonTriangles";
import { LANE_COLOUR, PARK_COLOUR } from "./groundColours";
import { RadialStrip } from "./RadialStrip";
import {
  beachBackZAt,
  PIER,
  SHORE_PARK_XS,
  SHORE_WALK_WIDTH_M,
  shoreParkBackZAt,
  shoreWalkZAt,
} from "./shoreParkPlan";

const DECK_COLOUR = "#b89a6e";
const SOUTH = Math.PI / 2;
const PARK_Y = 0.35;
const WALK_Y = 0.45;

/** Draws the public shore park between the town and the lake, the path along the beach, and the pier on the line from the square. */
export function ShorePark() {
  const geometries = useMemo(
    () => ({
      park: createShoreParkGeometry(),
      walk: flatRibbonGeometry(
        SHORE_PARK_XS.map((x) => [x, shoreWalkZAt(x)]),
        SHORE_WALK_WIDTH_M,
        WALK_Y,
      ),
    }),
    [],
  );
  useEffect(
    () => () =>
      Object.values(geometries).forEach((geometry) => geometry.dispose()),
    [geometries],
  );
  return (
    <group>
      <mesh geometry={geometries.park} receiveShadow>
        <meshStandardMaterial color={PARK_COLOUR} />
      </mesh>
      <mesh geometry={geometries.walk} receiveShadow>
        <meshStandardMaterial color={LANE_COLOUR} />
      </mesh>
      <RadialStrip
        angle={SOUTH}
        from={TOWN_RADIUS_M}
        to={SHORE_Z}
        width={5}
        y={0.47}
        color={LANE_COLOUR}
      />
      <mesh position={[0, 0.8, SHORE_Z + PIER.length / 2 - 4]}>
        <boxGeometry args={[PIER.width, 0.5, PIER.length]} />
        <meshStandardMaterial color={DECK_COLOUR} />
      </mesh>
      <mesh position={[0, 0.8, SHORE_Z + PIER.length - 4]}>
        <boxGeometry args={[PIER.headWidth, 0.5, PIER.headDepth]} />
        <meshStandardMaterial color={DECK_COLOUR} />
      </mesh>
    </group>
  );
}

/** Builds the park's ground as a level band between its back edge and the beach, following the shore. */
function createShoreParkGeometry() {
  const positions = SHORE_PARK_XS.flatMap((x) => [
    ...[x, PARK_Y, shoreParkBackZAt(x)],
    ...[x, PARK_Y, beachBackZAt(x)],
  ]);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(ribbonTriangles(SHORE_PARK_XS.length));
  geometry.computeVertexNormals();
  return geometry;
}

import { SHORE_Z } from "../../layout/siteGeography";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { FlatPatch } from "./FlatPatch";
import { LANE_COLOUR, PARK_COLOUR } from "./groundColours";
import { RadialStrip } from "./RadialStrip";
import { PIER, SHORE_PARK, SHORE_WALK } from "./shoreParkPlan";

const DECK_COLOUR = "#b89a6e";
const SOUTH = Math.PI / 2;

/** Draws the public shore park between the town and the lake, the path along the beach, and the pier on the line from the square. */
export function ShorePark() {
  return (
    <group>
      <FlatPatch
        site={{ ...SHORE_PARK, rotation: 0 }}
        width={SHORE_PARK.width}
        depth={SHORE_PARK.depth}
        y={0.35}
        color={PARK_COLOUR}
      />
      <FlatPatch
        site={{ ...SHORE_WALK, rotation: 0 }}
        width={SHORE_WALK.width}
        depth={SHORE_WALK.depth}
        y={0.45}
        color={LANE_COLOUR}
      />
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

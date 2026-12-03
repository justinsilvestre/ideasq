import { PLOT_ROWS, rowOuterRadius } from "../../layout/plotRows";
import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import { GATHERING_GROUND } from "../../layout/townPlacements";
import {
  CENTRAL_SQUARE_RADIUS_M,
  CIVIC_RING,
  HOUSE_GROUP_INNER_LIMIT_M,
  LANE_WIDTH_M,
  MAIN_PATH_WIDTH_M,
  SQUARE_RING_WIDTH_M,
  TOWN_RADIUS_M,
} from "../../layout/townDimensions";
import { LANE_COLOUR, PARK_COLOUR, PATH_COLOUR } from "./groundColours";
import { RadialStrip } from "./RadialStrip";
import { RingSector } from "./RingSector";

/** How far beyond the town edge each avenue runs, to its spaceship. */
const AVENUE_OVERRUN_M = 30;

const GREENWAY_PATH_WIDTH_M = 3;
const EDGE_PATH_WIDTH_M = 3;

const SOUTH = Math.PI / 2;

/** The lanes that follow an arc: around the town-wide buildings, and behind the first and third rows of plots. */
const RING_LANE_INNER_RADII = [
  CIVIC_RING.outerRadius,
  rowOuterRadius(PLOT_ROWS[0]!),
  rowOuterRadius(PLOT_ROWS[2]!),
];

/**
 * Draws the town's ground and its routes. The ground is park, and everything paved lies on top of it:
 * the street around the square, the avenues, the lanes that follow an arc, a path along each greenway, and a path around the edge.
 */
export function TownGround() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.5} receiveShadow>
        <circleGeometry args={[TOWN_RADIUS_M, 128]} />
        <meshStandardMaterial color={PARK_COLOUR} />
      </mesh>
      <RingSector
        innerRadius={CENTRAL_SQUARE_RADIUS_M}
        outerRadius={CENTRAL_SQUARE_RADIUS_M + SQUARE_RING_WIDTH_M}
        y={0.7}
        color={PATH_COLOUR}
      />
      {RING_LANE_INNER_RADII.map((innerRadius) => (
        <RingSector
          key={innerRadius}
          innerRadius={innerRadius}
          outerRadius={innerRadius + LANE_WIDTH_M}
          y={0.7}
          color={LANE_COLOUR}
        />
      ))}
      <RingSector
        innerRadius={TOWN_RADIUS_M - EDGE_PATH_WIDTH_M}
        outerRadius={TOWN_RADIUS_M}
        y={0.7}
        color={LANE_COLOUR}
      />
      {MAIN_PATH_ANGLES.map((angle) => (
        <RadialStrip
          key={angle}
          angle={angle}
          from={CENTRAL_SQUARE_RADIUS_M}
          to={TOWN_RADIUS_M + AVENUE_OVERRUN_M}
          width={MAIN_PATH_WIDTH_M}
          y={0.72}
          color={PATH_COLOUR}
        />
      ))}
      {GREENWAY_ANGLES.map((angle) => (
        <RadialStrip
          key={angle}
          angle={angle}
          from={greenwayPathStart(angle)}
          to={TOWN_RADIUS_M}
          width={GREENWAY_PATH_WIDTH_M}
          y={0.72}
          color={LANE_COLOUR}
        />
      ))}
    </group>
  );
}

/** The path to the lake starts at the back of the gathering ground; the others start where the house groups begin. */
function greenwayPathStart(angle: number) {
  return Math.abs(angle - SOUTH) < 0.01
    ? GATHERING_GROUND.outerRadius
    : HOUSE_GROUP_INNER_LIMIT_M;
}

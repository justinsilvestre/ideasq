import { SQUARE } from "../layout/sitePlan";
import { Person } from "./Person";

const CLOTHING_COLORS = ["#d98b7a", "#7fa7c9", "#e3c06a", "#9cbf8a", "#b79ac8"];

const LANE = { x: -33, z: 0 };
const COURTYARD_GROUP = { x: -40, z: -29 };

/** Positions of the figures, in a few small groups: by the fountain, in a courtyard, and along the lane. */
const PEOPLE = [
  { x: SQUARE.x - 7, z: SQUARE.z + 7 },
  { x: SQUARE.x - 6, z: SQUARE.z + 8.2 },
  { x: SQUARE.x + 8, z: SQUARE.z - 6 },
  { x: SQUARE.x + 12, z: SQUARE.z + 11 },
  { x: COURTYARD_GROUP.x - 6, z: COURTYARD_GROUP.z + 3 },
  { x: COURTYARD_GROUP.x - 5, z: COURTYARD_GROUP.z + 4 },
  { x: COURTYARD_GROUP.x + 6, z: COURTYARD_GROUP.z - 4 },
  { x: LANE.x - 20, z: LANE.z + 1.2 },
  { x: LANE.x + 6, z: LANE.z - 1.4 },
  { x: LANE.x + 7, z: LANE.z - 0.6 },
];

/** Places a handful of 1.7 m figures around the slice to give a sense of scale. */
export function StrollingPeople() {
  return PEOPLE.map((person, index) => (
    <Person
      key={index}
      x={person.x}
      z={person.z}
      color={CLOTHING_COLORS[index % CLOTHING_COLORS.length] ?? "#d98b7a"}
    />
  ));
}

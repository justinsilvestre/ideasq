import { useMemo } from "react";
import type { Building, BuildingUse } from "../../layout/Building";
import { COURTYARDS, SQUARE } from "../layout/sitePlan";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import { splitIntoHouses } from "../layout/splitIntoHouses";
import type { Random } from "../../createSeededRandom";
import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { HippedRoof } from "./HippedRoof";
import { HouseModel } from "./HouseModel";
import { Veranda } from "./Veranda";

const HOME_ROOF_COLORS = [
  "#c8664a",
  "#b95b44",
  "#d4774f",
  "#c06a52",
  "#a95540",
];

const SHARED_ROOF_COLORS = {
  commonHouse: "#d98b4a",
  hall: "#7c8fb0",
  workshop: "#8a9a6a",
  clinic: "#e0a63c",
  distribution: "#b98a5e",
} satisfies Record<Exclude<BuildingUse, "home">, string>;

const HOME_VERANDA_CHANCE = 0.55;

/**
 * Draws one building as a row of slightly irregular sections under a single deep-eaved roof,
 * sometimes with a veranda on the side facing its courtyard or the square.
 */
export function BuildingModel({
  building,
  seed,
}: {
  building: Building;
  seed: number;
}) {
  const { houses, roof, hasVeranda } = useMemo(
    () => designBuilding(building, createSeededRandom(seed)),
    [building, seed],
  );
  const runsAlongX = building.width >= building.depth;
  const length = runsAlongX ? building.width : building.depth;
  const depth = runsAlongX ? building.depth : building.width;
  return (
    <>
      {houses.map((house, index) => (
        <HouseModel key={index} house={house} />
      ))}
      <group
        position={[building.x, 0, building.z]}
        rotation-y={runsAlongX ? 0 : Math.PI / 2}
      >
        <HippedRoof
          length={length}
          depth={depth}
          eaveHeight={eaveHeightOf(building)}
          pitch={roof.pitch}
          color={roof.color}
        />
        {hasVeranda && (
          <Veranda
            length={length}
            wallOffset={depth / 2}
            side={verandaSide(building)}
          />
        )}
      </group>
    </>
  );
}

function designBuilding(building: Building, random: Random) {
  const houses = splitIntoHouses(building, random);
  const color =
    building.use === "home"
      ? (HOME_ROOF_COLORS[Math.floor(random() * HOME_ROOF_COLORS.length)] ??
        "#c8664a")
      : SHARED_ROOF_COLORS[building.use];
  const pitch = randomBetween(random, 0.32, 0.42);
  const hasVeranda = building.use !== "home" || random() < HOME_VERANDA_CHANCE;
  return { houses, roof: { color, pitch }, hasVeranda };
}

/**
 * Returns which long side of the building, in its own frame, faces the open space it belongs to:
 * a home's courtyard, or the square for the neighbourhood centre's buildings.
 * In that frame the building runs along x, so the long sides face +z and −z.
 */
function verandaSide(building: Building): 1 | -1 {
  const target = openSpaceOf(building);
  const runsAlongX = building.width >= building.depth;
  const offset = runsAlongX ? target.z - building.z : target.x - building.x;
  return offset >= 0 ? 1 : -1;
}

function openSpaceOf(building: Building) {
  if (building.use === "home" || building.use === "commonHouse")
    return nearest(COURTYARDS, building);
  return SQUARE;
}

function nearest<T extends { x: number; z: number }>(
  places: T[],
  point: { x: number; z: number },
) {
  const distance = (place: T) =>
    Math.hypot(place.x - point.x, place.z - point.z);
  return places.reduce((best, place) =>
    distance(place) < distance(best) ? place : best,
  );
}

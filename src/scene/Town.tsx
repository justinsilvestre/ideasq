import { CentralSquare } from "./town/CentralSquare";
import { CivicBuildings } from "./town/CivicBuildings";
import { HouseGroups } from "./town/HouseGroups";
import { NeighbourhoodCentres } from "./town/NeighbourhoodCentres";
import { Spaceships } from "./town/Spaceships";
import { TownGround } from "./town/TownGround";
import { TownLabels } from "./town/TownLabels";

/** Draws the whole town: its routes, central square, town-wide buildings, neighbourhoods and spaceships. */
export function Town() {
  return (
    <group>
      <TownGround />
      <CentralSquare />
      <CivicBuildings />
      <NeighbourhoodCentres />
      <HouseGroups />
      <Spaceships />
      <TownLabels />
    </group>
  );
}

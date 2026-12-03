import { CentralSquare } from "./town/CentralSquare";
import { CivicBuildings } from "./town/CivicBuildings";
import { HouseGroups } from "./town/HouseGroups";
import { Lanes } from "./town/Lanes";
import { RingBoulevard } from "./town/RingBoulevard";
import { ShorePark } from "./town/ShorePark";
import { Spaceships } from "./town/Spaceships";
import { SparePlots } from "./town/SparePlots";
import { TownGround } from "./town/TownGround";
import { TownLabels } from "./town/TownLabels";
import { TownTrees } from "./town/TownTrees";
import { TramLines } from "./town/TramLines";

/**
 * Draws the whole town: its ground and routes, central square, town-wide buildings, ring boulevard with the neighbourhood centres,
 * house groups, tram, trees, shore park and spaceships.
 */
export function Town() {
  return (
    <group>
      <ShorePark />
      <TownGround />
      <Lanes />
      <RingBoulevard />
      <CentralSquare />
      <CivicBuildings />
      <SparePlots />
      <HouseGroups />
      <TramLines />
      <TownTrees />
      <Spaceships />
      <TownLabels />
    </group>
  );
}

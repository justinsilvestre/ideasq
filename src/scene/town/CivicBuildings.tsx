import { useMemo } from "react";
import { CIVIC_BUILDINGS } from "../../layout/civicBuildings";
import type { CivicUse, Placement } from "../../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PAVING,
  DISTRIBUTION_YARD_PLACEMENTS,
  DISTRIBUTION_YARD_SITE,
  SPECIALIST_STORE_PLACEMENTS,
} from "../../layout/townPlacements";
import { placeInSite } from "../../layout/polarPlacement";
import { FlatPatch } from "./FlatPatch";
import { PAVING_COLOUR } from "./groundColours";
import { CIVIC_MODELS } from "../models/civicModels";
import { InstancedModel } from "../models/InstancedModel";

const PLACEMENTS = [
  ...CIVIC_PLACEMENTS,
  ...DISTRIBUTION_YARD_PLACEMENTS,
  ...SPECIALIST_STORE_PLACEMENTS,
] satisfies Placement[];

/** How each use is drawn: as a building with a roof of the given colour, or as open ground of the given colour. */
const STYLES = {
  schoolWing: { roof: "#d4774f" },
  playingField: { ground: "#7fb85a" },
  kindergarten: { roof: "#e0a63c" },
  kindergartenYard: { ground: "#b9d68a" },
  hospital: { roof: "#c9d4dc" },
  hospitalForecourt: { ground: PAVING_COLOUR },
  distributionOffices: { roof: "#b98a5e" },
  administration: { roof: "#7c8fb0" },
  court: { roof: "#9a7c9e" },
  police: { roof: "#4f6d8f" },
  specialistStore: { roof: "#d4a446" },
  storeRepairShop: { roof: "#8a9a6a" },
  warehouse: { roof: "#8f9ba3" },
  warehouseOffice: { roof: "#6f86a8" },
  depot: { roof: "#8f9a86" },
  repairWorkshop: { roof: "#9b6a4f" },
  hospice: { roof: "#c8a6c8" },
  hospiceGarden: { ground: "#a9cf86" },
} satisfies Record<CivicUse, { roof: string } | { ground: string }>;

const USES = Object.keys(STYLES) as CivicUse[];

/** Draws the town-wide buildings, the hospice, and the distribution yard by the river. */
export function CivicBuildings() {
  return (
    <group>
      <FlatPatch
        site={placeInSite(DISTRIBUTION_YARD_PAVING, DISTRIBUTION_YARD_SITE)}
        width={DISTRIBUTION_YARD_PAVING.width}
        depth={DISTRIBUTION_YARD_PAVING.depth}
        y={0.6}
        color="#cfc8b8"
      />
      {USES.map((use) => {
        const style = STYLES[use];
        const shape = CIVIC_BUILDINGS[use];
        if ("ground" in style)
          return sitesOf(use).map((site, index) => (
            <FlatPatch
              key={`${use}-${index}`}
              site={site}
              width={shape.width}
              depth={shape.depth}
              y={1}
              color={style.ground}
            />
          ));
        return (
          <CivicModel
            key={use}
            use={use as keyof typeof CIVIC_MODELS}
            roof={style.roof}
          />
        );
      })}
    </group>
  );
}

function CivicModel({
  use,
  roof,
}: {
  use: keyof typeof CIVIC_MODELS;
  roof: string;
}) {
  const geometry = useMemo(() => CIVIC_MODELS[use](roof), [use, roof]);
  const sites = useMemo(() => sitesOf(use), [use]);
  return <InstancedModel geometry={geometry} sites={sites} name={use} />;
}

function sitesOf(use: CivicUse) {
  return PLACEMENTS.filter((placement) => placement.use === use).map(
    (placement) => placement.site,
  );
}

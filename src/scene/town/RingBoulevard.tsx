import { useMemo } from "react";
import { NEIGHBOURHOODS } from "../../layout/neighbourhoodSites";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  RING_BOULEVARD,
  siteOnBoulevard,
  STOP_SQUARE_WIDTH_M,
} from "../../layout/ringBoulevard";
import { MEADOW_COLOUR, PAVING_COLOUR } from "./groundColours";
import { genericModel } from "../models/genericModel";
import { InstancedModel } from "../models/InstancedModel";
import { distributionCentreModel } from "../models/shopModels";
import { RingSector } from "./RingSector";

const { innerRadius, outerRadius } = RING_BOULEVARD;

const STOP_SQUARE_ANGLE = STOP_SQUARE_WIDTH_M / innerRadius;

const ROOF_COLORS = {
  hall: "#7c8fb0",
  workshop: "#8a9a6a",
  clinic: "#d46a6a",
  distribution: "#e0a63c",
} satisfies Record<(typeof NEIGHBOURHOOD_CENTRE_PLAN)[number]["use"], string>;

/**
 * Draws the ring boulevard, a band of park around the town, and each neighbourhood's centre on it:
 * a paved square at the tram stop, with the meeting hall, distribution centre, clinic and workshops beside it.
 */
export function RingBoulevard() {
  return (
    <group>
      <RingSector
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        y={0.66}
        color={MEADOW_COLOUR}
      />
      {NEIGHBOURHOODS.map(({ bisector }) => (
        <RingSector
          key={bisector}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          centreAngle={bisector}
          angle={STOP_SQUARE_ANGLE}
          y={0.72}
          color={PAVING_COLOUR}
        />
      ))}
      {NEIGHBOURHOOD_CENTRE_PLAN.map((building) => (
        <CentreBuilding key={building.use} building={building} />
      ))}
    </group>
  );
}

type CentreBuildingPlan = (typeof NEIGHBOURHOOD_CENTRE_PLAN)[number];

/** Draws one building of the neighbourhood-centre plan in every neighbourhood. */
function CentreBuilding({ building }: { building: CentreBuildingPlan }) {
  const geometry = useMemo(() => {
    const roof = ROOF_COLORS[building.use];
    return building.use === "distribution"
      ? distributionCentreModel(building, roof)
      : genericModel(building, roof);
  }, [building]);
  const sites = useMemo(
    () =>
      NEIGHBOURHOODS.map(({ bisector, greenwayDirection }) =>
        siteOnBoulevard(bisector, building, greenwayDirection),
      ),
    [building],
  );
  return (
    <InstancedModel geometry={geometry} sites={sites} name={building.use} />
  );
}

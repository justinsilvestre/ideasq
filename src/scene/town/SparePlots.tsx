import { HOUSE_GROUP_PLOT } from "../../layout/houseGroupPlan";
import { plotsOfUse } from "../../layout/neighbourhoodSites";
import { placeInSite } from "../../layout/polarPlacement";
import { FlatPatch } from "./FlatPatch";
import { MEADOW_COLOUR, PAVING_COLOUR } from "./groundColours";

/** A round sandpit for play in the open middle of each pocket green, in the plot's own coordinates. */
const SANDPIT = { x: 2, z: 0, radius: 8 };

/** Draws the plots that hold no house group: the paved yards of the specialist stores, and the pocket greens. */
export function SparePlots() {
  return (
    <group>
      {plotsOfUse("specialistStore").map(({ site }) => (
        <PlotGround key={site.x} site={site} color={PAVING_COLOUR} />
      ))}
      {plotsOfUse("pocketGreen").map(({ site }) => (
        <group key={site.x}>
          <PlotGround site={site} color={MEADOW_COLOUR} />
          <Sandpit {...placeInSite(SANDPIT, site)} />
        </group>
      ))}
    </group>
  );
}

function PlotGround({
  site,
  color,
}: {
  site: { x: number; z: number; rotation: number };
  color: string;
}) {
  return (
    <FlatPatch
      site={site}
      width={HOUSE_GROUP_PLOT.width}
      depth={HOUSE_GROUP_PLOT.depth}
      y={0.8}
      color={color}
    />
  );
}

function Sandpit({ x, z }: { x: number; z: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[x, 0.86, z]} receiveShadow>
      <circleGeometry args={[SANDPIT.radius, 24]} />
      <meshStandardMaterial color="#ead9ae" />
    </mesh>
  );
}

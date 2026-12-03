import { useFrame } from "@react-three/fiber";
import { useState } from "react";
import type { Vector3 } from "three";
import { NEIGHBOURHOODS } from "../../layout/neighbourhoodSites";
import { MOUNTAIN_FOOT_Z, riverXAt, SHORE_Z } from "../../layout/siteGeography";
import type { CivicUse } from "../../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  DISTRIBUTION_YARD_SITE,
  GATHERING_GROUND,
  HOSPICE_PLACEMENTS,
  PARLIAMENT_SITE,
  SPACESHIP_SITES,
} from "../../layout/townPlacements";
import { pointAtAngle } from "../../layout/polarPlacement";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { ModelHtml } from "../../neighbourhoodSlice/scene/ModelHtml";

const CIVIC_NAMES: Partial<Record<CivicUse, string>> = {
  hospital: "Hospital",
  distributionOffices: "Distribution offices",
  schoolWing: "School",
  playingField: "Playing field",
  administration: "Administration",
  court: "Court",
  police: "Police",
  kindergarten: "Kindergarten",
  specialistStore: "Specialist store",
  depot: "Depot",
  repairWorkshop: "Repair workshop",
};

type Label = { name: string; x: number; z: number; y?: number };

/** Detailed labels appear once the camera comes closer than this to the point it orbits. */
const DETAIL_DISTANCE_M = 850;

/** The neighbourhood whose centre is labelled: the one west of the town centre, facing the default camera. */
const LABELLED_NEIGHBOURHOOD = NEIGHBOURHOODS.reduce((west, candidate) =>
  candidate.centre.x < west.centre.x ? candidate : west,
);

const DETAIL_LABELS: Label[] = [
  ...CIVIC_PLACEMENTS,
  ...DISTRIBUTION_YARD_PLACEMENTS,
]
  .flatMap(({ use, site }): Label[] => {
    const name = CIVIC_NAMES[use];
    return name ? [{ name, x: site.x, z: site.z }] : [];
  })
  // Name each kind of building once, such as the school's two wings.
  .filter(
    (label, index, labels) =>
      labels.findIndex((other) => other.name === label.name) === index,
  )
  .concat([
    { name: "Parliament", ...PARLIAMENT_SITE, y: 20 },
    { name: "Neighbourhood centre", ...LABELLED_NEIGHBOURHOOD.centre },
  ]);

const OVERVIEW_LABELS: Label[] = [
  { name: "House of Spirits", x: 0, z: 0, y: 20 },
  {
    name: "Gathering ground",
    ...pointAtAngle(
      GATHERING_GROUND.centreAngle,
      (GATHERING_GROUND.innerRadius + GATHERING_GROUND.outerRadius) / 2,
    ),
  },
  { name: "Spaceship", ...(SPACESHIP_SITES[0] ?? { x: 0, z: 0 }), y: 80 },
  { name: "Hospice", ...(HOSPICE_PLACEMENTS[1]?.site ?? { x: 0, z: 0 }) },
  { name: "Warehouse and depot", ...DISTRIBUTION_YARD_SITE, y: 20 },
  { name: "Shore park", x: -150, z: (TOWN_RADIUS_M + SHORE_Z) / 2, y: 4 },
  { name: "Lake", x: -200, z: SHORE_Z + 250 },
  { name: "River", x: riverXAt(-300), z: -300 },
  { name: "Buffalo pasture", x: 900, z: 380 },
  { name: "Rice terraces", x: -500, z: MOUNTAIN_FOOT_Z - 450, y: 110 },
];

/**
 * Names the main places of the town and its surroundings.
 * The town-wide buildings are named only when the camera is close enough for the names not to crowd.
 */
export function TownLabels() {
  const [isClose, setIsClose] = useState(false);
  useFrame(({ camera, controls }) => {
    const target = (controls as { target?: Vector3 } | null)?.target;
    const distance = target
      ? camera.position.distanceTo(target)
      : camera.position.length();
    const isNowClose = distance < DETAIL_DISTANCE_M;
    if (isNowClose !== isClose) setIsClose(isNowClose);
  });
  const labels = isClose
    ? [...OVERVIEW_LABELS, ...DETAIL_LABELS]
    : OVERVIEW_LABELS;
  return labels.map((label) => (
    <ModelHtml
      key={`${label.name}-${label.x}`}
      position={[label.x, label.y ?? 12, label.z]}
      center
      zIndexRange={[10, 0]}
    >
      <span className="pointer-events-none rounded-full bg-white/80 px-2 py-0.5 text-[11px] whitespace-nowrap text-stone-700 shadow-sm select-none">
        {label.name}
      </span>
    </ModelHtml>
  ));
}

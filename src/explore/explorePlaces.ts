import { CIVIC_BUILDINGS } from "../layout/civicBuildings";
import { NEIGHBOURHOODS } from "../layout/neighbourhoodSites";
import { pointAtAngle } from "../layout/polarPlacement";
import {
  NEIGHBOURHOOD_CENTRE_PLAN,
  RING_BOULEVARD,
  siteOnBoulevard,
} from "../layout/ringBoulevard";
import { MOUNTAIN_FOOT_Z, SHORE_Z } from "../layout/siteGeography";
import { SPACESHIP_HULL } from "../layout/spaceshipSize";
import type { CivicUse } from "../layout/townPlacements";
import {
  CIVIC_PLACEMENTS,
  DISTRIBUTION_YARD_PLACEMENTS,
  GATHERING_GROUND,
  SPACESHIP_SITES,
} from "../layout/townPlacements";
import { PLACE_BOXES } from "../scene/town/placeBoxes";
import type { Citation } from "../sources/Citation";
import type { Footprint } from "../tour/Footprint";

/** One of the places a viewer can step through while exploring the settlement on their own. */
export type ExplorePlace = {
  id: string;
  title: string;
  comment: string;
  sources?: Citation[];
  footprints: Footprint[];
};

/** The neighbourhood shown as an example of all ten: the one south-west of the square, facing the opening view. */
const EXAMPLE_NEIGHBOURHOOD = NEIGHBOURHOODS[2];

/** The places to explore, in the order of a walk from the centre of the town out to its land. */
export const EXPLORE_PLACES = [
  {
    id: "central-square",
    title: "The central square",
    comment:
      "The buildings everyone shares stand around it: the parliament, and at the centre the House of Spirits.",
    footprints: boxesNamed("House of Spirits", "Parliament"),
  },
  {
    id: "house-of-spirits",
    title: "The House of Spirits",
    comment:
      "Twelve rooms for every faith and for secular celebrations, around a central room of silence. It is the same distance from every neighbourhood.",
    footprints: boxesNamed("House of Spirits"),
  },
  {
    id: "gathering-ground",
    title: "The gathering ground",
    comment:
      "An open ground off the square's south side, large enough for all 10,000 residents to meet.",
    sources: [{ sourceId: 37, supports: "How closely a crowd can stand" }],
    footprints: [gatheringGround()],
  },
  {
    id: "school",
    title: "The school",
    comment:
      "For about 1,030 pupils aged 6 to 15 and their 100 teachers, with a full-size playing field that doubles as a public green.",
    sources: [{ sourceId: 3, supports: "Number of children of each age" }],
    footprints: civicFootprints("schoolWing", "playingField"),
  },
  {
    id: "kindergarten",
    title: "The kindergarten",
    comment:
      "For about 520 children up to the age of 5 and their 45 caretakers, with a yard to play in.",
    sources: [
      { sourceId: 3, supports: "Number of children of each age" },
      { sourceId: 21, supports: "Outdoor space per child" },
    ],
    footprints: civicFootprints("kindergarten", "kindergartenYard"),
  },
  {
    id: "hospital",
    title: "The hospital and hospice",
    comment:
      "About 51 beds and a pharmacy, on a lane wide enough for ambulances. The hospice beside it has a garden of its own.",
    sources: [{ sourceId: 8, supports: "Hospital beds per person in the EU" }],
    footprints: civicFootprints(
      "hospital",
      "hospitalForecourt",
      "hospice",
      "hospiceGarden",
    ),
  },
  {
    id: "neighbourhood-centre",
    title: "A neighbourhood centre",
    comment:
      "Each of the ten neighbourhoods has a meeting hall, workshops, a clinic and a distribution centre around a small square at its tram stop.",
    footprints: neighbourhoodCentre(),
  },
  {
    id: "ring-boulevard",
    title: "The ring boulevard and tram",
    comment:
      "A ring of park about 320 m from the centre. The tram's circle line runs along it and stops at every neighbourhood centre.",
    footprints: [
      area(
        0,
        0,
        RING_BOULEVARD.outerRadius * 2,
        RING_BOULEVARD.outerRadius * 2,
      ),
    ],
  },
  {
    id: "spaceship",
    title: "A spaceship",
    comment:
      "Each of the five ships carried 2,000 of us. They stand at the ends of the avenues as cultural houses and archives.",
    footprints: [spaceship()],
  },
  {
    id: "shore-park",
    title: "The shore park and lake walk",
    comment:
      "Public open space along the lake, reached from the square by the lake walk, which ends in a pier.",
    footprints: [area(0, SHORE_Z - 30, 280, 120)],
  },
  {
    id: "warehouse-yard",
    title: "The warehouse, depot and workshop",
    comment:
      "Goods reach the town through the central warehouse. Vans leave from the depot, and trams and buses are repaired in the workshop.",
    footprints: civicFootprints(
      "warehouse",
      "warehouseOffice",
      "depot",
      "repairWorkshop",
    ),
  },
  {
    id: "rice-terraces",
    title: "The rice terraces",
    comment:
      "Irrigated terraces climb the mountainsides, fed by channels from the river. The farmers who share the water plan its use together. Water buffalo plough and puddle the flooded paddies before planting, and help keep up the earth banks between them.",
    sources: [
      { sourceId: 56, supports: "Bali's subak system of shared irrigation" },
      { sourceId: 57, supports: "How farmers sharing water plan together" },
    ],
    footprints: [area(-500, MOUNTAIN_FOOT_Z - 250, 700, 500)],
  },
] satisfies ExplorePlace[];

function boxesNamed(...names: string[]) {
  return PLACE_BOXES.filter((box) => names.includes(box.name));
}

function civicFootprints(...uses: CivicUse[]) {
  return [...CIVIC_PLACEMENTS, ...DISTRIBUTION_YARD_PLACEMENTS]
    .filter((placement) => uses.includes(placement.use))
    .map(({ use, site }) => ({
      ...site,
      width: CIVIC_BUILDINGS[use].width,
      depth: CIVIC_BUILDINGS[use].depth,
      height: 0,
    }));
}

function neighbourhoodCentre() {
  if (!EXAMPLE_NEIGHBOURHOOD) throw new Error("The town has no neighbourhoods");
  const { bisector, greenwayDirection } = EXAMPLE_NEIGHBOURHOOD;
  return NEIGHBOURHOOD_CENTRE_PLAN.map((building) => ({
    ...siteOnBoulevard(bisector, building, greenwayDirection),
    width: building.width,
    depth: building.depth,
    height: 0,
  }));
}

function gatheringGround() {
  const { centreAngle, innerRadius, outerRadius } = GATHERING_GROUND;
  const depth = outerRadius - innerRadius;
  const { x, z } = pointAtAngle(centreAngle, innerRadius + depth / 2);
  return area(x, z, depth, depth);
}

function spaceship() {
  const site = SPACESHIP_SITES[2] ?? { x: 0, z: 0, rotation: 0 };
  const { diameter, height } = SPACESHIP_HULL;
  return { ...site, width: diameter, depth: diameter, height };
}

/** An open area on the ground, centred on `x` and `z`. */
function area(x: number, z: number, width: number, depth: number) {
  return { x, z, rotation: 0, width, depth, height: 0 } satisfies Footprint;
}

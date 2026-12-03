import { CIVIC_TREE_SITES } from "./civicTreeSites";
import {
  GREENWAY_TREE_SITES,
  LAKE_WALK_TREE_SITES,
  POCKET_GREEN_TREE_SITES,
} from "./greenwayTreeSites";
import { RING_VERGE_TREE_SITES } from "./ringVergeTreeSites";
import { SHORE_TREE_SITES } from "./shoreParkPlan";
import { AVENUE_TREE_SITES, BOULEVARD_TREE_SITES } from "./streetTreeSites";
import { Trees } from "./Trees";

const SITES = [
  ...AVENUE_TREE_SITES,
  ...BOULEVARD_TREE_SITES,
  ...GREENWAY_TREE_SITES,
  ...LAKE_WALK_TREE_SITES,
  ...POCKET_GREEN_TREE_SITES,
  ...CIVIC_TREE_SITES,
  ...SHORE_TREE_SITES,
  ...RING_VERGE_TREE_SITES,
];

/** Draws the town's public trees: along the avenues and the curves of the streets, and through the greenways, greens and shore park. */
export function TownTrees() {
  return <Trees sites={SITES} />;
}

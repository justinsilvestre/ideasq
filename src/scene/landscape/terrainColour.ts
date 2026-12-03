import { TERRACE_STEP_M, TERRACE_TOP_M } from "../../layout/siteGeography";

export const PLAIN_COLOUR = "#9bb37a";
export const PADDY_COLOURS = ["#7fb04a", "#93c25a"] as const;
export const FOREST_COLOUR = "#2f5a2c";
export const ROCK_COLOUR = "#8a8a84";

/** Height in metres above which bare rock replaces the forest. */
export const TREE_LINE_M = 650;

/**
 * Returns the colour of the mountainside at a given height in metres.
 * Neighbouring rice terraces alternate between two greens so that each terrace reads as a band.
 */
export function terrainColour(height: number) {
  if (height <= 0) return PLAIN_COLOUR;
  if (height < TERRACE_TOP_M)
    return PADDY_COLOURS[Math.floor(height / TERRACE_STEP_M) % 2]!;
  if (height < TREE_LINE_M) return FOREST_COLOUR;
  return ROCK_COLOUR;
}

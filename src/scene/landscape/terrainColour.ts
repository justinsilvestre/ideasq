import { Color } from "three";

/** The darkest and lightest greens of the forest canopy. */
export const FOREST_SHADES = { dark: "#2a552d", light: "#37692f" } as const;

const DARK_FOREST = new Color(FOREST_SHADES.dark);
const LIGHT_FOREST = new Color(FOREST_SHADES.light);

/**
 * Returns the colour of the forest canopy at a point.
 * The forest shades gradually between its darkest and lightest greens over several hundred metres.
 */
export function forestColourAt(x: number, z: number) {
  return new Color().lerpColors(
    DARK_FOREST,
    LIGHT_FOREST,
    forestLightnessAt(x, z),
  );
}

/** Returns how light the forest is at a point, from 0 for its darkest green to 1 for its lightest. */
export function forestLightnessAt(x: number, z: number) {
  return (
    0.5 +
    0.5 * Math.sin(x / 260 + Math.sin(z / 190)) * Math.sin(z / 330 + x / 450)
  );
}

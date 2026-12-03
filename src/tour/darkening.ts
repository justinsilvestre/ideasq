/** How long the scene takes to lighten before the tour features other buildings, and to darken again after. */
const LIGHTEN_SECONDS = 0.5;
const DARKEN_SECONDS = 1.1;

/**
 * How dark the scene around the featured models is, from 0 for not at all to 1 for fully,
 * and which models are featured, by the names they have in the scene.
 */
export type Darkening = { featured: readonly string[]; level: number };

export const NO_DARKENING = { featured: [], level: 0 } satisfies Darkening;

/**
 * Moves the darkening `seconds` on toward featuring the `requested` models.
 * Before other models are featured, the scene lightens fully, so that the switch never shows.
 */
export function stepDarkening(
  darkening: Darkening,
  requested: readonly string[],
  seconds: number,
): Darkening {
  const { featured, level } = darkening;
  if (!haveSameNames(featured, requested)) {
    const lighter = Math.max(level - seconds / LIGHTEN_SECONDS, 0);
    return lighter > 0
      ? { featured, level: lighter }
      : { featured: requested, level: 0 };
  }
  if (featured.length === 0) return darkening;
  return { featured, level: Math.min(level + seconds / DARKEN_SECONDS, 1) };
}

function haveSameNames(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((name, index) => name === b[index]);
}

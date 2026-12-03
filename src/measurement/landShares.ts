import type { LandKind } from "./landKindAt";

export type LandCategory = "streets" | "openSpace" | "homes" | "civic";

/**
 * Which kinds of land count as streets and paths.
 * `pavedOnly` counts what is paved for travel: streets, lanes, paths and the tram's track bed.
 * `withGreenRoutes` also counts the whole of the car-free greenways and the ring boulevard, which are parks that carry routes.
 */
export const STREET_RULES = {
  pavedOnly: ["street", "tramway"],
  withGreenRoutes: ["street", "tramway", "greenway", "ringBoulevard"],
} satisfies Record<string, LandKind[]>;

function categoryOf(kind: LandKind, streetKinds: LandKind[]): LandCategory {
  if (streetKinds.includes(kind)) return "streets";
  if (kind === "home") return "homes";
  if (kind === "civic") return "civic";
  return "openSpace";
}

/** Returns each category's share of the measured land, under a rule for what counts as streets. */
export function landShares(
  areas: Map<LandKind, number>,
  streetKinds: LandKind[],
) {
  const total = [...areas.values()].reduce((sum, area) => sum + area, 0);
  const shares = {
    streets: 0,
    openSpace: 0,
    homes: 0,
    civic: 0,
  } satisfies Record<LandCategory, number>;
  for (const [kind, area] of areas)
    shares[categoryOf(kind, streetKinds)] += area / total;
  return shares;
}

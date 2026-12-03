import { TOWN_RADIUS_M } from "../layout/townDimensions";
import type { LandKind } from "./landKindAt";
import { landKindAt } from "./landKindAt";

/**
 * Returns the area, in m², that each kind of land covers inside the town,
 * by sampling the middle of every square of a grid with sides of `stepM` metres.
 */
export function measureLandKinds(stepM: number) {
  const areas = new Map<LandKind, number>();
  const cellArea = stepM * stepM;
  for (let x = -TOWN_RADIUS_M + stepM / 2; x < TOWN_RADIUS_M; x += stepM)
    for (let z = -TOWN_RADIUS_M + stepM / 2; z < TOWN_RADIUS_M; z += stepM) {
      const kind = landKindAt({ x, z });
      if (kind) areas.set(kind, (areas.get(kind) ?? 0) + cellArea);
    }
  return areas;
}

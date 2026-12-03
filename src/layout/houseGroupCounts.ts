/** Shares `total` house groups among `neighbourhoodCount` neighbourhoods as evenly as possible, larger shares first. */
export function houseGroupCounts(total: number, neighbourhoodCount: number) {
  const base = Math.floor(total / neighbourhoodCount);
  const remainder = total % neighbourhoodCount;
  return Array.from(
    { length: neighbourhoodCount },
    (_, index) => base + (index < remainder ? 1 : 0),
  );
}

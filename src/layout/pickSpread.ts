/** Picks `count` of the items, spaced as evenly through the list as possible. */
export function pickSpread<T>(items: T[], count: number) {
  const share = (index: number) => Math.floor((index * count) / items.length);
  return items.filter((_, index) => share(index + 1) > share(index));
}

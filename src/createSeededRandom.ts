/**
 * Returns a function producing repeatable pseudo-random numbers between 0 and 1,
 * so that a scene's irregularities look the same on every load.
 */
export function createSeededRandom(seed: number) {
  // The mulberry32 algorithm: a small, fast generator with good spread.
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export type Random = ReturnType<typeof createSeededRandom>;

/** Picks a number between `min` and `max`. */
export function randomBetween(random: Random, min: number, max: number) {
  return min + random() * (max - min);
}

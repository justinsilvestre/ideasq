/**
 * Wraps a pure function of one number so that it is computed only once for each distinct argument.
 * Suits functions sampled along a grid, where every row passes the same coordinates again.
 */
export function memoizeByNumber(compute: (value: number) => number) {
  const results = new Map<number, number>();
  return (value: number) => {
    const known = results.get(value);
    if (known !== undefined) return known;
    const result = compute(value);
    results.set(value, result);
    return result;
  };
}

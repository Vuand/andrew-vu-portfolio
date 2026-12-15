export type Point = readonly [x: number, y: number];

/**
 * One decimal is plenty for artwork a few hundred units wide. It also keeps
 * the server's markup identical to the browser's: engines can disagree on the
 * last digit of sines and arctangents, which React reports as a mismatch.
 */
export const round = (n: number) => Math.round(n * 10) / 10;

/** Formats points for the `points` attribute of a polyline or polygon. */
export const toPoints = (points: readonly Point[]) =>
  points.map(([x, y]) => `${round(x)},${round(y)}`).join(" ");

/**
 * Deterministic PRNG (mulberry32) so generated datasets are reproducible across
 * runs/tests and generation avoids the per-call overhead of a full faker library
 * at 20k+ rows.
 */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return function next(): number {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type RandomFn = () => number;

export function pick<T>(rand: RandomFn, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length)];
}

export function pickMany<T>(rand: RandomFn, items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(rand() * pool.length);
    result.push(pool.splice(idx, 1)[0]);
  }
  return result;
}

export function intBetween(rand: RandomFn, min: number, max: number): number {
  return Math.floor(min + rand() * (max - min + 1));
}

export function floatBetween(rand: RandomFn, min: number, max: number, decimals = 2): number {
  const value = min + rand() * (max - min);
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function chance(rand: RandomFn, probability: number): boolean {
  return rand() < probability;
}

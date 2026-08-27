/** Deterministically hashes a string to an index, for picking a stable color/icon per record without a network image. */
export function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function pickBySeed<T>(seed: string, options: readonly T[]): T {
  return options[hashSeed(seed) % options.length];
}

/**
 * Shared decorative tint palette for locally-generated placeholder visuals
 * (product cards, attachment thumbnails) — mock data has no real photos, so
 * these give each record a stable, visually distinct look with no network
 * dependency, unlike a seeded photo CDN which would break offline.
 */
const LIGHT_TINTS = [
  '#DCEFDD', '#F5E3C6', '#E6D9C3', '#D9E7E3', '#F0DCC9',
  '#DDE6D0', '#EADCF0', '#D7E3EE', '#F3E0DA', '#E0EAD9',
];

const DARK_TINTS = [
  '#25361F', '#3B301A', '#332B1C', '#1F332E', '#3A2A1B',
  '#28331E', '#312638', '#1E2C36', '#372620', '#293421',
];

export function tintForSeed(seed: string, scheme: 'light' | 'dark'): string {
  return pickBySeed(seed, scheme === 'dark' ? DARK_TINTS : LIGHT_TINTS);
}

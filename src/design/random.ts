const HASH_SEED = 0x811c9dc5
const HASH_PRIME = 0x01000193
const STEP = 0x6d2b79f5
const RANGE = 2 ** 32

export function stableHash(text: string): number {
  return [...text].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), HASH_PRIME) >>> 0, HASH_SEED)
}

export function seededRandom(seed: string): () => number {
  let state = stableHash(seed)
  return () => {
    state = (state + STEP) >>> 0
    const mixed = Math.imul(state ^ (state >>> 15), state | 1)
    const spread = mixed ^ (mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61))
    return ((spread ^ (spread >>> 14)) >>> 0) / RANGE
  }
}

export function stableShuffle<T>(items: readonly T[], keyOf: (item: T) => string): readonly T[] {
  return items.toSorted((a, b) => stableHash(keyOf(a)) - stableHash(keyOf(b)) || keyOf(a).localeCompare(keyOf(b)))
}

const SAMPLES = 45
const SLOW_MS = 27
const PAUSE_MS = 250
const STEP = 0.8
const LOWEST = 0.9

export interface Pace {
  readonly tick: (now: number) => number | null
}

export function createPace(initial: number): Pace {
  let ratio = initial
  let last: number | null = null
  let total = 0
  let count = 0
  return {
    tick(now) {
      const elapsed = last === null ? PAUSE_MS : now - last
      last = now
      if (elapsed >= PAUSE_MS) return null
      total += elapsed
      count += 1
      if (count < SAMPLES) return null
      const mean = total / count
      total = 0
      count = 0
      if (mean <= SLOW_MS || ratio <= LOWEST) return null
      ratio = Math.max(LOWEST, ratio * STEP)
      return ratio
    },
  }
}

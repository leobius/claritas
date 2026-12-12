export type Keys = readonly (readonly [number, number])[]

export function clamp(min: number, max: number, x: number): number {
  return Math.min(max, Math.max(min, x))
}

export function easeInOut(x: number): number {
  const c = clamp(0, 1, x)
  return c * c * (3 - 2 * c)
}

export function wrap(seconds: number, period: number): number {
  if (seconds >= 0 && seconds < period) return seconds
  return ((seconds % period) + period) % period
}

export function sampleKeys(keys: Keys, t: number): number {
  if (t <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i]
    if (t <= t1) {
      const [t0, v0] = keys[i - 1]
      return v0 + (v1 - v0) * easeInOut((t - t0) / (t1 - t0))
    }
  }
  return keys[keys.length - 1][1]
}

export function blend(from: number, to: number, start: number, end: number, t: number): number {
  return from + (to - from) * easeInOut((t - start) / (end - start))
}

export interface Caption {
  readonly from: number
  readonly text: string
}

export function captionAt(captions: readonly Caption[], t: number): string {
  let text = ''
  for (const c of captions) if (t >= c.from) text = c.text
  return text
}

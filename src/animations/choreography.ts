import type { BodyPose, Vec3 } from './body'
import { easeInOut, wrap } from './motion'

export type ActorStyle = 'faithful' | 'woman' | 'priest' | 'celebrant' | 'confessor'

export interface Shot {
  readonly position: Vec3
  readonly target: Vec3
  readonly fov: number
}

export interface Frame {
  readonly actors: readonly (BodyPose | null)[]
  readonly shot: Shot
  readonly fade: number
  readonly hostVisible?: boolean
  readonly vestment?: string
}

export interface Choreography {
  readonly id: string
  readonly duration: number
  readonly staticTime: number
  readonly cast: readonly ActorStyle[]
  readonly frame: (seconds: number) => Frame
  readonly caption: (seconds: number) => string
  readonly stillAt?: (seconds: number) => number
  readonly chapters?: readonly number[]
  readonly props?: readonly 'confessional'[]
}

const FADE_SECONDS = 0.6

export function cycleFade(t: number, duration: number): number {
  if (t < FADE_SECONDS) return 1 - easeInOut(t / FADE_SECONDS)
  if (t > duration - FADE_SECONDS) return easeInOut((t - (duration - FADE_SECONDS)) / FADE_SECONDS)
  return 0
}

export function cutFade(t: number, at: number, half = 0.45): number {
  const d = Math.abs(t - at)
  return d >= half ? 0 : 1 - easeInOut(d / half)
}

export function drift(base: Vec3, t: number, amount = 1): Vec3 {
  return {
    x: base.x + 0.3 * amount * Math.sin(t * 0.19),
    y: base.y + 0.05 * amount * Math.sin(t * 0.13),
    z: base.z + 0.15 * amount * Math.sin(t * 0.11),
  }
}

export function chapterAt(chapters: readonly number[], duration: number, seconds: number): number {
  const t = wrap(seconds, duration)
  let index = 0
  chapters.forEach((start, i) => {
    if (t >= start) index = i
  })
  return index
}

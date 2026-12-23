import type { BodyPose, Vec3 } from './body'
import type { PersonName } from './figures/looks'
import { easeInOut, wrap } from './motion'

export type ActorStyle = 'faithful' | 'woman' | 'priest' | 'celebrant' | 'confessor' | 'server'
export type ItemName = 'calice' | 'patena' | 'hostia' | 'metadeEsquerda' | 'metadeDireita' | 'missal' | 'livro' | 'cruz' | 'ambula' | 'galhetas' | 'corporal'

export interface Shot {
  readonly position: Vec3
  readonly target: Vec3
  readonly fov: number
}

export interface Move {
  readonly from: Shot
  readonly to: Shot
}

export interface Item {
  readonly name: ItemName
  readonly at: Vec3
  readonly actor?: number
  readonly yaw?: number
}

export interface Trail {
  readonly points: readonly Vec3[]
  readonly glow: number
}

export interface Glow {
  readonly at: Vec3
  readonly amount: number
}

export interface Neighbor {
  readonly who: PersonName
  readonly style: 'crowdMan' | 'crowdWoman'
  readonly scale: number
}

export interface NeighborPose {
  readonly body: BodyPose
  readonly lift: number
}

export interface Frame {
  readonly actors: readonly (BodyPose | null)[]
  readonly shot: Shot
  readonly fade: number
  readonly hostVisible?: boolean
  readonly vestment?: string
  readonly stole?: string
  readonly items?: readonly Item[]
  readonly trail?: Trail
  readonly glow?: Glow
  readonly assembly?: readonly (NeighborPose | null)[]
}

export interface Choreography {
  readonly id: string
  readonly duration: number
  readonly staticTime: number
  readonly cast: readonly ActorStyle[]
  readonly looks?: Readonly<Record<number, PersonName>>
  readonly assembly?: readonly Neighbor[]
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

const between = (a: number, b: number, k: number) => a + (b - a) * k
const vecBetween = (a: Vec3, b: Vec3, k: number): Vec3 => ({ x: between(a.x, b.x, k), y: between(a.y, b.y, k), z: between(a.z, b.z, k) })

export function shotAt({ from, to }: Move, progress: number): Shot {
  const k = progress * 0.5 + easeInOut(progress) * 0.5
  return { position: vecBetween(from.position, to.position, k), target: vecBetween(from.target, to.target, k), fov: between(from.fov, to.fov, k) }
}

export function chapterAt(chapters: readonly number[], duration: number, seconds: number): number {
  const t = wrap(seconds, duration)
  let index = 0
  chapters.forEach((start, i) => {
    if (t >= start) index = i
  })
  return index
}

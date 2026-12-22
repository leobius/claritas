import type { Point3, Sdf } from './sdf'
import type { BoneId } from '../skeleton'
import type { Surface } from './surfaceNets'

export interface SkinRule {
  readonly bones: readonly BoneId[]
  readonly softness?: number
  readonly splitLegs?: boolean
}

interface PieceBase {
  readonly color: string
  readonly skin: SkinRule
  readonly recolor?: boolean
  readonly keep?: number
}

export interface CarvedPiece extends PieceBase {
  readonly shape: Sdf
  readonly min: Point3
  readonly max: Point3
  readonly step: number
}

export interface ReadyPiece extends PieceBase {
  readonly surface: Surface
}

export type Piece = CarvedPiece | ReadyPiece

export function around(points: readonly Point3[], pad: number): { readonly min: Point3; readonly max: Point3 } {
  const edge = (pick: (...values: number[]) => number, sign: number): Point3 => {
    const axis = (i: number) => pick(...points.map((p) => p[i])) + sign * pad
    return [axis(0), axis(1), axis(2)]
  }
  return { min: edge(Math.min, -1), max: edge(Math.max, 1) }
}

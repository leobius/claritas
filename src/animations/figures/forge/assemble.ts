import { MeshoptSimplifier } from 'meshoptimizer'
import type { FigureData, PaintedRange } from '../figureFile'
import { LEG_SPREAD, Rig } from '../skeleton'
import { shadeOf } from './occlusion'
import type { Piece } from './pieces'
import type { Point3 } from './sdf'
import { boneSegments, INFLUENCES, skinVertex, type Segments } from './skinning'
import { surfaceNets, type Surface } from './surfaceNets'

const NORMAL_WEIGHT = 0.25
const MAX_ERROR = 0.006

function surfaceOf(piece: Piece): Surface {
  return 'surface' in piece ? piece.surface : surfaceNets(piece.shape, piece.min, piece.max, piece.step)
}

export interface Detail {
  readonly keep: number
  readonly error: number
}

const FULL_DETAIL: Detail = { keep: 1, error: MAX_ERROR }

function simplify(surface: Surface, keep: number, maxError: number): Surface {
  if (keep >= 1) return surface
  const position = new Float32Array(surface.position)
  const normal = new Float32Array(surface.normal)
  const target = Math.floor((surface.index.length * keep) / 3) * 3
  const weights = [NORMAL_WEIGHT, NORMAL_WEIGHT, NORMAL_WEIGHT]
  const [index] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(surface.index), position, 3, normal, 3, weights, null, target, maxError)
  const [remap, count] = MeshoptSimplifier.compactMesh(index)
  const compact = (source: Float32Array): number[] => {
    const out = new Array<number>(count * 3).fill(0)
    for (let i = 0; i < remap.length; i++) {
      if (remap[i] >= count) continue
      for (let axis = 0; axis < 3; axis++) out[remap[i] * 3 + axis] = source[i * 3 + axis]
    }
    return out
  }
  return { position: compact(position), normal: compact(normal), index: [...index] }
}

interface SkinnedPiece {
  readonly surface: Surface
  readonly bones: readonly number[]
  readonly weights: readonly number[]
  readonly piece: Piece
}

function skinPiece(piece: Piece, segments: Segments, detail: Detail): SkinnedPiece {
  const surface = simplify(surfaceOf(piece), (piece.keep ?? 1) * detail.keep, detail.error)
  const skins = Array.from({ length: surface.position.length / 3 }, (_, i) => {
    const point: Point3 = [surface.position[i * 3], surface.position[i * 3 + 1], surface.position[i * 3 + 2]]
    return skinVertex(point, piece.skin, segments)
  })
  return { surface, piece, bones: skins.flatMap((skin) => skin.bones), weights: skins.flatMap((skin) => skin.weights) }
}

function byteWeights(weights: readonly number[]): Uint8Array {
  const out = new Uint8Array(weights.length)
  for (let v = 0; v < weights.length; v += INFLUENCES) {
    const rounded = weights.slice(v, v + INFLUENCES).map((w) => Math.round(w * 255))
    const drift = 255 - rounded.reduce((sum, w) => sum + w, 0)
    rounded.forEach((w, k) => (out[v + k] = k === 0 ? w + drift : w))
  }
  return out
}

export async function assembleFigure(pieces: (rig: Rig) => readonly Piece[], detail = FULL_DETAIL): Promise<FigureData> {
  await MeshoptSimplifier.ready
  const rig = new Rig(LEG_SPREAD)
  const segments = boneSegments(rig)
  const skinned = pieces(rig).map((piece) => skinPiece(piece, segments, detail))
  const starts = skinned.reduce<readonly number[]>((all, { surface }) => [...all, all[all.length - 1] + surface.position.length / 3], [0])
  const ranges = skinned.map(({ piece, surface }, i): PaintedRange => ({
    color: piece.color,
    start: starts[i],
    count: surface.position.length / 3,
    ...(piece.recolor ? { recolor: true } : {}),
  }))
  const position = Float32Array.from(skinned.flatMap(({ surface }) => surface.position))
  const normal = Float32Array.from(skinned.flatMap(({ surface }) => surface.normal))
  const index = Uint16Array.from(skinned.flatMap(({ surface }, i) => surface.index.map((v) => v + starts[i])))
  return {
    ranges,
    position,
    normal,
    skinIndex: Uint8Array.from(skinned.flatMap(({ bones }) => bones)),
    skinWeight: byteWeights(skinned.flatMap(({ weights }) => weights)),
    shade: shadeOf({ position, normal, index }),
    index,
  }
}

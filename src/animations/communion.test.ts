import { Vector3 } from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import type { BodyPose } from './body'
import { MAIN_TIMES, WOMAN_TIMES, communion } from './communionPose'
import { applyPose, buildFigure, createFigureMaterials, type Figure } from './figureModel'
import figuresInline from './figures/corpos.bin?inline'
import { decodeFigures } from './figures/figureFile'
import { B, type BoneId } from './figures/skeleton'

const HEAD_CENTER = new Vector3(0, 0.1, 0)
const RINGS = 24
const SECTORS = 48
const MOSTLY = 128
const CUP_RADIUS = 0.066
const CUP_LOW = -0.07
const CUP_HIGH = 0.092
const STEP = 0.05

type Cast = Record<'faithful' | 'woman' | 'priest', Figure>

function verticesOf(figure: Figure, bones: readonly BoneId[]): readonly number[] {
  const { skinIndex, skinWeight } = figure.mesh.geometry.attributes
  const found: number[] = []
  for (let v = 0; v < skinIndex.count; v++) {
    let weight = 0
    for (let k = 0; k < 4; k++) if (bones.includes(skinIndex.getComponent(v, k) as BoneId)) weight += skinWeight.getComponent(v, k) * 255
    if (weight > MOSTLY) found.push(v)
  }
  return found
}

function placed(figure: Figure, vertices: readonly number[]): readonly Vector3[] {
  figure.mesh.updateMatrixWorld(true)
  return vertices.map((v) => figure.mesh.localToWorld(figure.mesh.getVertexPosition(v, new Vector3())))
}

const cellOf = (p: Vector3): number => {
  const ring = Math.min(RINGS - 1, Math.floor((Math.acos(p.y / p.length()) / Math.PI) * RINGS))
  const sector = Math.min(SECTORS - 1, Math.floor(((Math.atan2(p.x, p.z) + Math.PI) / (2 * Math.PI)) * SECTORS))
  return ring * SECTORS + sector
}

function headSurface(figure: Figure): readonly number[] {
  const radii = new Array<number>(RINGS * SECTORS).fill(0)
  const local = placed(figure, verticesOf(figure, [B.Head])).map((p) => figure.bones[B.Head].worldToLocal(p.clone()).sub(HEAD_CENTER))
  local.forEach((p) => {
    radii[cellOf(p)] = Math.max(radii[cellOf(p)], p.length())
  })
  return radii
}

function depthInHead(figure: Figure, surface: readonly number[], points: readonly Vector3[]): number {
  return points.reduce((deepest, point) => {
    const p = figure.bones[B.Head].worldToLocal(point.clone()).sub(HEAD_CENTER)
    return Math.max(deepest, surface[cellOf(p)] - p.length())
  }, -1)
}

function depthInCup(priest: Figure, points: readonly Vector3[]): number {
  return points.reduce((deepest, point) => {
    const p = priest.bones[B.Prop].worldToLocal(point.clone())
    return p.y > CUP_LOW && p.y < CUP_HIGH ? Math.max(deepest, CUP_RADIUS - Math.hypot(p.x, p.z)) : deepest
  }, -1)
}

describe('a mão do sacerdote na comunhão', () => {
  let cast: Cast

  const pose = (t: number): readonly (BodyPose | null)[] => {
    const { actors } = communion.frame(t)
    applyPose(cast.faithful, actors[0])
    applyPose(cast.woman, actors[1])
    applyPose(cast.priest, actors[2])
    return actors
  }

  beforeAll(async () => {
    const figures = decodeFigures(await (await fetch(figuresInline)).arrayBuffer())
    const materials = createFigureMaterials()
    cast = { faithful: buildFigure('faithful', figures, materials), woman: buildFigure('woman', figures, materials), priest: buildFigure('priest', figures, materials) }
    pose(0)
  })

  it.each(['faithful', 'woman'] as const)('nunca entra na cabeça nem empurra a âmbula contra quem comunga (%s)', (who) => {
    const surface = headSurface(cast[who])
    const givingHand = verticesOf(cast.priest, [B.HandR])
    const cupHand = verticesOf(cast.priest, [B.HandL])
    const joined = verticesOf(cast[who], [B.HandL, B.HandR])
    const worst = { mao: -1, ambula: -1, outraMao: -1 }
    for (let t = 0; t < MAIN_TIMES.cut; t += STEP) {
      const actors = pose(t)
      if (!actors[who === 'faithful' ? 0 : 1]) continue
      worst.mao = Math.max(worst.mao, depthInHead(cast[who], surface, placed(cast.priest, givingHand)))
      worst.outraMao = Math.max(worst.outraMao, depthInHead(cast[who], surface, placed(cast.priest, cupHand)))
      worst.ambula = Math.max(worst.ambula, depthInCup(cast.priest, placed(cast[who], joined)))
    }
    expect(worst.mao).toBeLessThan(0)
    expect(worst.outraMao).toBeLessThan(0)
    expect(worst.ambula).toBeLessThan(0)
  }, 60000)

  it.each([
    ['faithful', 0, MAIN_TIMES.receive],
    ['woman', 1, WOMAN_TIMES.receive],
  ] as const)('leva a hóstia até a boca de quem comunga (%s)', (who, index, receive) => {
    expect(pose(receive)[index]).not.toBeNull()
    const surface = headSurface(cast[who])
    cast.priest.mesh.updateMatrixWorld(true)
    const host = cast.priest.host!.getWorldPosition(new Vector3())
    const inHead = cast[who].bones[B.Head].worldToLocal(host.clone())
    expect(Math.abs(inHead.x)).toBeLessThan(0.02)
    expect(inHead.y).toBeGreaterThan(0.02)
    expect(inHead.y).toBeLessThan(0.08)
    expect(-depthInHead(cast[who], surface, [host])).toBeLessThan(0.045)
  })
})

import { Vector3 } from 'three'
import { beforeAll, describe, expect, it } from 'vitest'
import { prayingHand, standing } from '../body'
import { applyPose, buildFigure, createFigureMaterials } from '../figureModel'
import figuresInline from './corpos.bin?inline'
import { decodeFigures, encodeFigures, type BodyStyle, type FigureData, type FigureSet } from './figureFile'
import { forgeFigures } from './forge/forgeFigures'
import { PEOPLE, type Look } from './looks'
import { B } from './skeleton'

const STYLES: readonly BodyStyle[] = ['faithful', 'woman', 'celebrant', 'confessor', 'crowdMan', 'crowdWoman']
const CROWD: readonly BodyStyle[] = ['crowdMan', 'crowdWoman']
const MAX_TRIANGLES = 30000
const MAX_CROWD_TRIANGLES = 4000

const toArrayBuffer = (bytes: Uint8Array): ArrayBuffer => bytes.slice().buffer as ArrayBuffer

describe('corpos das animações', () => {
  let figures: FigureSet
  let file: Uint8Array

  beforeAll(async () => {
    file = new Uint8Array(await (await fetch(figuresInline)).arrayBuffer())
    figures = decodeFigures(toArrayBuffer(file))
  })

  it('o arquivo está em dia com as fórmulas (rode npm run corpos)', async () => {
    const fresh = await forgeFigures()
    expect(fresh.length).toBe(file.length)
    expect(fresh.every((byte, i) => byte === file[i])).toBe(true)
  }, 60000)

  it.each(STYLES)('a figura %s é leve e bem formada', (style) => {
    const { position, normal, skinIndex, skinWeight, shade, index, ranges } = figures[style]
    const vertices = position.length / 3
    expect(normal.length).toBe(position.length)
    expect(shade.length).toBe(vertices)
    expect(index.length / 3).toBeLessThan(CROWD.includes(style) ? MAX_CROWD_TRIANGLES : MAX_TRIANGLES)
    expect(index.every((v) => v < vertices)).toBe(true)
    expect(skinIndex.every((bone) => bone <= B.Prop)).toBe(true)
    expect(ranges.reduce((sum, { count }) => sum + count, 0)).toBe(vertices)
    for (let v = 0; v < vertices; v++) {
      const total = skinWeight[v * 4] + skinWeight[v * 4 + 1] + skinWeight[v * 4 + 2] + skinWeight[v * 4 + 3]
      expect(total).toBe(255)
    }
  })

  it('os pés tocam o chão e a cabeça tem altura de gente', () => {
    const heights = STYLES.map((style) => {
      const y = figures[style].position.filter((_, i) => i % 3 === 1)
      return { low: y.reduce((a, b) => Math.min(a, b)), high: y.reduce((a, b) => Math.max(a, b)) }
    })
    heights.forEach(({ low, high }) => {
      expect(low).toBeGreaterThan(-0.97)
      expect(high - low).toBeGreaterThan(1.6)
      expect(high - low).toBeLessThan(1.9)
    })
  })

  it('só os paramentos mudam de cor', () => {
    const recolored = (style: BodyStyle) => figures[style].ranges.filter((range) => range.recolor).length
    expect(recolored('faithful')).toBe(0)
    expect(recolored('woman')).toBe(0)
    expect(recolored('celebrant')).toBe(1)
    expect(recolored('confessor')).toBe(1)
  })

  it('gravar e ler devolve as mesmas figuras, com tamanhos diferentes', () => {
    const sample = (vertices: number): FigureData => ({
      ranges: [{ color: '#ffffff', start: 0, count: vertices, recolor: true }],
      position: Float32Array.from({ length: vertices * 3 }, (_, i) => Math.sin(i + vertices)),
      normal: Float32Array.from({ length: vertices * 3 }, (_, i) => Math.cos(i * vertices)),
      skinIndex: Uint8Array.from({ length: vertices * 4 }, (_, i) => (i + vertices) % 15),
      skinWeight: Uint8Array.from({ length: vertices * 4 }, (_, i) => (i * vertices) % 256),
      shade: Uint8Array.from({ length: vertices }, (_, i) => (i * 37 + vertices) % 256),
      index: Uint16Array.from({ length: vertices }, (_, i) => vertices - 1 - i),
    })
    const written: FigureSet = { faithful: sample(3), woman: sample(5), celebrant: sample(7), confessor: sample(9), crowdMan: sample(11), crowdWoman: sample(4) }
    const read = decodeFigures(toArrayBuffer(encodeFigures(written)))
    STYLES.forEach((style) => {
      expect(read[style].ranges).toEqual(written[style].ranges)
      expect([...read[style].index]).toEqual([...written[style].index])
      expect([...read[style].skinIndex]).toEqual([...written[style].skinIndex])
      expect([...read[style].skinWeight]).toEqual([...written[style].skinWeight])
      expect([...read[style].shade]).toEqual([...written[style].shade])
      read[style].position.forEach((value, i) => expect(value).toBeCloseTo(written[style].position[i], 3))
      read[style].normal.forEach((value, i) => expect(value).toBeCloseTo(written[style].normal[i], 1))
    })
  })

  it('a sombra das dobras escurece onde o corpo se fecha, sem apagar a figura', () => {
    STYLES.forEach((style) => {
      const { shade } = figures[style]
      const mean = shade.reduce((sum, value) => sum + value, 0) / shade.length
      expect(mean).toBeGreaterThan(150)
      expect(mean).toBeLessThan(245)
      expect(shade.reduce((a, b) => Math.min(a, b))).toBeLessThan(80)
    })
  })

  it('cada pessoa da assembleia tem cores que existem no corpo', () => {
    Object.entries(PEOPLE).forEach(([name, look]: readonly [string, Look]) => {
      const known = new Set(STYLES.flatMap((style) => figures[style].ranges.map((range) => range.color)))
      ;[...Object.keys(look.colors ?? {}), ...(look.without ?? [])].forEach((color) => expect(known, `${name} ${color}`).toContain(color))
    })
  })

  it('sem véu, a figura perde só os triângulos do véu', () => {
    const materials = createFigureMaterials()
    const veiled = buildFigure('crowdWoman', figures, materials, PEOPLE.mae)
    const bare = buildFigure('crowdWoman', figures, materials, PEOPLE.neta)
    expect(bare.mesh.geometry.index!.count).toBeLessThan(veiled.mesh.geometry.index!.count)
    expect(bare.mesh.geometry.index!.count % 3).toBe(0)
  })

  it('recusa um corpo maior que o alcance do arquivo', () => {
    const far = { ...figures.faithful, position: figures.faithful.position.map((v) => v * 3) }
    expect(() => encodeFigures({ ...figures, faithful: far })).toThrow('fora do alcance')
  })

  it('na oração as duas mãos se tocam, palma com palma, com os dedos para o alto', () => {
    const materials = createFigureMaterials()
    const figure = buildFigure('faithful', figures, materials)
    applyPose(figure, standing(0, { leftHand: prayingHand(1), rightHand: prayingHand(-1) }))
    figure.mesh.updateMatrixWorld(true)
    const point = (bone: number, x: number, y: number, z: number) => figure.bones[bone].localToWorld(new Vector3(x, y, z))
    const left = point(B.HandL, 0, -0.1, 0)
    const right = point(B.HandR, 0, -0.1, 0)
    expect(left.distanceTo(right)).toBeLessThan(0.05)
    expect(left.y).toBeGreaterThan(point(B.HandL, 0, 0, 0).y)
    expect(left.x).toBeCloseTo(-right.x, 3)
    const palmOf = (bone: number) => point(bone, 1, 0, 0).sub(point(bone, 0, 0, 0))
    expect(palmOf(B.HandL).x).toBeGreaterThan(0.95)
    expect(palmOf(B.HandR).x).toBeGreaterThan(0.95)
  })
})

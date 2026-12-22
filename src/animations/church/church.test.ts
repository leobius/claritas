import { beforeAll, describe, expect, it } from 'vitest'
import { decodeChurch, type ChurchData } from './churchFile'
import { ALTAR_TOP, PLATFORM, STEP_FRONTS, floorAt } from './measures'
import churchInline from './assets/igreja.bin?inline'

const MAX_TRIANGLES = 90000
const ALTAR_BACK = 3.65

describe('a igreja das animações', () => {
  let church: ChurchData

  beforeAll(async () => {
    church = decodeChurch(await (await fetch(churchInline)).arrayBuffer())
  })

  it('é leve e bem formada', () => {
    const triangles = church.groups.reduce((sum, group) => sum + group.index.length / 3, 0)
    expect(triangles).toBeGreaterThan(5000)
    expect(triangles).toBeLessThan(MAX_TRIANGLES)
    church.groups.forEach(({ name, vertices, attributes, index }) => {
      expect(index.length % 3, name).toBe(0)
      expect(Array.from<number>(index).reduce((max, v) => Math.max(max, v), 0), name).toBeLessThan(vertices)
      Object.values(attributes).forEach(({ data, size }) => expect(data.length, name).toBe(vertices * size))
    })
  })

  it('tem vitrais, dourados, toalha que muda de cor e luz para cada ambiente', () => {
    const names = church.groups.map((group) => group.name)
    expect(names).toEqual(expect.arrayContaining(['vitrais', 'ouro', 'detalhes', 'santuario-tint', 'santuario-art', 'santuario-lace', 'nave-coffer', 'nave-granite', 'confessionario-wood']))
    expect(new Set(church.groups.flatMap((group) => group.light ?? []))).toEqual(new Set(['nave', 'santuario', 'confessionario']))
  })

  it('as velas ficam acima do altar e a lamparina arde perto do sacrário', () => {
    const heights = church.flames.filter((_, i) => i % 3 === 1)
    expect(heights).toHaveLength(8)
    heights.forEach((y) => expect(y).toBeGreaterThan(ALTAR_TOP))
    expect(church.lamp[2]).toBeGreaterThan(ALTAR_BACK)
  })

  it('recusa um arquivo cortado', () => {
    expect(() => decodeChurch(new ArrayBuffer(2))).toThrow('vazio')
    const cut = new ArrayBuffer(8)
    new DataView(cut).setUint32(0, 4000, true)
    expect(() => decodeChurch(cut)).toThrow('incompleto')
  })

  it('os degraus sobem da nave até o presbitério', () => {
    expect(floorAt(0)).toBe(0)
    expect(STEP_FRONTS.map((front) => floorAt(front + 0.01))).toEqual([0.12, 0.24, PLATFORM])
  })
})

import type { ActorStyle } from '../choreography'

export type BodyStyle = Exclude<ActorStyle, 'priest' | 'server'> | 'crowdMan' | 'crowdWoman'

export interface PaintedRange {
  readonly color: string
  readonly start: number
  readonly count: number
  readonly recolor?: boolean
}

export interface FigureData {
  readonly ranges: readonly PaintedRange[]
  readonly position: Float32Array
  readonly normal: Float32Array
  readonly skinIndex: Uint8Array
  readonly skinWeight: Uint8Array
  readonly shade: Uint8Array
  readonly index: Uint16Array
}

export type FigureSet = Readonly<Record<BodyStyle, FigureData>>

interface Entry {
  readonly style: BodyStyle
  readonly vertices: number
  readonly indices: number
  readonly offset: number
  readonly ranges: readonly PaintedRange[]
}

const HEADER_BYTES = 4
const ALIGNMENT = 4
const REACH_METERS = 1.2
const POSITION_STEPS = 32767
const NORMAL_STEPS = 127
const MAX_VERTICES = 65535

const align = (bytes: number) => Math.ceil(bytes / ALIGNMENT) * ALIGNMENT

function layout(vertices: number, indices: number) {
  const position = 0
  const normal = align(position + vertices * 6)
  const skinIndex = align(normal + vertices * 3)
  const skinWeight = skinIndex + vertices * 4
  const shade = skinWeight + vertices * 4
  const index = align(shade + vertices)
  return { position, normal, skinIndex, skinWeight, shade, index, size: align(index + indices * 2) }
}

function quantize(values: Float32Array, steps: number, reach: number): number[] {
  return Array.from(values, (v) => {
    if (Math.abs(v) > reach * 1.001) throw new Error(`Valor fora do alcance do arquivo: ${v}`)
    return Math.round(Math.max(-1, Math.min(1, v / reach)) * steps)
  })
}

export function encodeFigures(figures: FigureSet): Uint8Array {
  let offset = 0
  const entries = (Object.entries(figures) as [BodyStyle, FigureData][]).map(([style, data]): Entry => {
    const vertices = data.position.length / 3
    if (vertices > MAX_VERTICES) throw new Error(`A figura ${style} tem vértices demais: ${vertices}`)
    const entry = { style, vertices, indices: data.index.length, offset, ranges: data.ranges }
    offset += layout(vertices, data.index.length).size
    return entry
  })
  const header = new TextEncoder().encode(JSON.stringify(entries))
  const bodyStart = align(HEADER_BYTES + header.length)
  const bytes = new Uint8Array(bodyStart + offset)
  new DataView(bytes.buffer).setUint32(0, header.length, true)
  bytes.set(header, HEADER_BYTES)
  entries.forEach(({ style, vertices, indices, offset: start }) => {
    const data = figures[style]
    const at = layout(vertices, indices)
    const base = bodyStart + start
    new Int16Array(bytes.buffer, base + at.position, vertices * 3).set(quantize(data.position, POSITION_STEPS, REACH_METERS))
    new Int8Array(bytes.buffer, base + at.normal, vertices * 3).set(quantize(data.normal, NORMAL_STEPS, 1))
    bytes.set(data.skinIndex, base + at.skinIndex)
    bytes.set(data.skinWeight, base + at.skinWeight)
    bytes.set(data.shade, base + at.shade)
    new Uint16Array(bytes.buffer, base + at.index, indices).set(data.index)
  })
  return bytes
}

export function decodeFigures(buffer: ArrayBuffer): FigureSet {
  const headerLength = new DataView(buffer).getUint32(0, true)
  const entries = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, HEADER_BYTES, headerLength))) as readonly Entry[]
  const bodyStart = align(HEADER_BYTES + headerLength)
  const figures = entries.map(({ style, vertices, indices, offset, ranges }): readonly [BodyStyle, FigureData] => {
    const at = layout(vertices, indices)
    const base = bodyStart + offset
    return [
      style,
      {
        ranges,
        position: Float32Array.from(new Int16Array(buffer, base + at.position, vertices * 3), (v) => (v / POSITION_STEPS) * REACH_METERS),
        normal: Float32Array.from(new Int8Array(buffer, base + at.normal, vertices * 3), (v) => v / NORMAL_STEPS),
        skinIndex: new Uint8Array(buffer, base + at.skinIndex, vertices * 4),
        skinWeight: new Uint8Array(buffer, base + at.skinWeight, vertices * 4),
        shade: new Uint8Array(buffer, base + at.shade, vertices),
        index: new Uint16Array(buffer, base + at.index, indices),
      },
    ]
  })
  return Object.fromEntries(figures) as unknown as FigureSet
}

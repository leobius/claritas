export type NumberKind = 'int16' | 'uint16' | 'uint8' | 'int8' | 'uint32'

interface StoredAttribute {
  readonly offset: number
  readonly size: number
  readonly type: NumberKind
}

interface StoredGroup {
  readonly name: string
  readonly vertices: number
  readonly indices: number
  readonly attributes: Readonly<Record<string, StoredAttribute>>
  readonly index: { readonly offset: number; readonly type: NumberKind }
  readonly light?: string
  readonly map?: string
}

interface Header {
  readonly reach: number
  readonly detailReach: number
  readonly lightScale: number
  readonly flames: readonly number[]
  readonly lamp: readonly [number, number, number]
  readonly groups: readonly StoredGroup[]
}

export type NumberArray = Int16Array | Uint16Array | Uint8Array | Int8Array | Uint32Array

export interface ChurchAttribute {
  readonly data: NumberArray
  readonly size: number
}

export interface ChurchGroup {
  readonly name: string
  readonly vertices: number
  readonly attributes: Readonly<Record<string, ChurchAttribute>>
  readonly index: Uint16Array | Uint32Array
  readonly light?: string
  readonly map?: string
}

export interface ChurchData extends Omit<Header, 'groups'> {
  readonly groups: readonly ChurchGroup[]
}

const HEADER_BYTES = 4
const DISPLAY_GAMMA = 2.2
const FULL = 65535
const LINEAR = Uint16Array.from({ length: 256 }, (_, i) => Math.round((i / 255) ** DISPLAY_GAMMA * FULL))

const READERS: Readonly<Record<NumberKind, (buffer: ArrayBuffer, offset: number, count: number) => NumberArray>> = {
  int16: (buffer, offset, count) => new Int16Array(buffer, offset, count),
  uint16: (buffer, offset, count) => new Uint16Array(buffer, offset, count),
  uint8: (buffer, offset, count) => new Uint8Array(buffer, offset, count),
  int8: (buffer, offset, count) => new Int8Array(buffer, offset, count),
  uint32: (buffer, offset, count) => new Uint32Array(buffer, offset, count),
}

function linearColors(data: NumberArray): Uint16Array {
  return Uint16Array.from(data, (value) => LINEAR[value])
}

export function decodeChurch(buffer: ArrayBuffer): ChurchData {
  if (buffer.byteLength < HEADER_BYTES) throw new Error('Arquivo da igreja vazio')
  const length = new DataView(buffer).getUint32(0, true)
  if (HEADER_BYTES + length > buffer.byteLength) throw new Error('Arquivo da igreja incompleto')
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, HEADER_BYTES, length))) as Header
  const base = HEADER_BYTES + length
  const groups = header.groups.map((group): ChurchGroup => {
    const attributes = Object.entries(group.attributes).map(([key, { offset, size, type }]) => {
      const data = READERS[type](buffer, base + offset, group.vertices * size)
      return [key, { size, data: key === 'color' ? linearColors(data) : data }] as const
    })
    return {
      name: group.name,
      vertices: group.vertices,
      attributes: Object.fromEntries(attributes),
      index: READERS[group.index.type](buffer, base + group.index.offset, group.indices) as Uint16Array | Uint32Array,
      ...(group.light ? { light: group.light } : {}),
      ...(group.map ? { map: group.map } : {}),
    }
  })
  return { ...header, groups }
}

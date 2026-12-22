import { RepeatWrapping, SRGBColorSpace, TextureLoader, type Texture } from 'three'
import { goldMatcap } from '../stage/textures'
import art from './assets/arte.webp?url'
import churchUrl from './assets/igreja.bin?url'
import confessionalLight from './assets/luz-confessionario.webp?url'
import naveLight from './assets/luz-nave.webp?url'
import sanctuaryLight from './assets/luz-santuario.webp?url'
import choirFloor from './assets/piso-choir.webp?url'
import naveFloor from './assets/piso-nave.webp?url'
import ashlar from './assets/tecido-ashlar.webp?url'
import damask from './assets/tecido-damask.webp?url'
import heaven from './assets/tecido-heaven.webp?url'
import lilies from './assets/tecido-lilies.webp?url'
import marble from './assets/tecido-marble.webp?url'
import plaster from './assets/tecido-plaster.webp?url'
import wood from './assets/tecido-wood.webp?url'
import glass from './assets/vitrais.webp?url'
import { decodeChurch, type ChurchData } from './churchFile'

const TILES = { ashlar, plaster, marble, wood, nave: naveFloor, choir: choirFloor, damask, lilies, heaven }
const PICTURES = { art, glass }
const MAX_ANISOTROPY = 4

export interface ChurchTextures {
  readonly maps: Readonly<Record<string, Texture>>
  readonly lights: Readonly<Record<string, Texture>>
  readonly gold: Texture
}

export interface Church {
  readonly data: ChurchData
  readonly textures: ChurchTextures
}

let pendingData: Promise<ChurchData> | null = null

async function download(): Promise<ChurchData> {
  const response = await fetch(churchUrl)
  if (!response.ok) throw new Error(`A igreja das animações não carregou: ${response.status}`)
  return decodeChurch(await response.arrayBuffer())
}

function loadData(): Promise<ChurchData> {
  pendingData ??= download().catch((error: unknown) => {
    pendingData = null
    throw error
  })
  return pendingData
}

async function loadAll(loader: TextureLoader, urls: Readonly<Record<string, string>>, prepare: (texture: Texture) => void): Promise<Readonly<Record<string, Texture>>> {
  const entries = Object.entries(urls).map(async ([name, url]) => {
    const texture = await loader.loadAsync(url)
    texture.anisotropy = MAX_ANISOTROPY
    prepare(texture)
    return [name, texture] as const
  })
  return Object.fromEntries(await Promise.all(entries))
}

function asColor(texture: Texture): void {
  texture.colorSpace = SRGBColorSpace
}

export async function loadChurch(withConfessional: boolean): Promise<Church> {
  const loader = new TextureLoader()
  const lights = { nave: naveLight, santuario: sanctuaryLight, ...(withConfessional ? { confessionario: confessionalLight } : {}) }
  const data = await loadData()
  const repeated = (texture: Texture) => {
    asColor(texture)
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
    texture.repeat.setScalar(data.detailReach)
  }
  const [tiles, pictures, lit] = await Promise.all([
    loadAll(loader, TILES, repeated),
    loadAll(loader, PICTURES, asColor),
    loadAll(loader, lights, (texture) => {
      asColor(texture)
      texture.channel = 1
    }),
  ])
  const gold = goldMatcap()
  return { data, textures: { maps: { ...tiles, ...pictures }, lights: lit, gold } }
}

export function disposeChurch({ textures }: Church): void {
  ;[...Object.values(textures.maps), ...Object.values(textures.lights), textures.gold].forEach((texture) => texture.dispose())
}


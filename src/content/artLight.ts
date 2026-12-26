import type { CSSProperties } from 'react'
import type { Saint } from '../saints/types'
import { ART_LIGHTS, type ArtLight } from './art/luzes'
import { NOVENAS_LIGHTS } from './art/luzesNovenas'
import { PRAYER_LIGHTS } from './art/luzesOracoes'
import { TRIDENTINA_LIGHTS } from './art/luzesTridentina'
import { STATION_LIGHTS } from './art/luzesViaSacra'
import { IMAGES, type ArtImage } from './images'

const LIGHTS: Readonly<Record<string, ArtLight>> = { ...TRIDENTINA_LIGHTS, ...PRAYER_LIGHTS, ...NOVENAS_LIGHTS, ...STATION_LIGHTS, ...ART_LIGHTS }
const PLAIN_LIGHT: ArtLight = { foco: [50, 25], luz: ['#f7e3b5', '#dbe6f5', '#f6d8cb'] }

export function nameOf({ arquivo }: ArtImage): string {
  return arquivo.slice(arquivo.lastIndexOf('/') + 1, arquivo.lastIndexOf('.'))
}

export function artLight(art: ArtImage | undefined): ArtLight {
  return (art && LIGHTS[nameOf(art)]) ?? PLAIN_LIGHT
}

export function focusOf(art: ArtImage, headroom = 0): string {
  const [x, y] = artLight(art).foco
  return `${x}% ${Math.max(0, y - headroom)}%`
}

export function faceOf(art: ArtImage): string {
  return `/imagens/rostos/${nameOf(art)}.webp`
}

export function lightOf(art: ArtImage | undefined): CSSProperties {
  const [a, b, c] = artLight(art).luz
  return { '--luz-a': a, '--luz-b': b, '--luz-c': c } as CSSProperties
}

export function paintingOf(saint: Pick<Saint, 'id' | 'celebrationIds'>): ArtImage | undefined {
  return IMAGES[saint.id] ?? saint.celebrationIds.map((id) => IMAGES[id]).find(Boolean)
}

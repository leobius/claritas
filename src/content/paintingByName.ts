import { GOSPEL_ART } from './art/evangelhos'
import { nameOf } from './artLight'
import { IMAGES, type ArtImage } from './images'

const BY_NAME: ReadonlyMap<string, ArtImage> = new Map([...Object.values(IMAGES), ...Object.values(GOSPEL_ART)].flatMap((art) => (art ? [[nameOf(art), art] as const] : [])))

export function paintingByName(name: string): ArtImage | undefined {
  return BY_NAME.get(name)
}

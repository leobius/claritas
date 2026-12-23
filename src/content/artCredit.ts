import type { ArtImage } from './images'

export function creditToCarry(art: ArtImage | undefined): string | undefined {
  if (!art || !/^CC BY/.test(art.licenca)) return undefined
  return `${art.titulo}, ${art.autor}. ${art.licenca}. Recortada.`
}

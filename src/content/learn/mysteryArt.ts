import { paintingByName } from '../paintingByName'
import type { ArtImage } from '../images'

const PAINTINGS: Readonly<Record<string, readonly string[]>> = {
  gozosos: ['anunciacao-do-senhor', 'visitacao', 'natal', 'apresentacao-do-senhor', 'evangelho-doutores'],
  luminosos: ['batismo-do-senhor', 'evangelho-cana', 'evangelho-montanha', 'transfiguracao', 'evangelho-ceia'],
  dolorosos: ['evangelho-horto', 'evangelho-flagelacao', 'evangelho-ecce', 'evangelho-cruz', 'sexta-feira-santa'],
  gloriosos: ['pascoa', 'ascensao', 'pentecostes', 'assuncao', 'nossa-senhora-rainha'],
}

export function mysteryArt(setId: string, mystery: number): ArtImage | undefined {
  const name = PAINTINGS[setId]?.[mystery]
  return name === undefined ? undefined : paintingByName(name)
}

export function largeMysteryArt(setId: string, mystery: number): ArtImage | undefined {
  const art = mysteryArt(setId, mystery)
  return art && { ...art, arquivo: `/imagens/misterios/${PAINTINGS[setId][mystery]}.webp` }
}

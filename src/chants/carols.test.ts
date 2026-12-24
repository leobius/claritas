import { describe, expect, it } from 'vitest'
import { NOITE_FELIZ } from '../specials/natal/textos'
import { CAROLS, SILENT_NIGHT, SILENT_NIGHT_LINES, lineAt } from './carols'
import { CHANTS } from './catalog'

const files = import.meta.glob('/public/musicas/*.ogg')

describe('canções de Natal', () => {
  it('cada uma tem arquivo, licença livre e fonte, e não se mistura com o gregoriano', () => {
    CAROLS.forEach((carol) => {
      expect(files[`/public${carol.arquivo}`], carol.slug).toBeDefined()
      expect(carol.licenca).toMatch(/^(Domínio público|CC BY(-SA)? \d\.\d)$/)
      expect(carol.fonte).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(CHANTS.some(({ slug }) => slug === carol.slug)).toBe(false)
    })
  })

  it('toda linha de "Noite feliz" tem o seu tempo, em ordem e dentro da gravação', () => {
    expect(SILENT_NIGHT_LINES).toHaveLength(NOITE_FELIZ.flat().length)
    expect(SILENT_NIGHT_LINES).toEqual(SILENT_NIGHT_LINES.toSorted((a, b) => a - b))
    expect(SILENT_NIGHT_LINES.at(-1)).toBeLessThan(SILENT_NIGHT.duracao)
  })

  it('a linha acesa segue a música: nenhuma na introdução nem depois do fim', () => {
    expect(lineAt(SILENT_NIGHT_LINES, 5)).toBe(-1)
    expect(lineAt(SILENT_NIGHT_LINES, 12)).toBe(0)
    expect(lineAt(SILENT_NIGHT_LINES, 55)).toBe(6)
    expect(lineAt(SILENT_NIGHT_LINES, 146)).toBe(-1)
    expect(lineAt([], 3)).toBe(-1)
  })
})

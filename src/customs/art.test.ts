import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { CUSTOM_ART } from './data/art'
import { customById } from './index'

const FILES = new Set(Object.keys(import.meta.glob(['/public/imagens/*.jpg', '/public/imagens/costumes/*.webp'])).map((path) => path.replace('/public', '')))
const entries = Object.entries(CUSTOM_ART)

describe('pinturas dos costumes', () => {
  it('cada pintura é de um costume, existe no app e aparece uma vez', () => {
    entries.forEach(([id, { arquivo }]) => {
      expect(customById(id), id).toBeDefined()
      expect(FILES.has(arquivo), arquivo).toBe(true)
    })
    expect(new Set(entries.map(([, { arquivo }]) => arquivo)).size).toBe(entries.length)
  })

  it('todas dizem de onde vieram e o que mostram', () => {
    entries.forEach(([id, { autor, titulo, data, fonte, licenca, foco, mostra }]) => {
      expect(fonte, id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:\S+$/)
      expect(['Domínio público', 'CC0'], id).toContain(licenca)
      ;[autor, titulo, data].forEach((text) => expect(text.length, id).toBeGreaterThan(2))
      expect(copyProblems(mostra, { min: 40, max: 180 }), id).toEqual([])
      foco.forEach((at) => expect(at >= 0 && at <= 100, id).toBe(true))
    })
  })
})

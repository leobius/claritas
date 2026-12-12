import { describe, expect, it } from 'vitest'
import type { Saint } from '../types'
import { SAINTS_SETEMBRO } from './setembro'
import { SAINTS_OUTUBRO } from './outubro'
import { SAINTS_NOVEMBRO } from './novembro'
import { SAINTS_DEZEMBRO } from './dezembro'

const MESES: ReadonlyArray<readonly [string, readonly Saint[]]> = [
  ['setembro', SAINTS_SETEMBRO],
  ['outubro', SAINTS_OUTUBRO],
  ['novembro', SAINTS_NOVEMBRO],
  ['dezembro', SAINTS_DEZEMBRO],
]

const TODOS = MESES.flatMap(([, santos]) => santos)

describe('santos de setembro a dezembro', () => {
  it('não repete ids nem celebrações', () => {
    const ids = TODOS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    const celebracoes = TODOS.flatMap((s) => s.celebrationIds)
    expect(new Set(celebracoes).size).toBe(celebracoes.length)
  })

  it('não duplica a página de Guadalupe', () => {
    expect(TODOS.some((s) => s.id === 'nossa-senhora-de-guadalupe')).toBe(false)
  })

  it.each(MESES)('%s: cada mês tem santos', (_mes, santos) => {
    expect(santos.length).toBeGreaterThan(0)
  })

  it.each(TODOS.map((s) => [s.id, s] as const))('%s tem os campos obrigatórios', (_id, s) => {
    expect(s.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(s.celebrationIds).toContain(s.id)
    for (const campo of [s.nome, s.subtitulo, s.dataFesta, s.resumo]) {
      expect(campo.trim().length).toBeGreaterThan(0)
    }
    expect(s.historia.length).toBeGreaterThanOrEqual(3)
    expect(s.historia.every((p) => p.trim().length > 0)).toBe(true)
    expect(s.milagres.length).toBeGreaterThanOrEqual(1)
    expect(s.milagres.every((m) => m.titulo.trim() && m.texto.trim())).toBe(true)
    expect(s.fontes.length).toBeGreaterThanOrEqual(2)
  })
})

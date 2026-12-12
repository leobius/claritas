import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { SAINTS } from '..'
import type { Saint } from '../types'
import { SAINTS_MAIO } from './maio'
import { SAINTS_JUNHO } from './junho'
import { SAINTS_JULHO } from './julho'
import { SAINTS_AGOSTO } from './agosto'

const MESES: ReadonlyArray<readonly [string, readonly Saint[]]> = [
  ['maio', SAINTS_MAIO],
  ['junho', SAINTS_JUNHO],
  ['julho', SAINTS_JULHO],
  ['agosto', SAINTS_AGOSTO],
]

const TODOS = MESES.flatMap(([, santos]) => santos)
const CELEBRACOES = new Set(SAINTS.flatMap((s) => s.celebrationIds))
const TIPOS_COM_PAGINA = new Set(['santo', 'martir', 'maria', 'anjos'])
const MOVEIS = ['maria-mae-da-igreja', 'imaculado-coracao', 'pedro-e-paulo', 'assuncao']

describe('santos de maio a agosto', () => {
  it('não repete ids nem celebrações', () => {
    const ids = TODOS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    const celebracoes = TODOS.flatMap((s) => s.celebrationIds)
    expect(new Set(celebracoes).size).toBe(celebracoes.length)
  })

  it('cobre todas as celebrações de santos de maio a agosto do calendário', () => {
    const faltando = FIXED_CELEBRATIONS.filter(
      (c) => c.month >= 5 && c.month <= 8 && TIPOS_COM_PAGINA.has(c.kind) && !CELEBRACOES.has(c.id),
    ).map((c) => c.id)
    expect(faltando).toEqual([])
    for (const id of MOVEIS) expect(CELEBRACOES.has(id)).toBe(true)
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

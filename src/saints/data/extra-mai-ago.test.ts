import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { ROWS_MAI_AGO } from '../../liturgy/rows/maiAgo'
import { SAINTS } from '../index'
import type { Saint } from '../types'
import { SAINTS_EXTRA_MAIO } from './extra-maio'
import { SAINTS_EXTRA_JUNHO } from './extra-junho'
import { SAINTS_EXTRA_JULHO } from './extra-julho'
import { SAINTS_EXTRA_AGOSTO } from './extra-agosto'

const MESES: ReadonlyArray<readonly [string, readonly Saint[]]> = [
  ['maio', SAINTS_EXTRA_MAIO],
  ['junho', SAINTS_EXTRA_JUNHO],
  ['julho', SAINTS_EXTRA_JULHO],
  ['agosto', SAINTS_EXTRA_AGOSTO],
]

const EXTRAS = MESES.flatMap(([, santos]) => santos)

const OUTROS_EXTRAS = Object.entries(
  import.meta.glob<Record<string, unknown>>(['./extra-*.ts', '!./extra-*.test.ts'], { eager: true }),
)
  .filter(([caminho]) => !/extra-(maio|junho|julho|agosto)\.ts$/.test(caminho))
  .flatMap(([, modulo]) => Object.values(modulo).filter(Array.isArray).flat() as Saint[])

const TODOS: readonly Saint[] = [...SAINTS, ...EXTRAS, ...OUTROS_EXTRAS].filter(
  (s, i, lista) => lista.indexOf(s) === i,
)
const CELEBRACOES = new Set(TODOS.flatMap((s) => s.celebrationIds))
const TIPOS_COM_PAGINA = new Set(['santo', 'martir', 'maria', 'anjos'])

describe('santos extras de maio a agosto', () => {
  it('não repete ids nem celebrações em todos os arquivos de santos', () => {
    const ids = TODOS.map((s) => s.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
    const celebracoes = TODOS.flatMap((s) => s.celebrationIds)
    expect(celebracoes.filter((id, i) => celebracoes.indexOf(id) !== i)).toEqual([])
  })

  it('não repete ids de celebrações no calendário fixo', () => {
    const ids = FIXED_CELEBRATIONS.map((c) => c.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })

  it('as novas linhas do calendário ficam entre maio e agosto', () => {
    for (const [, mes] of ROWS_MAI_AGO) expect(mes >= 5 && mes <= 8).toBe(true)
  })

  it('cobre todas as celebrações de santos de maio a agosto do calendário', () => {
    const faltando = FIXED_CELEBRATIONS.filter(
      (c) => c.month >= 5 && c.month <= 8 && TIPOS_COM_PAGINA.has(c.kind) && !CELEBRACOES.has(c.id),
    ).map((c) => c.id)
    expect(faltando).toEqual([])
  })

  it('inclui Santa Paulina e São Pier Giorgio Frassati', () => {
    const ids = EXTRAS.map((s) => s.id)
    expect(ids).toContain('santa-paulina')
    expect(ids).toContain('sao-pier-giorgio-frassati')
  })

  it.each(MESES)('%s: o arquivo extra tem santos', (_mes, santos) => {
    expect(santos.length).toBeGreaterThan(0)
  })

  it.each(EXTRAS.map((s) => [s.id, s] as const))('%s tem os campos obrigatórios', (_id, s) => {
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
    expect(s.fontes.every((f) => f.trim().length > 0)).toBe(true)
  })
})

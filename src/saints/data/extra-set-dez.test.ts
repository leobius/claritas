import { describe, expect, it } from 'vitest'
import { SAINTS } from '../index'
import type { Saint } from '../types'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { ROWS_SET_DEZ } from '../../liturgy/rows/setDez'
import { SAINTS_EXTRA_SETEMBRO } from './extra-setembro'
import { SAINTS_EXTRA_OUTUBRO } from './extra-outubro'
import { SAINTS_EXTRA_NOVEMBRO } from './extra-novembro'
import { SAINTS_EXTRA_DEZEMBRO } from './extra-dezembro'

const EXTRAS: readonly Saint[] = [
  ...SAINTS_EXTRA_SETEMBRO,
  ...SAINTS_EXTRA_OUTUBRO,
  ...SAINTS_EXTRA_NOVEMBRO,
  ...SAINTS_EXTRA_DEZEMBRO,
]

const TODOS: readonly Saint[] = [...SAINTS.filter((s) => !EXTRAS.includes(s)), ...EXTRAS]

const KINDS_COM_PAGINA = new Set(['santo', 'martir', 'maria', 'anjos'])
const MESES = new Set([9, 10, 11, 12])

describe('santos extras de setembro a dezembro', () => {
  it('não repete ids nem celebrações entre todos os arquivos', () => {
    const ids = TODOS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    const celebracoes = TODOS.flatMap((s) => s.celebrationIds)
    expect(new Set(celebracoes).size).toBe(celebracoes.length)
  })

  it('as linhas novas do calendário não repetem ids', () => {
    const ids = FIXED_CELEBRATIONS.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ROWS_SET_DEZ.every(([, mes]) => MESES.has(mes))).toBe(true)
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
  })

  it('toda celebração de santo, mártir, Maria ou anjos de setembro a dezembro tem página', () => {
    const comPagina = new Set(TODOS.flatMap((s) => s.celebrationIds))
    const semPagina = FIXED_CELEBRATIONS.filter(
      (c) => MESES.has(c.month) && KINDS_COM_PAGINA.has(c.kind) && !comPagina.has(c.id),
    ).map((c) => c.id)
    expect(semPagina).toEqual([])
  })
})

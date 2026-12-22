import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { ROWS_JAN_ABR } from '../../liturgy/rows/janAbr'
import { ART_EXTRA_ABRIL } from '../../content/art/extra-abril'
import { ART_EXTRA_FEVEREIRO } from '../../content/art/extra-fevereiro'
import { ART_EXTRA_JANEIRO } from '../../content/art/extra-janeiro'
import { ART_EXTRA_MARCO } from '../../content/art/extra-marco'
import type { Saint } from '../types'
import { SAINTS_EXTRA_ABRIL } from './extra-abril'
import { SAINTS_EXTRA_FEVEREIRO } from './extra-fevereiro'
import { SAINTS_EXTRA_JANEIRO } from './extra-janeiro'
import { SAINTS_EXTRA_MARCO } from './extra-marco'

const EXTRA_JAN_ABR = [...SAINTS_EXTRA_JANEIRO, ...SAINTS_EXTRA_FEVEREIRO, ...SAINTS_EXTRA_MARCO, ...SAINTS_EXTRA_ABRIL]

const modules = import.meta.glob<Record<string, unknown>>(['./*.ts', '!./*.test.ts'], { eager: true })

function isSaint(value: unknown): value is Saint {
  return typeof value === 'object' && value !== null && 'id' in value && 'celebrationIds' in value
}

const ALL_SAINTS: readonly Saint[] = [
  ...new Set(
    Object.values(modules).flatMap((mod) => Object.values(mod).flatMap((value) => (Array.isArray(value) ? value.filter(isSaint) : isSaint(value) ? [value] : []))),
  ),
]

const SAINT_KINDS = new Set(['santo', 'martir', 'maria', 'anjos'])

describe('santos extras de janeiro a abril', () => {
  it('têm ids únicos entre todos os arquivos de santos', () => {
    const ids = ALL_SAINTS.map((s) => s.id)
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
    expect(duplicates).toEqual([])
    for (const s of EXTRA_JAN_ABR) expect(ids, s.id).toContain(s.id)
  })

  it('não repetem celebrationIds de outros arquivos', () => {
    const ids = ALL_SAINTS.flatMap((s) => s.celebrationIds)
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
    expect(duplicates).toEqual([])
  })

  it('têm os campos obrigatórios preenchidos', () => {
    for (const s of EXTRA_JAN_ABR) {
      expect(s.nome.trim(), s.id).not.toBe('')
      expect(s.subtitulo.trim(), s.id).not.toBe('')
      expect(s.dataFesta.trim(), s.id).not.toBe('')
      expect(s.resumo.trim(), s.id).not.toBe('')
      expect(s.celebrationIds.length, s.id).toBeGreaterThan(0)
      expect(s.historia.length, s.id).toBeGreaterThanOrEqual(3)
      expect(s.milagres.length, s.id).toBeGreaterThanOrEqual(1)
      expect(s.fontes.length, s.id).toBeGreaterThanOrEqual(2)
      for (const m of s.milagres) {
        expect(m.titulo.trim(), s.id).not.toBe('')
        expect(m.texto.trim(), s.id).not.toBe('')
      }
    }
  })

  it('usam celebrationIds que existem no calendário', () => {
    const calendar = new Set(FIXED_CELEBRATIONS.map((c) => c.id))
    for (const s of EXTRA_JAN_ABR) {
      for (const id of s.celebrationIds) expect(calendar.has(id), id).toBe(true)
    }
  })

  it('cobrem todas as celebrações de santos de janeiro a abril no calendário', () => {
    const covered = new Set(ALL_SAINTS.flatMap((s) => s.celebrationIds))
    const missing = FIXED_CELEBRATIONS.filter((c) => c.month <= 4 && SAINT_KINDS.has(c.kind) && !covered.has(c.id)).map(
      (c) => c.id,
    )
    expect(missing).toEqual([])
  })

  it('não duplicam ids no calendário fixo e ficam entre janeiro e abril', () => {
    const ids = FIXED_CELEBRATIONS.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const [id, month] of ROWS_JAN_ABR) expect(month >= 1 && month <= 4, id).toBe(true)
  })

  it('têm arte em domínio público com arquivo no padrão', () => {
    const art = { ...ART_EXTRA_JANEIRO, ...ART_EXTRA_FEVEREIRO, ...ART_EXTRA_MARCO, ...ART_EXTRA_ABRIL }
    const saintIds = new Set(EXTRA_JAN_ABR.map((s) => s.id))
    for (const [id, image] of Object.entries(art)) {
      expect(saintIds.has(id), id).toBe(true)
      expect(image.arquivo).toBe(`/imagens/${id}.jpg`)
      expect(image.licenca).toBe('Domínio público')
      expect(image.fonte.startsWith('https://commons.wikimedia.org/wiki/File:')).toBe(true)
    }
  })
})

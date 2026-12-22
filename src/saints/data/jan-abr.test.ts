import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { ROWS_DEVOCAO_JAN_ABR } from '../../liturgy/rows/devocao-jan-abr'
import { ROWS_JAN_ABR } from '../../liturgy/rows/janAbr'
import { ART_ABRIL } from '../../content/art/abril'
import { ART_FEVEREIRO } from '../../content/art/fevereiro'
import { ART_JANEIRO } from '../../content/art/janeiro'
import { ART_MARCO } from '../../content/art/marco'
import { SAINTS_ABRIL } from './abril'
import { SAINTS_FEVEREIRO } from './fevereiro'
import { SAINTS_JANEIRO } from './janeiro'
import { SAINTS_MARCO } from './marco'

const ALL = [...SAINTS_JANEIRO, ...SAINTS_FEVEREIRO, ...SAINTS_MARCO, ...SAINTS_ABRIL]
const EXTRAS = new Set([
  'nossa-senhora-dos-navegantes',
  'santa-josefina-bakhita',
  'sao-patricio',
  'sao-vicente-ferrer',
  'santa-bernadete',
  'sao-expedito',
  'santa-gianna-beretta-molla',
])
const SAINT_KINDS = new Set(['santo', 'martir', 'maria', 'anjos'])
const EXTRA_ROW_IDS = new Set([...ROWS_JAN_ABR, ...ROWS_DEVOCAO_JAN_ABR].map(([id]) => id))

describe('santos de janeiro a abril', () => {
  it('têm ids únicos', () => {
    const ids = ALL.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('têm os campos obrigatórios preenchidos', () => {
    for (const s of ALL) {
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

  it('cobrem todas as celebrações de santos do calendário fixo de janeiro a abril', () => {
    const covered = new Set(ALL.flatMap((s) => s.celebrationIds))
    const expected = FIXED_CELEBRATIONS.filter(
      (c) =>
        c.month <= 4 && SAINT_KINDS.has(c.kind) && c.id !== 'nossa-senhora-de-guadalupe' && !EXTRA_ROW_IDS.has(c.id),
    )
    for (const c of expected) expect(covered.has(c.id), c.id).toBe(true)
  })

  it('usam ids do calendário ou das devoções extras', () => {
    const calendar = new Set(FIXED_CELEBRATIONS.map((c) => c.id))
    for (const s of ALL) {
      for (const id of s.celebrationIds) expect(calendar.has(id) || EXTRAS.has(id), id).toBe(true)
    }
  })

  it('têm arte em domínio público com arquivo no padrão', () => {
    const art = { ...ART_JANEIRO, ...ART_FEVEREIRO, ...ART_MARCO, ...ART_ABRIL }
    for (const [id, image] of Object.entries(art)) {
      expect(image.arquivo).toBe(`/imagens/${id}.jpg`)
      expect(image.licenca).toBe('Domínio público')
      expect(image.fonte.startsWith('https://commons.wikimedia.org/wiki/File:')).toBe(true)
    }
  })
})

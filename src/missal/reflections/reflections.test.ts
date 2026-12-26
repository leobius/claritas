import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { copyProblems } from '../../text/copyCheck'
import { readingsFor } from '../lectionary'
import { findReflection, loadReflections, type Reflection } from './index'

const FIRST_DAY = Date.UTC(2026, 0, 1)
const DAYS = 2557
const DAY_MS = 86_400_000
const FEWEST_WORDS = 30
const MOST_WORDS = 140
const MOST_PARAGRAPHS = 3
const LIMITS = { min: 30, max: 900 }
const FIELDS = ['evangelho', 'dias', 'autor', 'obra', 'paragrafos']

const reflections = await loadReflections()
const gospelOf = (key: string) => readingsFor(liturgicalDay(fromIsoKey(key)))?.evangelho ?? ''
const gospels = [...new Set(Array.from({ length: DAYS }, (_, index) => readingsFor(liturgicalDay(new Date(FIRST_DAY + index * DAY_MS)))?.evangelho ?? ''))]
const nameOf = ({ autor, evangelho }: Reflection) => `${autor}, ${evangelho}`
const failing = (isWrong: (reflection: Reflection) => boolean) => reflections.filter(isWrong).map(nameOf)

describe('reflexões do dia', () => {
  it('têm de um a três parágrafos, com 30 a 140 palavras no total', () => {
    expect(failing(({ paragrafos }) => paragrafos.length < 1 || paragrafos.length > MOST_PARAGRAPHS)).toEqual([])
    const words = ({ paragrafos }: Reflection) => paragrafos.join(' ').split(/\s+/).length
    expect(failing((reflection) => words(reflection) < FEWEST_WORDS || words(reflection) > MOST_WORDS)).toEqual([])
  })

  it('estão escritas do jeito do app', () => {
    expect(reflections.flatMap(({ paragrafos, autor, obra }) => [...paragrafos.flatMap((text) => copyProblems(text, LIMITS)), ...copyProblems(`${autor}, ${obra}.`, { max: 120 })])).toEqual([])
  })

  it('dizem de quem é o texto, e só trazem os campos que a tela usa', () => {
    expect(failing((reflection) => !reflection.autor || !reflection.obra || Object.keys(reflection).some((field) => !FIELDS.includes(field)))).toEqual([])
  })

  it('acompanham um Evangelho que está no Lecionário', () => {
    expect(failing((reflection) => !gospels.some((gospel) => findReflection([reflection], gospel, '')))).toEqual([])
  })

  it('caem num dia em que se lê aquele Evangelho', () => {
    expect(failing((reflection) => (reflection.dias ?? []).some((key) => findReflection([reflection], gospelOf(key), key) === undefined))).toEqual([])
  })
})

describe('reflexão de um dia', () => {
  const one: Reflection = { evangelho: 'Lc 2,22-40', dias: ['2026-12-27'], autor: 'A', obra: 'O', paragrafos: ['x'] }
  const other: Reflection = { ...one, dias: ['2029-12-30'], autor: 'B' }

  it('é achada mesmo quando a Missa permite uma forma breve', () => {
    expect(findReflection([one], 'Lc 2,22-40 ou 2,22.39-40', '2026-12-27')).toBe(one)
  })

  it('é escolhida pela data quando há mais de uma', () => {
    expect(findReflection([one, other], 'Lc 2,22-40', '2029-12-30')).toBe(other)
    expect(findReflection([one, other], 'Lc 2,22-40', '2032-12-26')).toBe(one)
  })

  it('não aparece para outro Evangelho', () => {
    expect(findReflection([one], 'Lc 2,22-35', '2026-12-29')).toBeUndefined()
  })
})

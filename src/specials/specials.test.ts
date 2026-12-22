import { describe, expect, it } from 'vitest'
import { SPECIALS, activeSpecial, currentNotice, specialGuidedPrayer } from '.'
import { fromIsoKey } from '../liturgy/dates'
import { prayerById } from '../prayers'
import type { SpecialBlock } from './types'

const EMOJI = /\p{Extended_Pictographic}/u
const MAX_WORDS = 50
const INTERNAL_KEYS: ReadonlySet<string> = new Set(['tipo', 'id', 'guiadaId', 'prayerId', 'parte', 'arquivo'])

const noticeOn = (day: string) => {
  const active = activeSpecial(day)
  return active && currentNotice(active, day)
}

const strings = (value: unknown): readonly string[] => {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(strings)
  if (typeof value === 'object' && value !== null) return Object.entries(value).flatMap(([key, item]) => (INTERNAL_KEYS.has(key) ? [] : strings(item)))
  return []
}

const blocks = SPECIALS.flatMap((special) => special.partes.flatMap((part) => part.blocos))
const ofType = <T extends SpecialBlock['tipo']>(tipo: T) => blocks.filter((block): block is Extract<SpecialBlock, { tipo: T }> => block.tipo === tipo)

describe('o especial da época', () => {
  it('aparece perto do Natal e sai sozinho depois do Dia de Reis', () => {
    expect(activeSpecial('2026-12-15')).toBeUndefined()
    expect(activeSpecial('2026-12-22')?.special.id).toBe('natal-e-ano-novo')
    expect(activeSpecial('2027-01-06')?.ano).toBe(2026)
    expect(activeSpecial('2027-01-07')).toBeUndefined()
    expect(activeSpecial('2027-12-24')?.ano).toBe(2027)
  })

  it('em qualquer ano fica até a Epifania, para os Reis Magos chegarem ao presépio', () => {
    for (let ano = 2026; ano <= 2060; ano++) {
      const [special] = SPECIALS
      const crib = special.partes.flatMap((part) => part.blocos).find((block) => block.tipo === 'presepio')
      expect(crib!.reisEm(ano) <= special.periodo(ano).fim, String(ano)).toBe(true)
      expect(special.periodo(ano).fim >= `${ano + 1}-01-06`).toBe(true)
    }
  })

  it('cada fase tem o seu aviso, com chave própria para aparecer uma vez só', () => {
    expect(['2026-12-22', '2026-12-24', '2026-12-25', '2026-12-31', '2027-01-02'].map((day) => noticeOn(day)?.notice.id)).toEqual(['natal', 'ceia', 'dia-de-natal', 'ano-novo', 'ano-novo'])
    expect(noticeOn('2026-12-22')?.key).toBe('natal-e-ano-novo:2026:natal')
    expect(noticeOn('2027-12-22')?.key).not.toBe(noticeOn('2026-12-22')?.key)
  })

  it('conta os dias que faltam', () => {
    expect(noticeOn('2026-12-22')?.chamada).toBe('Faltam 3 dias para o Natal')
    expect(noticeOn('2026-12-31')?.chamada).toBe('Falta 1 dia para o ano novo')
    expect(noticeOn('2027-01-01')?.chamada).toBe('Feliz ano novo')
    expect(noticeOn('2027-01-03')?.chamada).toBe('Ano novo')
  })

  it('avisos abrem partes que existem e as datas são válidas', () => {
    for (const special of SPECIALS) {
      for (const notice of special.avisos) {
        expect(special.partes.some((part) => part.id === notice.parte), notice.id).toBe(true)
        expect(fromIsoKey(notice.desde(2026)).getTime()).not.toBeNaN()
      }
    }
  })
})

describe('conteúdo do especial', () => {
  it('atalhos e orações guiadas apontam para textos do app', () => {
    for (const { itens } of ofType('atalhos')) {
      for (const { page } of itens) if (page.kind === 'oracao') expect(prayerById(page.id), page.id).toBeDefined()
    }
    for (const { opcoes } of ofType('oracoes-guiadas')) {
      for (const { guiadaId } of opcoes) expect(specialGuidedPrayer(guiadaId), guiadaId).toBeDefined()
    }
    for (const step of SPECIALS.flatMap((special) => special.guiadas).flatMap((guided) => guided.passos)) {
      if (step.prayerId) expect(prayerById(step.prayerId), step.prayerId).toBeDefined()
    }
  })

  it('segue as regras de texto: Igreja e Missa com maiúscula, sem emoji nem travessão', () => {
    for (const text of strings(SPECIALS)) {
      expect(text).not.toMatch(EMOJI)
      expect(text.replace(/https?:\S+|\/imagens\S+/g, '')).not.toMatch(/\bigreja\b|\bmissa\b|—/)
    }
  })

  it('as respostas são curtas, para ler no celular', () => {
    const answers = [...ofType('perguntas').flatMap((block) => block.itens.map((item) => item.resposta)), ...ofType('roteiro').flatMap((block) => block.itens.map((item) => item.texto))]
    for (const answer of answers) expect(answer.split(/\s+/).length, answer).toBeLessThanOrEqual(MAX_WORDS)
  })
})

import { describe, expect, it } from 'vitest'
import { artLight } from '../content/artLight'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { scriptMinutes } from '../rosary/script'
import { copyProblems } from '../text/copyCheck'
import { stationArt } from './art'
import { isWayDay } from './day'
import { ADORATION, CLOSING, CONTRITION, LOVE, PASSAGE } from './prayers'
import { WAY_SOURCES } from './sources'
import { STATIONS } from './stations'
import { CLOSING_PLACE, wayCord, wayOfTheCross, wayPlace } from './way'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/via-sacra/*.webp')).map((path) => path.replace('/public', '')))
const full = wayOfTheCross(false)
const short = wayOfTheCross(true)
const count = (text: string, { linhas } = full) => linhas.filter(({ texto }) => texto.startsWith(text)).length

describe('Via-Sacra', () => {
  it('tem as catorze estações da tradição, nove no Evangelho e cinco guardadas pela tradição', () => {
    expect(STATIONS).toHaveLength(14)
    expect(STATIONS.filter(({ base }) => base === 'tradicao').map(({ titulo }) => titulo)).toEqual([
      'Jesus cai pela primeira vez',
      'Jesus encontra sua Mãe',
      'Verônica enxuga o rosto de Jesus',
      'Jesus cai pela segunda vez',
      'Jesus cai pela terceira vez',
    ])
  })

  it('cada estação abre com o versículo, e a estrofe acompanha a passagem de uma para outra', () => {
    ;[full, short].forEach((way) => {
      expect(count('Nós vos adoramos', way)).toBe(14)
      expect(count('Porque pela vossa santa cruz', way)).toBe(14)
      expect(count('Santa Mãe, isto vos peço', way)).toBe(13)
      expect(way.linhas.filter(({ tipo }) => tipo === 'silencio')).toHaveLength(14)
      expect(wayCord(way.passos)).toHaveLength(14)
    })
  })

  it('a forma breve deixa Pai-Nosso, Ave-Maria e Glória para o fim', () => {
    const at = (way: typeof full, titulo: string) => way.passos.filter((step) => step.titulo === titulo).map(({ estacao }) => estacao)
    expect(at(full, 'Pai-Nosso')).toEqual(Array.from({ length: 14 }, (_, index) => index + 1))
    expect(at(short, 'Pai-Nosso')).toEqual([CLOSING_PLACE])
    expect(at(short, 'Glória ao Pai')).toEqual([CLOSING_PLACE])
  })

  it('dura o que dura uma Via-Sacra na paróquia, e a breve cabe em meia hora', () => {
    expect(scriptMinutes(full, 'normal')).toBeGreaterThan(28)
    expect(scriptMinutes(full, 'normal')).toBeLessThan(47)
    expect(scriptMinutes(short, 'normal')).toBeLessThan(30)
  })

  it('todo passo tem fala, na ordem, e diz em que estação está', () => {
    ;[full, short].forEach(({ passos, linhas }) => {
      passos.forEach((_, passo) => expect(linhas.some((line) => line.passo === passo)).toBe(true))
      expect(linhas.every((line, index) => index === 0 || line.passo >= linhas[index - 1].passo)).toBe(true)
      expect(passos.every(({ estacao }, index) => index === 0 || estacao >= passos[index - 1].estacao)).toBe(true)
    })
    const [opening, meditation] = full.passos.filter(({ estacao }) => estacao === 5)
    expect(wayPlace(opening)).toBe('')
    expect(wayPlace(meditation)).toBe('5ª estação · Meditação')
  })

  it('cada estação tem a sua pintura, com a luz e o crédito', () => {
    const arts = STATIONS.map((_, index) => stationArt(index + 1))
    expect(new Set(arts.map(({ arquivo }) => arquivo)).size).toBe(14)
    arts.forEach((art) => {
      expect(FILES.has(art.arquivo), art.arquivo).toBe(true)
      expect(art.licenca).toContain('Didier Descouens')
      expect(artLight(art).foco).not.toEqual([50, 25])
    })
  })

  it('os textos seguem o padrão da casa', () => {
    const prayers = [CONTRITION, LOVE, PASSAGE, CLOSING, ADORATION.puxa, ADORATION.responde, ...STATIONS.flatMap(({ considerai, oracao }) => [considerai, oracao])]
    const problems = prayers.flatMap((text) => copyProblems(text, { min: 20, max: 520 }))
    expect(problems.filter((problem) => !problem.startsWith('usa palavra que pede explicação'))).toEqual([])
    expect(STATIONS.flatMap(({ nota }) => copyProblems(nota, { min: 20, max: 140 }))).toEqual([])
    WAY_SOURCES.forEach((source) => expect(source).toMatch(/https:\/\/\S+$/))
  })
})

describe('dia de Via-Sacra', () => {
  const on = (key: string) => isWayDay(key, liturgicalDay(fromIsoKey(key)))

  it('é toda sexta-feira da Quaresma, até a Sexta-feira Santa', () => {
    ;['2027-02-12', '2027-02-19', '2027-03-19', '2027-03-26'].forEach((key) => expect(on(key), key).toBe(true))
  })

  it('não aparece nos outros dias', () => {
    ;['2027-02-05', '2027-02-10', '2027-02-14', '2027-04-02', '2026-12-25'].forEach((key) => expect(on(key), key).toBe(false))
  })
})

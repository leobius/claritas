import { describe, expect, it } from 'vitest'
import { addDays, daysBetween, fromIsoKey, isoKey } from '../liturgy/dates'
import { PRAYERS, prayerById } from '../prayers'
import { copyProblems } from '../text/copyCheck'
import { saintById } from '../saints'
import { NOVENAS, novenaById, novenaOfSaint } from './index'
import { novenaAsPrayer } from './asPrayer'
import { novenaGuide } from './guide'
import { novenaLength } from './length'
import { bySeason, firstDayFor, nextSeason, seasonIn } from './season'
import { novenaState, stateLine } from './state'
import { seasonLabel, seasonSpan } from './seasonText'
import type { NovenaImage, NovenaStep } from './types'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/**/*.{jpg,webp}')).map((path) => path.replace('/public', '')))
const each = <T,>(read: (id: string) => T) => NOVENAS.map(({ id }) => read(id))

describe('novenas', () => {
  it('não repete novena, e cada uma abre também como oração', () => {
    expect(new Set(each((id) => id)).size).toBe(NOVENAS.length)
    for (const { id } of NOVENAS) expect(PRAYERS.filter((prayer) => prayer.id === id), id).toHaveLength(1)
  })

  it('a duração guardada no celular é a mesma da página', () => {
    for (const { id, dias } of NOVENAS) expect(novenaLength(id), id).toBe(dias)
  })

  it('quando há texto para cada dia, há um para todos os dias', () => {
    for (const { id, dias, porDia, passos } of NOVENAS) {
      expect(passos.some(({ tipo }) => tipo === 'do-dia'), id).toBe(Boolean(porDia))
      if (porDia) expect(porDia, id).toHaveLength(dias)
    }
  })

  it('só chama oração e santo que existem', () => {
    for (const { id, passos, santos = [] } of NOVENAS) {
      for (const passo of passos) if (passo.tipo === 'conhecida') for (const oracao of [passo.oracao, ...(passo.seguidas ?? [])]) expect(prayerById(oracao), `${id}: ${oracao}`).toBeDefined()
      for (const santo of santos) expect(saintById(santo), santo).toBeDefined()
    }
  })

  it('cada santo leva a uma novena só, e a novena leva de volta a ele', () => {
    const santos = NOVENAS.flatMap((novena) => novena.santos ?? [])
    expect(new Set(santos).size).toBe(santos.length)
    for (const novena of NOVENAS) for (const santo of novena.santos ?? []) expect(novenaOfSaint(santo)?.id).toBe(novena.id)
  })

  it('termina na véspera da festa, quando a festa tem dia certo', () => {
    for (const novena of NOVENAS) {
      const { inicio, festa } = seasonIn(novena, 2027)
      expect([novena.dias, novena.dias - 1], novena.id).toContain(daysBetween(inicio, festa))
    }
  })

  it('os textos da página seguem as regras de escrita', () => {
    const problems = NOVENAS.flatMap(({ titulo, gancho, historia, sinal, imagens, porDia = [] }) => [
      ...copyProblems(titulo, { max: 44 }),
      ...copyProblems(gancho, { max: 110 }),
      ...historia.flatMap(({ quando, texto }) => [...copyProblems(quando, { max: 34 }), ...copyProblems(texto, { max: 190 })]),
      ...copyProblems(sinal.titulo, { max: 40 }),
      ...copyProblems(sinal.texto, { max: 420 }),
      ...porDia.flatMap((day) => copyProblems(day.titulo, { max: 90 })),
      ...Object.values(imagens).flatMap(({ legenda }: NovenaImage) => copyProblems(legenda, { max: 190 })),
    ])
    expect(problems).toEqual([])
  })

  it('toda pintura existe, é livre e diz de onde veio', () => {
    for (const { id, imagens } of NOVENAS) {
      for (const { arquivo, autor, licenca, fonte } of Object.values(imagens)) {
        expect(FILES.has(arquivo), `${id}: ${arquivo}`).toBe(true)
        expect(licenca, arquivo).toMatch(/^(Domínio público|CC0|CC BY(-SA)? \d\.\d)$/)
        if (licenca.startsWith('CC BY')) expect(autor, arquivo).toMatch(/(foto|reprodução) de /i)
        expect(fonte, arquivo).toMatch(/^https:\/\//)
      }
      expect(new Set(Object.values(imagens).map(({ arquivo }) => arquivo)).size, id).toBe(3)
    }
  })

  it('a história cabe numa linha do tempo curta', () => {
    for (const { id, historia } of NOVENAS) {
      expect(historia.length, id).toBeGreaterThanOrEqual(3)
      expect(historia.length, id).toBeLessThanOrEqual(5)
    }
  })

  it('traz as fontes', () => {
    for (const { id, fontes } of NOVENAS) expect(fontes.join('').length, id).toBeGreaterThan(40)
  })
})

describe('oração guiada da novena', () => {
  it('todo dia de toda novena tem texto em cada passo', () => {
    for (const novena of NOVENAS) {
      for (let day = 1; day <= novena.dias; day++) {
        const { linhas, total, cord } = novenaGuide(novena, day)
        expect(cord, novena.id).toHaveLength(total)
        expect(new Set(linhas.map(({ passo }) => passo)).size, `${novena.id}, ${day}`).toBe(total)
        expect(linhas.every(({ texto }) => texto.trim().length > 0)).toBe(true)
      }
    }
  })

  it('no Natal, cada noite traz a sua antífona e dez estrelas', () => {
    const natal = novenaById('novena-de-natal')!
    const text = (day: number) => novenaGuide(natal, day).linhas.map(({ texto }) => texto).join(' ')
    expect(text(2)).toContain('Ó Sabedoria')
    expect(text(8)).toContain('Ó Emanuel')
    expect(text(8)).not.toContain('Ó Sabedoria')
    expect(novenaGuide(natal, 1).cord.filter(({ kind }) => kind === 'simbolo')).toHaveLength(10)
  })
})

describe('época de cada novena', () => {
  const natal = novenaById('novena-de-natal')!
  const espirito = novenaById('novena-espirito-santo')!

  it('sabe em que dia se está e quanto falta', () => {
    expect(nextSeason(natal, '2026-12-20').dia).toBe(5)
    expect(nextSeason(natal, '2026-12-24').dia).toBe(9)
    expect(nextSeason(natal, '2026-12-25')).toMatchObject({ dia: null, faltam: 356 })
    expect(nextSeason(natal, '2026-12-14').faltam).toBe(2)
  })

  it('quem entra no meio da Novena de Natal reza a noite de hoje, e nas outras começa do primeiro dia', () => {
    expect(firstDayFor(natal, '2026-12-20')).toBe('2026-12-16')
    expect(firstDayFor(natal, '2026-12-10')).toBe('2026-12-16')
    expect(firstDayFor(natal, '2026-12-26')).toBe('2027-12-16')
    expect(firstDayFor(espirito, '2027-05-09')).toBe('2027-05-09')
  })

  it('a de Pentecostes acaba no sábado, véspera da festa', () => {
    const { inicio, festa } = seasonIn(espirito, 2027)
    expect([isoKey(inicio), isoKey(addDays(inicio, 8)), isoKey(festa)]).toEqual(['2027-05-07', '2027-05-15', '2027-05-16'])
    expect(fromIsoKey('2027-05-16').getUTCDay()).toBe(0)
  })

  it('escreve a época como se fala', () => {
    expect(seasonSpan(natal, nextSeason(natal, '2026-12-14'))).toBe('De 16 a 24 de dezembro')
    expect(seasonLabel(nextSeason(natal, '2026-12-15'))).toBe('Começa amanhã')
    expect(seasonLabel(nextSeason(natal, '2026-12-16'))).toBe('Começa hoje')
    expect(seasonLabel(nextSeason(natal, '2026-12-18'))).toBe('É o tempo dela')
  })

  it('põe na frente a que está no tempo ou chega antes', () => {
    expect(bySeason(NOVENAS, '2026-12-20')[0].id).toBe('novena-de-natal')
    expect(bySeason(NOVENAS, '2027-05-08')[0].id).toBe('novena-espirito-santo')
  })
})

describe('novena terminada', () => {
  const started = (startDate: string) => ({ prayerId: 'novena-aparecida', startDate })

  it('no dia seguinte agradece sem dizer que todos os dias foram rezados', () => {
    const state = novenaState(started('2026-10-03'), '2026-10-12')
    expect(state.tipo).toBe('concluida')
    expect(stateLine(state, 9)).toBe('Os 9 dias terminaram. Agradeça, seja qual for a resposta.')
  })

  it('marcada para o ano que vem, diz o ano', () => {
    const marked = (today: string) => stateLine(novenaState({ prayerId: 'novena-de-natal', startDate: '2027-12-16' }, today), 9)
    expect(marked('2026-12-26')).toBe('Começa em 16 de dezembro de 2027')
    expect(marked('2027-12-10')).toBe('Começa em 16 de dezembro')
  })

  it('depois disso volta ao começo, para poder ser marcada de novo', () => {
    expect(novenaState(started('2025-10-03'), '2026-10-12').tipo).toBe('parada')
    expect(novenaState(started('2026-10-03'), '2026-10-13').tipo).toBe('parada')
  })
})

describe('novena como oração', () => {
  it('conta os passos em português', () => {
    const prayer = novenaAsPrayer({ ...novenaById('novena-de-natal')!, passos: [{ tipo: 'conhecida', oracao: 'gloria-ao-pai', vezes: 24, entre: 'Rogai por nós.' }] })
    expect(prayer.comoRezar).toEqual(['Reze o Glória ao Pai, 24 vezes. Depois de cada Glória ao Pai: "Rogai por nós."'])
  })

  const beadsOf = (passo: NovenaStep) => novenaGuide({ ...novenaById('novena-santa-rita')!, passos: [passo] }, 1).cord

  it('o terço tem cinco dezenas, cada uma com a conta grande e dez pequenas', () => {
    expect(beadsOf({ tipo: 'terco', titulo: 'Terço', grande: 'Eterno Pai.', pequena: 'Pela sua dolorosa Paixão.', dezenas: 5 })).toHaveLength(55)
  })

  it('as orações que se rezam seguidas ficam na mesma conta', () => {
    expect(beadsOf({ tipo: 'conhecida', oracao: 'ave-maria', seguidas: ['gloria-ao-pai'], vezes: 3 })).toHaveLength(3)
  })

  it('a orientação entre parênteses vira um momento de silêncio, e cada verso fica na sua linha', () => {
    const { linhas } = novenaGuide({ ...novenaById('novena-santa-rita')!, passos: [{ tipo: 'oracao', titulo: 'Oração', texto: ['(Peça a graça.)', 'Um verso,\noutro verso.'] }] }, 1)
    expect(linhas.map(({ tipo }) => tipo)).toEqual(['silencio', 'oracao', 'oracao'])
  })
})

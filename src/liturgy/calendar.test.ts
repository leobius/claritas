import { describe, expect, it } from 'vitest'
import { liturgicalDay, monthDays } from './calendar'
import { easterSunday, fromIsoKey, isoKey } from './dates'

const day = (key: string) => liturgicalDay(fromIsoKey(key))

const findDate = (year: number, id: string) => {
  for (let month = 1; month <= 12; month++) {
    const found = monthDays(year, month).find((d) => d.celebration?.id === id)
    if (found) return found.key
  }
  return undefined
}

describe('easterSunday', () => {
  it.each([
    [2024, '2024-03-31'],
    [2025, '2025-04-20'],
    [2026, '2026-04-05'],
    [2027, '2027-03-28'],
    [2028, '2028-04-16'],
    [2030, '2030-04-21'],
    [2038, '2038-04-25'],
  ])('calcula a Páscoa de %i', (year, expected) => {
    expect(isoKey(easterSunday(year))).toBe(expected)
  })
})

describe('datas móveis de 2027 (Brasil)', () => {
  it.each([
    ['epifania', '2027-01-03'],
    ['batismo-do-senhor', '2027-01-10'],
    ['quarta-feira-de-cinzas', '2027-02-10'],
    ['domingo-de-ramos', '2027-03-21'],
    ['pascoa', '2027-03-28'],
    ['ascensao', '2027-05-09'],
    ['pentecostes', '2027-05-16'],
    ['corpus-christi', '2027-05-27'],
    ['pedro-e-paulo', '2027-07-04'],
    ['assuncao', '2027-08-15'],
    ['todos-os-santos', '2027-11-07'],
    ['cristo-rei', '2027-11-21'],
    ['sagrada-familia', '2027-12-26'],
  ])('%s cai em %s', (id, expected) => {
    expect(findDate(2027, id)).toBe(expected)
  })

  it('transfere a Anunciação, que cai na Quinta-feira Santa, para depois da Oitava da Páscoa', () => {
    expect(day('2027-03-25').celebration?.id).toBe('quinta-feira-santa')
    expect(findDate(2027, 'anunciacao-do-senhor')).toBe('2027-04-05')
  })
})

describe('transferências do Brasil em anos de borda', () => {
  it('celebra São Pedro e São Paulo no domingo entre 28/6 e 4/7', () => {
    expect(findDate(2026, 'pedro-e-paulo')).toBe('2026-06-28')
    expect(findDate(2025, 'pedro-e-paulo')).toBe('2025-06-29')
    expect(findDate(2027, 'pedro-e-paulo')).toBe('2027-07-04')
  })

  it('mantém Todos os Santos no sábado e Finados no domingo quando 2/11 é domingo', () => {
    expect(day('2025-11-01').celebration?.id).toBe('todos-os-santos')
    expect(day('2025-11-02').celebration?.id).toBe('finados')
    expect(day('2031-11-01').celebration?.id).toBe('todos-os-santos')
    expect(day('2031-11-02').celebration?.id).toBe('finados')
  })

  it('celebra Finados em 2/11 nos outros anos, com Todos os Santos no domingo', () => {
    expect(day('2026-11-01').celebration?.id).toBe('todos-os-santos')
    expect(day('2026-11-02').celebration?.id).toBe('finados')
    expect(day('2027-11-02').celebration?.id).toBe('finados')
    expect(findDate(2027, 'todos-os-santos')).toBe('2027-11-07')
  })

  it('antecipa a Natividade de São João Batista quando o Sagrado Coração cai em 24/6', () => {
    expect(day('2022-06-24').celebration?.id).toBe('sagrado-coracao')
    expect(day('2022-06-23').celebration?.id).toBe('natividade-de-sao-joao-batista')
    expect(findDate(2027, 'natividade-de-sao-joao-batista')).toBe('2027-06-24')
  })
})

describe('tempos e cores', () => {
  it('reconhece o 3º Domingo do Advento como Gaudete, em rosa', () => {
    const gaudete = day('2026-12-13')
    expect(gaudete.season).toBe('advento')
    expect(gaudete.color).toBe('rosa')
    expect(gaudete.title).toBe('3º Domingo do Advento (Gaudete)')
  })

  it('celebra Nossa Senhora de Guadalupe em 12/12/2026', () => {
    const d = day('2026-12-12')
    expect(d.celebration?.id).toBe('nossa-senhora-de-guadalupe')
    expect(d.color).toBe('branco')
  })

  it('nomeia o dia de semana pelo tempo e pela semana', () => {
    expect(day('2026-12-01').title).toBe('Terça-feira da 1ª Semana do Advento')
    expect(day('2027-02-11').title).toBe('Quinta-feira depois das Cinzas')
    expect(day('2027-03-22').title).toBe('Segunda-feira da Semana Santa')
    expect(day('2027-03-30').title).toBe('Terça-feira da Oitava da Páscoa')
    expect(day('2026-12-29').title).toBe('5º dia da Oitava do Natal')
  })

  it('numera as semanas do Tempo Comum antes e depois da Páscoa', () => {
    expect(day('2027-01-17').title).toBe('2º Domingo do Tempo Comum')
    expect(day('2027-11-14').title).toBe('33º Domingo do Tempo Comum')
    expect(day('2027-06-13').color).toBe('verde')
  })

  it('usa rosa no Domingo Laetare', () => {
    expect(day('2027-03-07').color).toBe('rosa')
  })

  it.each(['2024-12-08', '2030-12-08', '2027-12-08'])('no Brasil, a Imaculada Conceição fica no dia 8, mesmo em domingo do Advento (%s)', (key) => {
    expect(day(key).celebration?.id).toBe('imaculada-conceicao')
    expect(day(key).color).toBe('branco')
    expect(findDate(Number(key.slice(0, 4)), 'imaculada-conceicao')).toBe(key)
  })

  it('segue o calendário próprio do Brasil nas datas e nos graus', () => {
    const carmo = day('2027-07-16').celebration
    expect([carmo?.id, carmo?.rank]).toEqual(['nossa-senhora-do-carmo', 'festa'])
    const azevedo = day('2027-07-17').celebration
    expect([azevedo?.id, azevedo?.rank, day('2027-07-17').color]).toEqual(['inacio-de-azevedo', 'memoria', 'vermelho'])
    const optional = (key: string) => day(key).commemorations.map((c) => c.id)
    expect(optional('2027-10-05')).toEqual(['sao-benedito'])
    expect(optional('2027-10-06')).toContain('santa-faustina')
    expect(optional('2027-06-08')).toContain('santo-efrem')
    expect(optional('2027-07-08')).toContain('agostinho-zhao-rong')
    expect(optional('2027-08-12')).toContain('ponciano-e-hipolito')
    expect(day('2028-07-04').commemorations.map((c) => c.id)).toContain('santa-isabel-de-portugal')
  })

  it('celebra a festa na Quaresma, mas não a memória obrigatória', () => {
    expect(day('2027-02-22').celebration?.id).toBe('catedra-de-sao-pedro')
    const memorial = day('2005-02-10')
    expect(memorial.season).toBe('quaresma')
    expect(memorial.celebration).toBeUndefined()
    expect(memorial.color).toBe('roxo')
    expect(memorial.commemorations.map((c) => c.id)).toEqual(['santa-escolastica'])
  })

  it('mostra memórias facultativas sem mudar a cor do dia', () => {
    const d = day('2027-01-20')
    expect(d.celebration).toBeUndefined()
    expect(d.commemorations.map((c) => c.id)).toContain('sao-sebastiao')
    expect(d.color).toBe('verde')
  })

  it('celebra Nossa Senhora Aparecida mesmo em domingo', () => {
    expect(day('2025-10-12').celebration?.id).toBe('nossa-senhora-aparecida')
  })

  it('gera todos os dias de cada mês', () => {
    expect(monthDays(2027, 2)).toHaveLength(28)
    expect(monthDays(2028, 2)).toHaveLength(29)
  })
})

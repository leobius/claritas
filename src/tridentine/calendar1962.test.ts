import { describe, expect, it } from 'vitest'
import { addDays, fromIsoKey } from '../liturgy/dates'
import { day1962 } from './calendar1962'

const at = (key: string) => day1962(fromIsoKey(key))

describe('calendário de 1962', () => {
  it('domingo Gaudete em rosa', () => {
    expect(at('2026-12-13')).toMatchObject({ tempo: 'Advento', cor: 'rosa', titulo: '3º Domingo do Advento (Gaudete)' })
  })

  it('têmporas do Advento depois do Gaudete', () => {
    expect(at('2026-12-16').notas[0]).toContain('Têmporas')
    expect(at('2026-12-18').notas[0]).toContain('Têmporas')
    expect(at('2026-12-19').notas[0]).toContain('Têmporas')
    expect(at('2026-12-17').notas).toHaveLength(0)
  })

  it('Epifania fixa em 6 de janeiro e Sagrada Família no domingo seguinte', () => {
    expect(at('2027-01-06').titulo).toBe('Epifania do Senhor')
    expect(at('2027-01-03').titulo).toBe('Santíssimo Nome de Jesus')
    expect(at('2027-01-10').titulo).toContain('Sagrada Família')
    expect(at('2027-01-13').titulo).toBe('Comemoração do Batismo do Senhor')
    expect(at('2027-01-17')).toMatchObject({ tempo: 'Tempo depois da Epifania', cor: 'verde', titulo: '2º Domingo depois da Epifania' })
  })

  it('Santíssimo Nome no dia 2 quando não há domingo entre 2 e 5', () => {
    // Em 2028, 2 de janeiro é domingo. Em 2030, 6 de janeiro é domingo e não há domingo entre 2 e 5.
    expect(at('2028-01-02').titulo).toBe('Santíssimo Nome de Jesus')
    expect(at('2030-01-02').titulo).toBe('Santíssimo Nome de Jesus')
    expect(at('2030-01-03').titulo).toBeUndefined()
  })

  it('Septuagésima, Quaresma e Paixão em 2027', () => {
    expect(at('2027-01-24').titulo).toBe('Domingo da Septuagésima')
    expect(at('2027-02-07').titulo).toBe('Domingo da Quinquagésima')
    expect(at('2027-02-10')).toMatchObject({ tempo: 'Quaresma', titulo: 'Quarta-feira de Cinzas' })
    expect(at('2027-02-17').notas[0]).toContain('Têmporas')
    expect(at('2027-03-07')).toMatchObject({ cor: 'rosa', titulo: '4º Domingo da Quaresma (Laetare)' })
    expect(at('2027-03-14')).toMatchObject({ tempo: 'Tempo da Paixão', titulo: '1º Domingo da Paixão' })
    expect(at('2027-03-26')).toMatchObject({ cor: 'preto', titulo: 'Sexta-feira da Paixão e Morte do Senhor' })
  })

  it('Tempo Pascal com rogações e oitava de Pentecostes', () => {
    expect(at('2027-03-28').titulo).toBe('Domingo da Páscoa da Ressurreição')
    expect(at('2027-04-04').titulo).toContain('in Albis')
    expect(at('2027-04-25').notas.join(' ')).toContain('Ladainhas Maiores')
    expect(at('2027-05-03').notas[0]).toContain('Rogações')
    expect(at('2027-05-06').titulo).toBe('Ascensão do Senhor')
    expect(at('2027-05-16')).toMatchObject({ cor: 'vermelho', titulo: 'Domingo de Pentecostes' })
    expect(at('2027-05-19')).toMatchObject({ titulo: 'Oitava de Pentecostes' })
    expect(at('2027-05-19').notas[0]).toContain('Têmporas')
  })

  it('depois de Pentecostes, com Cristo Rei no último domingo de outubro', () => {
    expect(at('2027-05-23').titulo).toContain('Santíssima Trindade')
    expect(at('2027-05-27').titulo).toBe('Corpus Christi')
    expect(at('2027-06-04').titulo).toBe('Sagrado Coração de Jesus')
    expect(at('2027-05-30').titulo).toBe('2º Domingo depois de Pentecostes')
    expect(at('2027-09-22').notas[0]).toContain('Têmporas')
    expect(at('2027-10-31').titulo).toBe('Cristo Rei')
    expect(at('2027-11-21').titulo).toBe('Último Domingo depois de Pentecostes')
  })

  it('todo dia de 2027 tem tempo e cor, e todo domingo tem nome', () => {
    for (let i = 0; i < 365; i++) {
      const date = addDays(fromIsoKey('2027-01-01'), i)
      const day = day1962(date)
      expect(day.tempo).toBeTruthy()
      expect(day.cor).toBeTruthy()
      if (date.getUTCDay() === 0 && !(date.getUTCMonth() === 11 && date.getUTCDate() > 25)) {
        expect(day.titulo, date.toISOString()).toBeTruthy()
        expect(day.titulo).not.toContain('undefined')
      }
    }
  })
})

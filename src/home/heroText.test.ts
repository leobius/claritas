import { describe, expect, it } from 'vitest'
import { dayCard } from '../content/dayCard'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { heroText, titleSize } from './heroText'

const TODAY: Parameters<typeof heroText>[2] = { isToday: true, hour: 9, name: '' }
const OTHER = { isToday: false, hour: 9, name: '' }

function textFor(key: string, context = TODAY) {
  const day = liturgicalDay(fromIsoKey(key))
  return heroText(day, dayCard(day), context)
}

describe('texto do destaque do dia', () => {
  it('cumprimenta e diz o que a Igreja celebra hoje', () => {
    expect(textFor('2026-12-25', { ...TODAY, name: 'Ana' })).toMatchObject({
      lead: 'Bom dia, Ana. Hoje a Igreja celebra',
      title: 'Natal do Senhor',
      size: 'grande',
    })
  })

  it('em outro dia mostra a data no lugar do cumprimento', () => {
    expect(textFor('2026-12-25', OTHER).lead).toBe('Sexta-feira, 25 de dezembro')
  })

  it('num dia comum o título vem do Evangelho do dia', () => {
    expect(textFor('2027-01-19')).toEqual({ lead: 'Bom dia. Hoje no Evangelho', title: 'Feito para o homem', note: '2ª Semana do Tempo Comum', size: 'grande' })
  })

  it('num domingo sem festa a nota diz qual domingo é', () => {
    expect(textFor('2027-01-24')).toMatchObject({ title: 'O tempo se cumpriu', note: '3º Domingo do Tempo Comum' })
  })

  it('no Advento o título não é anunciado como Evangelho', () => {
    expect(textFor('2026-12-22').lead).toBe('Bom dia. Hoje na Igreja')
  })

  it('leva o gancho da história quando o santo do dia tem um', () => {
    expect(textFor('2026-12-25', { ...TODAY, hook: 'Uma frase' }).hook).toBe('Uma frase')
    expect(textFor('2026-12-25').hook).toBeUndefined()
  })

  it('diminui a letra conforme o nome da festa cresce', () => {
    expect(titleSize('São José')).toBe('grande')
    expect(titleSize('Santa Teresinha do Menino Jesus')).toBe('media')
    expect(titleSize('Dedicação da Basílica de Santa Maria Maior')).toBe('pequena')
  })
})

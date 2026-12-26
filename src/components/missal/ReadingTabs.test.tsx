import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { readingsFor } from '../../missal/lectionary'
import { dayReadings } from '../../missal/readings'
import { NextReading } from './NextReading'
import { ReadingTabs } from './ReadingTabs'

const WEEKDAY = '2027-01-02'
const SUNDAY = '2027-01-03'
const EASTER_VIGIL = '2027-03-27'

const readingsOf = (key: string) => dayReadings(readingsFor(liturgicalDay(fromIsoKey(key))) ?? { evangelho: '' })

function render(key: string, id: string): string {
  const readings = readingsOf(key)
  const current = readings.find((reading) => reading.id === id)
  if (!current) throw new Error(`Sem a leitura ${id}`)
  return renderToStaticMarkup(<ReadingTabs readings={readings} current={current} onRead={() => undefined} />)
}

const buttons = (html: string, name: string) => [...html.matchAll(new RegExp(`<button[^>]*class="${name}"[^>]*>([^<]+)</button>`, 'g'))].map((match) => match[1])
const chosen = (html: string) => [...html.matchAll(/<button[^>]*aria-current="page"[^>]*>([^<]+)</g)].map((match) => match[1])

describe('escolha da leitura', () => {
  it('mostra a segunda leitura só quando o dia tem', () => {
    expect(buttons(render(WEEKDAY, 'evangelho'), 'reading-tab')).toEqual(['1ª leitura', 'Salmo', 'Evangelho'])
    expect(buttons(render(SUNDAY, 'evangelho'), 'reading-tab')).toEqual(['1ª leitura', 'Salmo', '2ª leitura', 'Evangelho'])
  })

  it('marca a leitura aberta, sem números quando há uma de cada', () => {
    const html = render(SUNDAY, 'salmo')
    expect(chosen(html)).toEqual(['Salmo'])
    expect(buttons(html, 'reading-number')).toEqual([])
  })

  it('numera as leituras da Vigília Pascal e diz o livro a quem ouve a tela', () => {
    const html = render(EASTER_VIGIL, 'primeira-3')
    expect(buttons(html, 'reading-tab')).toEqual(['Leituras', 'Salmos', 'Epístola', 'Evangelho'])
    expect(buttons(html, 'reading-number')).toHaveLength(7)
    expect(chosen(html)).toEqual(['Leituras', '3'])
    expect(html).toContain('aria-label="3, Êxodo"')
  })
})

describe('próxima leitura', () => {
  it('diz o livro e o lugar', () => {
    const [, , epistle] = readingsOf(SUNDAY)
    const html = renderToStaticMarkup(<NextReading reading={epistle} onRead={() => undefined} />)
    expect(html.replace(/<[^>]+>/g, '')).toBe('Próxima leituraEfésios 3,2-3a.5-6')
  })
})

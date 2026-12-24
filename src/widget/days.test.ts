import { describe, expect, it } from 'vitest'
import { WIDGET_YEARS, widgetYear, yearFile } from './days'

const FILES = import.meta.glob<string>('/public/dados/dias/*.json', { eager: true, query: '?raw', import: 'default' })
const PAINTINGS = new Set(Object.keys(import.meta.glob('/public/imagens/**/*.{jpg,webp}')).map((path) => path.replace('/public/imagens/', '')))

describe('o dia na tela inicial do celular', () => {
  it('cada ano está escrito como o app o vê hoje (npm run dias)', () => {
    WIDGET_YEARS.forEach((year) => expect(FILES[`/public/dados/dias/${year}.json`] === yearFile(year), String(year)).toBe(true))
  })

  it('todo dia tem nome, nota e cor, e a pintura citada existe', () => {
    WIDGET_YEARS.flatMap((year) => Object.entries(widgetYear(year))).forEach(([key, [lead, title, note, color, painting, x, y]]) => {
      expect(lead, key).toMatch(/^Hoje /)
      expect(title.length, key).toBeGreaterThan(2)
      expect(note.length, key).toBeGreaterThan(2)
      expect(['verde', 'roxo', 'rosa', 'branco', 'vermelho', 'preto'], key).toContain(color)
      expect(painting === '' || PAINTINGS.has(painting), `${key} ${painting}`).toBe(true)
      expect(x >= 0 && x <= 100 && y >= 0 && y <= 100, key).toBe(true)
    })
  })

  it('reconhece dias conhecidos', () => {
    expect(widgetYear(2026)['2026-12-25']).toMatchObject({ 1: 'Natal do Senhor', 3: 'branco' })
    expect(widgetYear(2027)['2027-02-10'][1]).toMatch(/Cinzas/)
    expect(widgetYear(2027)['2027-05-27']).toMatchObject({ 1: 'Santíssimo Corpo e Sangue de Cristo', 4: 'evangelho-ceia.jpg' })
    expect(widgetYear(2028)['2028-02-29']).toBeDefined()
  })
})

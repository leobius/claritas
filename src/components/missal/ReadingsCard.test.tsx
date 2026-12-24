import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { ReadingsCard } from './ReadingsCard'

const render = (key: string) => renderToStaticMarkup(<ReadingsCard day={liturgicalDay(fromIsoKey(key))} onReadGospel={() => undefined} />)

describe('cartão das leituras', () => {
  it('mostra só a primeira leitura, o salmo e o Evangelho em dia de semana', () => {
    const html = render('2026-12-22')
    expect(html).toContain('Primeira leitura')
    expect(html).toContain('Evangelho')
    expect(html).not.toContain('Segunda leitura')
  })

  it('mostra a segunda leitura e as outras Missas no Natal', () => {
    const html = render('2026-12-25')
    expect(html).toContain('Segunda leitura')
    expect(html).toContain('Missa da noite')
  })

  it('troca os rótulos na Vigília Pascal', () => {
    expect(render('2027-03-27')).toContain('Salmos e cânticos')
  })

  it('usa as leituras próprias de Santa Rosa de Lima', () => {
    expect(render('2027-08-23')).toContain('13,44-46')
  })
})

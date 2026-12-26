import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { ReadingsCard } from './ReadingsCard'

const render = (key: string) => renderToStaticMarkup(<ReadingsCard day={liturgicalDay(fromIsoKey(key))} onRead={() => undefined} />)

const outsideDetails = (html: string) => html.replace(/<details[\s\S]*?<\/details>/g, '')

describe('cartão das leituras', () => {
  it('mostra só a primeira leitura, o salmo e o Evangelho em dia de semana', () => {
    const html = render('2026-12-22')
    expect(html).toContain('1ª leitura')
    expect(html).toContain('Evangelho')
    expect(html).not.toContain('2ª leitura')
  })

  it('segue a ordem da Missa, com o Evangelho por último', () => {
    const html = render('2027-01-17')
    const places = ['1ª leitura', 'Salmo', '2ª leitura', 'Evangelho'].map((label) => html.indexOf(label))
    expect(places.every((place) => place > 0)).toBe(true)
    expect(places).toEqual([...places].sort((a, b) => a - b))
  })

  it('não escreve Salmo duas vezes, mas diz o livro quando é um cântico', () => {
    expect(render('2026-12-24').match(/Salmo/g)).toHaveLength(1)
    expect(outsideDetails(render('2026-12-22'))).toContain('1º Samuel</span> <span class="place-piece">2,1.')
  })

  it('mostra a segunda leitura no Natal e recolhe as outras Missas, com o nome de cada uma à vista', () => {
    const html = render('2026-12-25')
    expect(html).toContain('2ª leitura')
    expect(html).toContain('<small>Missa da vigília, Missa da noite e Missa da aurora</small>')
    expect(html).toContain('Lc 2,1-14')
    expect(outsideDetails(html)).not.toContain('Lc 2,1-14')
  })

  it('deixa a ajuda e a nota do Lecionário recolhidas num item só', () => {
    const html = render('2026-12-22')
    expect(html.match(/<details/g)).toHaveLength(1)
    expect(outsideDetails(html)).not.toContain('Lecionário')
    expect(html).toContain('Ano ímpar do Lecionário Romano')
    expect(render('2027-01-17')).toContain('Ano B do Lecionário Romano')
  })

  it('troca os rótulos na Vigília Pascal', () => {
    expect(render('2027-03-27')).toContain('Salmos e cânticos')
  })

  it('deixa à vista a resposta depois da epístola na Vigília Pascal', () => {
    expect(outsideDetails(render('2027-03-27'))).toContain('Resposta depois da epístola: Sl 117(118)')
  })

  it('usa as leituras próprias de Santa Rosa de Lima', () => {
    expect(render('2027-08-23')).toContain('13,44-46')
  })
})

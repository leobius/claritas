import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { DaySummary } from './DaySummary'

const render = (key: string) => renderToStaticMarkup(<DaySummary day={liturgicalDay(fromIsoKey(key))} />)

describe('resumo do dia no Missário', () => {
  it('põe a cor e o tempo numa linha só', () => {
    expect(render('2027-02-10')).toContain('Cor roxa · Início da Quaresma</span>')
  })

  it('mostra só a cor quando o título já diz o tempo', () => {
    expect(render('2026-12-24')).toContain('Cor roxa</span>')
  })

  it('lembra os outros santos do dia', () => {
    expect(render('2027-02-10')).toContain('São José Sánchez del Río')
  })

  it('deixa o ano do Lecionário para as leituras', () => {
    expect(render('2026-12-24')).not.toContain('Ano ímpar')
  })
})

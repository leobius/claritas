import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TridentineView } from './TridentineView'

const html = renderToStaticMarkup(<TridentineView dateKey="2026-12-24" />)
const outsideDetails = html.replace(/<details[\s\S]*?<\/details>/g, '')

describe('a Missa tridentina no Missário', () => {
  it('diz o tempo e a cor do calendário de 1962', () => {
    expect(outsideDetails).toContain('Advento')
    expect(outsideDetails).toContain('Cor roxa')
  })

  it('recolhe as posturas e as fontes, sem perder nenhuma', () => {
    expect(outsideDetails).not.toContain('Quo primum')
    expect(outsideDetails).not.toContain('As posturas indicadas')
    expect(html).toContain('Quo primum')
    expect(html).toContain('As posturas indicadas')
  })
})

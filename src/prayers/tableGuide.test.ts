import { describe, expect, it } from 'vitest'
import { recordedClip, specialGuidedPrayer, SPECIALS } from '../specials'
import type { GuidedPrayer } from './data/guiadas'
import { spokenTexts } from './spoken'
import { childView, readingEnd, tableViews } from './tableGuide'

const onTable = SPECIALS.flatMap(({ guiadas }) => guiadas).filter(({ naMesa }) => naMesa)

describe('oração na mesa', () => {
  it('a ceia inteira e a curta abrem em tela cheia', () => {
    expect(onTable.map(({ id }) => id)).toEqual(['ceia-de-natal', 'ceia-curta'])
  })

  it('a leitura comprida se divide em telas, sem perder nem trocar palavra', () => {
    onTable.forEach((guided) => {
      const read = tableViews(guided).flatMap(({ leitura }) => leitura)
      expect(read, guided.id).toEqual(guided.passos.flatMap(({ leitura = [] }) => leitura))
    })
    const parts = tableViews(specialGuidedPrayer('ceia-de-natal') as GuidedPrayer).filter(({ passo }) => passo === 1)
    expect(parts.map(({ parte, partes }) => `${parte + 1} de ${partes}`)).toEqual(['1 de 6', '2 de 6', '3 de 6', '4 de 6', '5 de 6', '6 de 6'])
  })

  it('o Menino chega uma vez só, e nunca antes do Evangelho', () => {
    onTable.forEach((guided) => {
      const views = tableViews(guided)
      expect(guided.passos.filter(({ momento }) => momento === 'menino'), guided.id).toHaveLength(1)
      expect(childView(views), guided.id).toBeGreaterThanOrEqual(readingEnd(views))
    })
  })

  it('cada passo diz quem fala', () => {
    onTable.flatMap(({ passos }) => passos).forEach(({ titulo, quem }) => expect(quem, titulo).toBeTruthy())
  })

  it('a leitura e as orações de quem conduz podem ser ouvidas', () => {
    onTable.flatMap(tableViews).filter(({ leitura }) => leitura.length > 0).forEach(({ leitura }) => expect(spokenTexts(leitura, recordedClip)).toBeDefined())
    onTable.flatMap(({ passos }) => passos).filter(({ quem, oracao }) => oracao && quem === 'Quem conduz').forEach(({ titulo, oracao }) => expect(recordedClip(oracao ?? ''), titulo).toBeDefined())
    expect(spokenTexts(['Um texto que ninguém gravou.'], recordedClip)).toBeUndefined()
    expect(spokenTexts([], recordedClip)).toBeUndefined()
  })
})

import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AppContext, type AppApi } from '../../app/context'
import type { ReadingKind } from '../../missal/readings'
import { passagesOf } from '../../missal/readings/passage'
import { ReflectionText } from './AfterGospel'
import { ReadingNotes } from './ReadingNotes'

const APP = { open: () => undefined } as unknown as AppApi

const render = (kind: ReadingKind, citation: string) =>
  renderToStaticMarkup(
    <AppContext.Provider value={APP}>
      <ReadingNotes kind={kind} passage={passagesOf(citation)[0]} />
    </AppContext.Provider>,
  )

describe('notas da leitura', () => {
  it('dizem sempre qual é a tradução, e só isso quando não há o que explicar', () => {
    const html = render('evangelho', 'Mt 2,1-12')
    expect(html).toContain('Tradução da Bíblia Ave-Maria. Na Missa se lê outra tradução')
    expect(html).not.toMatch(/meio versículo|Na Bíblia do app|refrão|Tobias/)
  })

  it('explicam a letra da citação e o refrão do salmo', () => {
    const html = render('salmo', 'Sl 97(98),1.2-3ab.3cd-4')
    expect(html).toContain('A letra na citação marca meio versículo.')
    expect(html).toContain('todos repetem um refrão')
  })

  it('dizem onde o trecho está quando a Bíblia do app conta diferente', () => {
    expect(render('salmo', 'Sl 115(116B),12-13.15-16.17-18')).toContain('Na Bíblia do app, este trecho está em Salmo 115,3-4.6-9.')
    expect(render('primeira', 'Os 14,2-10')).toContain('Na Bíblia do app, este trecho está em Oseias 14,1-9.')
  })

  it('avisam que Tobias tem mais de uma versão antiga', () => {
    expect(render('primeira', 'Tb 12,1.5-15.20')).toContain('O livro de Tobias chegou até nós em mais de uma versão antiga.')
  })
})

describe('reflexão do dia', () => {
  it('traz o título, os parágrafos, a fonte e quem traduziu', () => {
    const reflection = { evangelho: 'Lc 2,22-40', autor: 'Santo Ambrósio', obra: 'Comentário ao Evangelho de Lucas', paragrafos: ['Primeiro.', 'Segundo.'] }
    const html = renderToStaticMarkup(
      <AppContext value={APP}>
        <ReflectionText reflection={reflection} />
      </AppContext>,
    )
    expect(html).toMatch(/Reflexão do dia<\/h2><button.*Santo Ambrósio.*<\/button><p>Primeiro\.<\/p><p>Segundo\.<\/p>/)
    expect(html).toContain('Comentário ao Evangelho de Lucas. Tradução nossa.')
  })
})

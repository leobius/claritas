import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { loadBook } from '../../bible/text'
import { passagesOf } from '../../missal/readings/passage'
import { passageVerses } from '../../missal/readings/text'
import { PsalmVerses } from './PsalmVerses'

async function render(citation: string): Promise<string> {
  const [passage] = passagesOf(citation)
  const groups = passageVerses(await loadBook(passage.book), passage) ?? []
  return renderToStaticMarkup(<PsalmVerses book={passage.book} groups={groups} />)
}

const numbers = (html: string) => [...html.matchAll(/aria-hidden="true">([^<]+)</g)].map((match) => match[1])

describe('salmo em versos', () => {
  it('quebra o versículo em versos e separa as estrofes da citação', async () => {
    const html = await render('Sl 97(98),1.2-3ab.3cd-4')
    expect(html).toContain('<span class="psalm-line">Cantai ao Senhor um cântico novo, </span>')
    expect(html.match(/class="gospel-group"/g)?.length).toBeGreaterThan(1)
    expect(html).not.toContain('psalm-title')
  })

  it('deixa o título antigo fora do texto, para a capitular ficar na primeira palavra do salmo', async () => {
    const html = await render('Sl 71(72),1-2.7-8')
    expect(html.startsWith('<p class="psalm-title">De Salomão.</p><div class="gospel-text psalm-text">')).toBe(true)
    expect(html.match(/De Salomão/g)).toHaveLength(1)
  })

  it('usa o número da Bíblia do app quando ela conta diferente', async () => {
    expect(numbers(await render('Sl 115(116B),12-13.15-16.17-18'))).toEqual(['3', '4', '6', '7', '8', '9'])
  })

  it('não procura título num cântico tirado de outro livro', async () => {
    const html = await render('Is 12,2-3.4bcd.5-6')
    expect(html).not.toContain('psalm-title')
    expect(numbers(html)).toEqual(['2', '3', '4', '5', '6'])
  })
})

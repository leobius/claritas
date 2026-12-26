import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { loadBook } from '../../bible/text'
import { passagesOf } from '../../missal/readings/passage'
import { passageVerses } from '../../missal/readings/text'
import { ReadingVerses } from './ReadingVerses'

const john = await loadBook('Jo')
const render = (place: string) => renderToStaticMarkup(<ReadingVerses groups={passageVerses(john, passagesOf(`Jo ${place}`)[0]) ?? []} />)
const numbers = (html: string) => [...html.matchAll(/aria-hidden="true">([^<]+)</g)].map((match) => match[1])

describe('versículos de uma leitura', () => {
  it('mostra os números na ordem', () => {
    expect(numbers(render('1,1-5'))).toEqual(['1', '2', '3', '4', '5'])
  })

  it('diz o capítulo quando ele muda no meio da leitura', () => {
    expect(numbers(render('15,26–16,2'))).toEqual(['26', '27', '16,1', '2'])
  })

  it('separa em blocos quando a leitura pula versículos', () => {
    expect(render('1,6-8.19-28').match(/class="gospel-group"/g)).toHaveLength(2)
  })
})

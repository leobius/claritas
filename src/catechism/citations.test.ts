import { describe, expect, it } from 'vitest'
import { placeOf } from '../bible/books'
import { loadCitations, paragraphsCiting } from './citations'
import { loadWholeText } from './text'

const citations = await loadCitations()
const paragraphs = await loadWholeText()

describe('o que o Catecismo diz de cada versículo', () => {
  it('todo parágrafo indicado cita mesmo aquele trecho', () => {
    const wrong = Object.entries(citations).flatMap(([chapter, places]) => {
      const place = placeOf(chapter)
      return places.flatMap(([from, to, numbers]) =>
        numbers
          .filter((number) => !paragraphs[number - 1].biblia?.some(({ l, r }) => l === place?.book && r.some(([first, verse, , last]) => first === place.chapter && verse === from && last === to)))
          .map((number) => `${chapter},${from}-${to} n. ${number}`),
      )
    })
    expect(wrong).toEqual([])
    expect(Object.keys(citations).length).toBeGreaterThan(500)
  })

  it('põe primeiro quem fala daquele versículo, e depois de um trecho maior', () => {
    expect(paragraphsCiting(citations, 'Jo 3', [16])).toEqual([458, 454, 219, 444, 706])
    expect(paragraphsCiting(citations, 'Jo 3', [16, 17])).toContain(679)
    expect(paragraphsCiting(citations, 'Jo 3', [22])).toEqual([])
    expect(paragraphsCiting(citations, 'Nm 7', [12])).toEqual([])
  })
})

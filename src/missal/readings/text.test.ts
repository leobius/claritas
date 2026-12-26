import { describe, expect, it } from 'vitest'
import { loadBook } from '../../bible/text'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { readingsFor } from '../lectionary'
import { dayReadings } from './index'
import { passagesOf } from './passage'
import { psalmLines, psalmOpening } from './psalm'
import { joinNeighbors, passageVerses } from './text'

const psalms = await loadBook('Sl')
const groupsOf = async (citation: string) => {
  const [passage] = passagesOf(citation)
  return passageVerses(await loadBook(passage.book), passage)
}
const numbers = async (citation: string) => (await groupsOf(citation))?.map((group) => group.map(({ chapter, label }) => `${chapter},${label}`).join(' '))

describe('versículos de uma leitura', () => {
  it('separa um grupo para cada trecho, na ordem da citação', async () => {
    expect(await numbers('Is 38,1-2.21-22.7-8')).toEqual(['38,1 38,2', '38,21 38,22', '38,7 38,8'])
  })

  it('mostra uma vez só o versículo que vem em duas metades', async () => {
    expect(await numbers('Sl 39(40),7-8a.8b-9.10')).toEqual(['39,7 39,8', '39,9', '39,10'])
  })

  it('traz inteiros os versículos que a Ave-Maria junta', async () => {
    expect(await numbers('Sl 150,1b-2.3-4.5-6')).toEqual(['150,1 150,2', '150,3 150,4', '150,5-6'])
  })

  it('não mostra texto quando falta o começo ou o fim', async () => {
    expect(await groupsOf('Is 38,20-30')).toBeUndefined()
    expect(await groupsOf('Ab 40')).toBeUndefined()
  })

  it('na prosa, junta os trechos que são vizinhos', async () => {
    const groups = (await groupsOf('Ne 8,1-4a.5-6.8-10')) ?? []
    expect(joinNeighbors(groups).map((group) => group.length)).toEqual([6, 3])
  })
})

describe('salmo em versos', () => {
  it('separa o título antigo, que não se lê na Missa', () => {
    expect(psalmOpening(psalms[21][0].text)).toEqual({ title: 'Salmo de Davi.', text: 'O Senhor é meu pastor, nada me faltará.' })
    expect(psalmOpening(psalms[121][0].text).title).toBe('Cântico das peregrinações.')
    expect(psalmOpening(psalms[3][0].text)).toMatchObject({ text: '' })
    expect(psalmOpening(psalms[145][0].text).title).toBe('Salmo.')
  })

  it('separa a letra que abre a estrofe do Salmo 118', () => {
    expect(psalmOpening(psalms[117][0].text).title).toBe('Salmo. Alef')
    expect(psalmOpening(psalms[117][16].text)).toEqual({ title: 'Guimel', text: 'Concedei a vosso servo esta graça: que eu viva guardando vossas palavras.' })
  })

  it('só acha título no começo do salmo', () => {
    const inside = psalms.flatMap((verses, index) => (index === 117 ? [] : verses.slice(1).filter(({ text }) => psalmOpening(text).title).map(({ label }) => `${index + 1},${label}`)))
    expect(inside).toEqual([])
  })

  it('quebra as linhas na pontuação, sem perder palavra', () => {
    expect(psalmLines('Em verdes prados ele me faz repousar. Conduz-me junto às águas refrescantes,')).toEqual(['Em verdes prados ele me faz repousar.', 'Conduz-me junto às águas refrescantes,'])
    const changed = psalms.flatMap((verses) => verses.filter(({ text }) => psalmLines(text).join(' ') !== text))
    expect(changed).toEqual([])
  })
})

describe('leituras do dia', () => {
  const of = (key: string) => dayReadings(readingsFor(liturgicalDay(fromIsoKey(key))) ?? { evangelho: '' })

  it('vêm na ordem da Missa', () => {
    expect(of('2026-12-25').map(({ id }) => id)).toEqual(['primeira', 'salmo', 'segunda', 'evangelho'])
    expect(of('2026-12-26').map(({ id }) => id)).toEqual(['primeira', 'salmo', 'evangelho'])
  })

  it('na Vigília Pascal, põem o salmo logo depois de cada leitura', () => {
    const ids = of('2027-03-27').map(({ id }) => id)
    expect(ids.slice(0, 4)).toEqual(['primeira-1', 'salmo-1', 'primeira-2', 'salmo-2'])
    expect(ids.slice(-4)).toEqual(['salmo-7', 'segunda', 'salmo-8', 'evangelho'])
    expect(ids).toHaveLength(17)
  })
})

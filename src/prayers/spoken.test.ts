import { describe, expect, it } from 'vitest'
import { voiceOf } from '../voice/speaker'
import { PRAYERS, prayerById } from './index'
import { passagesOf, spokenStep } from './spoken'
import type { Prayer } from './types'

const letters = (text: string) => text.toLowerCase().replace(/[^\p{L}]/gu, '')
const passages = (id: string) => passagesOf(prayerById(id) as Prayer)
const linesOf = (id: string) => passages(id).flatMap(({ linhas }) => linhas)
const voices = (id: string) => linesOf(id).map(({ clipe }) => voiceOf(clipe ?? ''))

describe('orações em voz alta', () => {
  it('lê tudo o que está escrito, na ordem', () => {
    PRAYERS.filter(({ texto }) => !texto.some((text) => text.includes('Ave Maria...'))).forEach((prayer) => {
      const read = passagesOf(prayer).flatMap(({ linhas }) => linhas).map(({ texto }) => texto).join(' ')
      const written = prayer.texto.map((text) => text.replace(/^(Antes|Depois|Forma breve|Forma completa, com o persignar-se|\d+ de dezembro): /, '')).join(' ')
      expect(letters(read), prayer.id).toBe(letters(written))
    })
  })

  it('cada frase aponta para um verso que existe e os versos não voltam', () => {
    PRAYERS.forEach((prayer) => {
      const verses = passagesOf(prayer).flatMap(({ linhas }) => linhas).map(({ verso }) => verso)
      expect(verses.length, prayer.id).toBeGreaterThan(0)
      expect(verses, prayer.id).toEqual(verses.toSorted((a, b) => a - b))
      expect(verses.at(-1), prayer.id).toBeLessThan(prayer.texto.length)
    })
  })

  it('nos salmos, um verso é dele e o seguinte é dela', () => {
    const psalm = PRAYERS.find(({ categoria }) => categoria === 'salmos') as Prayer
    passagesOf(psalm).flatMap(({ linhas }) => linhas).forEach(({ verso, clipe }) => expect(voiceOf(clipe ?? '')).toBe(verso % 2 === 0 ? 'ele' : 'ela'))
  })

  it('no Angelus as três Ave-Marias são rezadas inteiras, puxadas e respondidas', () => {
    const hails = linesOf('angelus').filter(({ clipe }) => clipe?.startsWith('ave-maria-puxa'))
    expect(new Set(hails.map(({ clipe }) => clipe)).size).toBe(3)
    expect(new Set(voices('angelus'))).toEqual(new Set(['ele', 'ela']))
    expect(linesOf('angelus').some(({ texto }) => texto.includes('Ave Maria...'))).toBe(false)
  })

  it('o que é "Antes" e "Depois" vira trecho separado, sem ler o rótulo', () => {
    const labelled = PRAYERS.map(passagesOf).filter((list) => list.length > 1)
    expect(labelled.length).toBeGreaterThan(0)
    labelled.flat().forEach(({ nome, linhas }) => {
      expect(linhas.length).toBeGreaterThan(0)
      expect(linhas[0].texto.startsWith(`${nome}:`) && nome !== '').toBe(false)
    })
  })

  it('na oração guiada, a referência da Bíblia não é lida', () => {
    const { linhas } = spokenStep('noite', 1, 'Em paz me deito e logo adormeço. (Sl 4,9)', 'ele')
    expect(linhas.map(({ texto }) => texto).join(' ')).toBe('Em paz me deito e logo adormeço.')
    expect(new Set(linhas.map(({ clipe }) => clipe))).toEqual(new Set(['guiada-noite-2']))
  })
})

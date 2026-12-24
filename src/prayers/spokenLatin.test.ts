import { describe, expect, it } from 'vitest'
import { voiceOf } from '../voice/speaker'
import { PRAYERS, prayerById } from './index'
import { passagesOf } from './spoken'
import { latinPassagesOf } from './spokenLatin'
import type { Prayer } from './types'

const letters = (text: string) => text.toLowerCase().replace(/[^\p{L}]/gu, '')
const linesOf = (prayer: Prayer) => latinPassagesOf(prayer).flatMap((passage) => passage?.linhas ?? [])
const turns = (id: string) => [...new Set(linesOf(prayerById(id) as Prayer).map(({ clipe }) => clipe ?? ''))]

describe('orações em latim em voz alta', () => {
  it('só as que têm o texto em latim, em todos os trechos', () => {
    PRAYERS.forEach((prayer) => {
      const latin = latinPassagesOf(prayer)
      expect(latin, prayer.id).toHaveLength(passagesOf(prayer).length)
      latin.forEach((passage, index) => expect(passage !== undefined, prayer.id).toBe(passagesOf(prayer)[index].verso < (prayer.latim?.length ?? 0)))
    })
  })

  it('lê tudo o que está escrito, sem as marcas de quem fala', () => {
    PRAYERS.filter(({ id, latim }) => latim && id !== 'angelus').forEach((prayer) => {
      const written = (prayer.latim ?? []).join(' ').replace(/\b(?:[VR]\. |Ante: |Post: )/g, '')
      expect(letters(linesOf(prayer).map(({ texto }) => texto).join(' ')), prayer.id).toBe(letters(written))
    })
  })

  it('um puxa e o outro responde', () => {
    expect(turns('pai-nosso')).toEqual(['latim-pai-nosso', 'latim-pai-nosso-2-responde'])
    expect(turns('salve-rainha')).toEqual(['latim-salve-rainha', 'latim-salve-rainha-2-responde'])
    expect(turns('salmo-116').map(voiceOf)).toEqual(['latim', 'latim-responde'])
    expect(turns('novena-espirito-santo')).toEqual(turns('veni-creator'))
  })

  it('no Angelus as Ave-Marias são rezadas inteiras, no verso em que aparecem', () => {
    const lines = linesOf(prayerById('angelus') as Prayer)
    const hails = lines.filter(({ clipe }) => clipe === 'latim-ave-maria')
    expect([...new Set(hails.map(({ verso }) => verso))]).toEqual([0, 1, 2])
    expect(lines.map(({ verso }) => verso)).toEqual(lines.map(({ verso }) => verso).toSorted((a, b) => a - b))
  })

  it('cada trecho gravado fica numa parte só', () => {
    const parts = latinPassagesOf(prayerById('refeicoes') as Prayer).map((passage) => new Set(passage?.linhas.map(({ clipe }) => clipe)))
    parts.forEach((part, index) => parts.slice(index + 1).forEach((other) => expect([...part].filter((clipe) => other.has(clipe))).toEqual([])))
  })
})

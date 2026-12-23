import { describe, expect, it } from 'vitest'
import { SAINTS, saintById } from '..'
import { coverOf, loadStories } from '.'

type Proofs = Readonly<Record<string, Readonly<Record<string, unknown>>>>

const FILE = Object.values(import.meta.glob<string>('./provas.json', { eager: true, query: '?raw', import: 'default' }))[0]
const PROOFS: Proofs = JSON.parse(FILE)

function wordsIn(value: unknown): readonly string[] {
  if (typeof value === 'string') return [value]
  if (value === null || typeof value !== 'object') return []
  return Object.values(value).flatMap(wordsIn)
}

function plain(text: string): string {
  return text
    .normalize('NFC')
    .replace(/[“”]/g, '"')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function lifeOf(id: string | null | undefined): string {
  const saint = id ? saintById(id) : undefined
  return saint ? plain(wordsIn(saint).join(' ')) : ''
}

describe('cada frase do encontro tem apoio na vida do santo', () => {
  it('todo santo com capa tem as provas guardadas', () => {
    const missing = SAINTS.filter((saint) => coverOf(saint.id) && !PROOFS[saint.id]).map((saint) => saint.id)
    expect(missing).toEqual([])
  })

  it('todo trecho citado continua escrito na vida dele, ou na do santo ligado a ele', async () => {
    const stories = await loadStories()
    const lost = Object.entries(PROOFS).flatMap(([id, proofs]) => {
      const life = `${lifeOf(id)} ${lifeOf(stories.get(id)?.laco?.id)}`
      return wordsIn(proofs)
        .filter((quote) => !life.includes(plain(quote)))
        .map((quote) => `${id}: ${quote}`)
    })
    expect(lost).toEqual([])
  })
})

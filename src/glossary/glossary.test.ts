import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { byLetter, findWords, GROUPS, wordById, WORDS, wordsOf } from './index'
import { LIVING, livingLink } from './links'

const EXPLAINED_HERE = 'usa palavra que pede explicação'
const WORLD_YOUTH_DAY = 'Jornada Mundial da Juventude'
const problemsOf = (text: string, limits: Parameters<typeof copyProblems>[1]) =>
  copyProblems(text.replace(WORLD_YOUTH_DAY, 'JMJ'), limits).filter((problem) => !problem.startsWith(EXPLAINED_HERE))

describe('glossário', () => {
  it('cada palavra aparece uma vez, com fonte ligada, e leva só a palavras que existem', () => {
    expect(new Set(WORDS.map(({ id }) => id)).size).toBe(WORDS.length)
    WORDS.forEach(({ id, fontes, veja }) => {
      expect(fontes.length, id).toBeGreaterThan(0)
      fontes.forEach((source) => expect(source, id).toMatch(/https?:\/\/\S+$/))
      expect(veja, id).not.toContain(id)
      veja.forEach((other) => expect(wordById(other), `${id}: ${other}`).toBeDefined())
    })
    GROUPS.forEach((group) => expect(wordsOf(group).length, group).toBeGreaterThan(5))
  })

  it('textos no padrão da casa', () => {
    const problems = WORDS.flatMap(({ termo, pronuncia, curta, oQueE, uso, confunde, origem }) => [
      ...problemsOf(termo, { min: 2, max: 36 }),
      ...problemsOf(curta, { min: 20, max: 90 }),
      ...problemsOf(oQueE, { min: 60, max: 260 }),
      ...problemsOf(uso, { min: 40, max: 260 }),
      ...(confunde ? problemsOf(confunde, { min: 20, max: 220 }) : []),
      ...(pronuncia ? problemsOf(pronuncia, { min: 3, max: 30 }) : []),
      ...(origem ? problemsOf(origem, { min: 20, max: 220 }) : []),
    ])
    expect(problems).toEqual([])
  })

  it('acha pelo nome certo, pelo nome do povo e pelo nome escrito errado', () => {
    const first = (query: string) => findWords(query)[0]?.id
    expect(['camauro', 'solideu', 'turíbulo', 'INRI', 'crisma', 'eucaristia'].map(first)).toEqual(['camauro', 'solideu', 'turibulo', 'inri', 'crisma', 'eucaristia'])
    expect(['chapeuzinho do papa', 'cajado', 'luz vermelha', 'turibolo', 'custódia', 'extrema unção'].map(first)).toEqual(['solideu', 'baculo', 'lampada-do-santissimo', 'turibulo', 'ostensorio', 'uncao-dos-enfermos'])
    expect(findWords('xyzw')).toEqual([])
  })

  it('separa por letra, sem que o acento crie outra letra', () => {
    const letters = byLetter(WORDS)
    expect(letters[0].letra).toBe('A')
    expect(letters[0].palavras.map(({ id }) => id)).toContain('ambula')
    expect(letters.flatMap(({ palavras }) => palavras)).toHaveLength(WORDS.length)
  })

  it('a palavra que se vive leva à oração ou ao costume', () => {
    Object.keys(LIVING).forEach((id) => {
      expect(wordById(id), id).toBeDefined()
      expect(livingLink(id), id).toBeDefined()
    })
    expect(livingLink('altar')).toBeUndefined()
  })
})

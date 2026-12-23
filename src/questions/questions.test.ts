import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { QUESTIONS, questionById, questionsOf, relatedTo } from '.'

describe('perguntas que todo mundo faz', () => {
  it('cada pergunta aparece uma vez, com resposta curta, resposta inteira e fonte', () => {
    const ids = QUESTIONS.map((question) => question.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const question of QUESTIONS) {
      expect(question.pergunta.endsWith('?'), question.id).toBe(true)
      expect(question.fontes.length, question.id).toBeGreaterThan(0)
      expect(question.resposta.length, question.id).toBeGreaterThanOrEqual(2)
      expect(question.resposta.length, question.id).toBeLessThanOrEqual(5)
    }
  })

  it('textos no padrão da casa', () => {
    const problems = QUESTIONS.flatMap((question) => [
      ...copyProblems(question.pergunta, { min: 8, max: 74 }),
      ...copyProblems(question.curta, { min: 20, max: 180 }),
      ...question.resposta.flatMap((paragraph) => copyProblems(paragraph, { min: 30, max: 360 })),
      ...(question.honesto ? copyProblems(question.honesto, { min: 20, max: 220 }) : []),
    ])
    expect(problems).toEqual([])
  })

  it('as perguntas vizinhas existem, são outras e no máximo duas', () => {
    for (const question of QUESTIONS) {
      const related = relatedTo(question)
      expect(related.length, question.id).toBe(question.perto?.length ?? 0)
      expect(related.length, question.id).toBeLessThanOrEqual(2)
      expect(related, question.id).not.toContain(question)
    }
  })

  it('os três grupos têm perguntas', () => {
    expect(questionsOf('deus').length + questionsOf('igreja').length + questionsOf('vida').length).toBe(QUESTIONS.length)
    expect(questionById('nao-existe')).toBeUndefined()
  })
})

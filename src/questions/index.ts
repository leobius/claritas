import type { Question, QuestionGroup } from './types'

const MODULES = import.meta.glob<{ readonly default: readonly Question[] }>('./data/*.ts', { eager: true })

export const QUESTIONS: readonly Question[] = Object.values(MODULES).flatMap((module) => module.default)

export function questionById(id: string): Question | undefined {
  return QUESTIONS.find((question) => question.id === id)
}

export function relatedTo(question: Question): readonly Question[] {
  return (question.perto ?? []).flatMap((id) => questionById(id) ?? [])
}

export function questionsOf(group: QuestionGroup): readonly Question[] {
  return QUESTIONS.filter((question) => question.grupo === group)
}

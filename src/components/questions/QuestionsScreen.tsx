import { useApp } from '../../app/context'
import { questionsOf } from '../../questions'
import type { Question, QuestionGroup } from '../../questions/types'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

const GROUPS: readonly { readonly id: QuestionGroup; readonly title: string }[] = [
  { id: 'vida', title: 'Sobre a vida' },
  { id: 'deus', title: 'Sobre Deus' },
  { id: 'igreja', title: 'Sobre a Igreja' },
]

export function QuestionList({ questions }: { readonly questions: readonly Question[] }) {
  const { open } = useApp()
  return (
    <ul className="question-list">
      {questions.map((question) => (
        <li key={question.id}>
          <button type="button" className="question-row" onClick={() => open({ kind: 'pergunta', id: question.id })}>
            <span>{question.pergunta}</span>
            <Icon name="avancar" />
          </button>
        </li>
      ))}
    </ul>
  )
}

export function QuestionsScreen() {
  return (
    <div className="page">
      <PageHeader showBack title="Perguntas" intro="Pode perguntar. Muita gente tem a mesma dúvida." />
      {GROUPS.map(({ id, title }) => (
        <section key={id} className="saints-block">
          <h2>{title}</h2>
          <QuestionList questions={questionsOf(id)} />
        </section>
      ))}
    </div>
  )
}

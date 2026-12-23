import { useFollow } from '../../app/useFollow'
import { questionById, relatedTo } from '../../questions'
import { PageHeader } from '../ui/PageHeader'
import { QuestionList } from './QuestionsScreen'

export function QuestionScreen({ id }: { readonly id: string }) {
  const follow = useFollow()
  const question = questionById(id)
  if (!question) throw new Error(`Pergunta sem resposta: ${id}`)
  const { veja } = question
  const related = relatedTo(question)
  return (
    <article className="page question-page">
      <PageHeader showBack title={question.pergunta} />
      <p className="question-short">{question.curta}</p>
      <div className="question-answer">
        {question.resposta.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {question.honesto && (
        <section className="question-honest">
          <h2>Para ser honesto</h2>
          <p>{question.honesto}</p>
        </section>
      )}
      {veja && (
        <button type="button" className="button primary big" onClick={() => follow(veja.leva)}>
          {veja.rotulo}
        </button>
      )}
      {related.length > 0 && (
        <section className="saints-block">
          <h2>Perto desta pergunta</h2>
          <QuestionList questions={related} />
        </section>
      )}
      <details className="path-sources">
        <summary>Fontes</summary>
        <ul>
          {question.fontes.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </details>
    </article>
  )
}

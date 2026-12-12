import { Suspense } from 'react'
import { LazyAnimationPlayer, type AnimationEntry } from '../../animations/registry'
import { useApp } from '../../app/context'
import { CONFESSION_NOTES, CONFESSION_SOURCE, CONFESSION_STEPS, EXAME } from '../../content/learn/confession'

const ENTRY: AnimationEntry = {
  id: 'confissao',
  title: 'A confissão',
  description: '',
  label: 'Animação de uma confissão: o penitente ajoelhado diante da grade, o padre sentado que escuta, aconselha e dá a absolvição',
  notes: [],
  load: () => import('../../animations/confessionPose').then((m) => m.confession),
}

export function ConfessionGuide() {
  const { open } = useApp()
  return (
    <article className="panel confession-guide">
      <p className="eyebrow">O sacramento da misericórdia</p>
      <h2 className="panel-heading">Como se confessar</h2>
      <p className="reading">
        Não tenha medo: o padre está ali em nome de Cristo, que acolhe e perdoa. Se for a sua primeira vez, ou se faz muito tempo, diga isso a ele logo no início, e ele vai ajudar.
      </p>
      <Suspense fallback={<p className="animation-fallback">Carregando a animação…</p>}>
        <LazyAnimationPlayer entry={ENTRY} />
      </Suspense>
      <ol className="steps confession-steps">
        {CONFESSION_STEPS.map((step) => (
          <li key={step.titulo}>
            <strong>{step.titulo}</strong>
            <p>{step.texto}</p>
            {step.dizer && <p className="mass-response">{step.dizer}</p>}
          </li>
        ))}
      </ol>
      <button type="button" className="button secondary wide-center" onClick={() => open({ kind: 'oracao', id: 'ato-de-contricao' })}>
        Abrir o ato de contrição
      </button>
      <details className="accordion-item exam">
        <summary>
          <span>Exame de consciência</span>
          <small>pelos dez mandamentos</small>
        </summary>
        <ol className="exam-list">
          {EXAME.map((item) => (
            <li key={item.mandamento}>
              <strong>{item.mandamento}</strong>
              <p>{item.perguntas}</p>
            </li>
          ))}
        </ol>
      </details>
      <ul className="gesture-notes">
        {CONFESSION_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="costume-source">
        <span className="source-label">Fonte:</span> {CONFESSION_SOURCE}
      </p>
    </article>
  )
}

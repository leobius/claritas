import { useState } from 'react'
import { DevotionPicker } from '../customize/DevotionPicker'
import { WidgetSettings } from '../customize/WidgetSettings'
import { IntroStep, CardStep } from './steps'

interface Props {
  readonly onFinish: () => void
}

const STEPS = [
  { id: 'intro', title: 'Bem-vindo ao Missário', body: null },
  { id: 'cartao', title: 'Um dia de cada vez', body: null },
  {
    id: 'devocao',
    title: 'Escolha seu santo de devoção',
    body: 'Ele vai aparecer na sua página Hoje, com a pintura e a contagem para a festa. Dá para trocar depois.',
  },
  {
    id: 'widgets',
    title: 'Monte a sua página Hoje',
    body: 'Ligue o que quer ver todos os dias e ajuste a ordem. Tudo isso fica só no seu aparelho.',
  },
] as const

export function Onboarding({ onFinish }: Props) {
  const [index, setIndex] = useState(0)
  const step = STEPS[index]
  const isLast = index === STEPS.length - 1
  return (
    <div className="onboarding" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div className="onboarding-top">
        <p className="wordmark">Missário</p>
        <button type="button" className="button ghost small" onClick={onFinish}>
          Pular
        </button>
      </div>
      <div className="onboarding-content" key={step.id}>
        {step.id === 'intro' && <IntroStep />}
        {step.id === 'cartao' && <CardStep />}
        {step.body !== null && (
          <>
            <h1 id="onboarding-title" className="onboarding-title">{step.title}</h1>
            <p className="onboarding-text">{step.body}</p>
            {step.id === 'devocao' ? <DevotionPicker /> : <WidgetSettings />}
          </>
        )}
      </div>
      <div className="onboarding-bottom">
        <div className="dots" aria-label={`Passo ${index + 1} de ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <span key={s.id} className={i === index ? 'dot is-active' : 'dot'} />
          ))}
        </div>
        <div className="button-row">
          {index > 0 && (
            <button type="button" className="button secondary" onClick={() => setIndex(index - 1)}>
              Voltar
            </button>
          )}
          <button type="button" className="button primary" onClick={isLast ? onFinish : () => setIndex(index + 1)}>
            {isLast ? 'Começar' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  )
}

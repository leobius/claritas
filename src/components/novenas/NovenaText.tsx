import type { ReactNode } from 'react'
import { afterEach, stepName } from '../../novenas/asPrayer'
import { ordinalOf } from '../../novenas/ordinal'
import type { Novena, NovenaDay, NovenaStep } from '../../novenas/types'
import { PrayerText } from '../prayers/PrayerText'

interface Props {
  readonly novena: Novena
  readonly today: number | null
}

interface FoldProps {
  readonly label?: string
  readonly title: string
  readonly text: readonly string[]
  readonly isToday?: boolean
}

function Fold({ label, title, text, isToday = false }: FoldProps): ReactNode {
  return (
    <li aria-current={isToday ? 'date' : undefined}>
      <details className="fold" open={isToday}>
        <summary>
          <span>
            {label && <small>{label}</small>}
            {title}
          </span>
        </summary>
        {text.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </details>
    </li>
  )
}

function ownText(step: NovenaStep): readonly NovenaDay[] {
  if (step.tipo === 'oracao') return [step]
  if (step.tipo === 'terco') return [{ titulo: step.titulo, texto: [`Na conta grande: "${step.grande}"`, `Nas dez contas pequenas: "${step.pequena}"`] }]
  return []
}

export function NovenaText({ novena: { passos, porDia = [], emCasa, bilingue }, today }: Props) {
  const own = passos.flatMap(ownText)
  const between = new Set(passos.flatMap((step) => (step.tipo === 'conhecida' && step.entre ? [afterEach(step)] : [])))
  return (
    <>
      <h2>Como se reza</h2>
      <p>Todo dia, nesta ordem: {passos.map(stepName).join('; ')}.</p>
      {[...between].map((line) => (
        <p key={line}>{line}</p>
      ))}
      {emCasa && <p>{emCasa}</p>}
      <ol className="novena-steps">
        {own.map(({ titulo, texto }) => (
          <Fold key={titulo} title={titulo} text={texto} />
        ))}
        {porDia.map(({ titulo, texto }, index) => (
          <Fold key={titulo} label={today === index + 1 ? 'Hoje' : `${ordinalOf(index + 1)} dia`} title={titulo} text={texto} isToday={today === index + 1} />
        ))}
        {bilingue && (
          <li>
            <details className="fold">
              <summary>
                <span>{bilingue.titulo}</span>
              </summary>
              <PrayerText prayer={bilingue.oracao} />
            </details>
          </li>
        )}
      </ol>
    </>
  )
}

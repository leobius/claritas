import type { CSSProperties } from 'react'
import { useApp } from '../../app/context'
import { lightOf } from '../../content/artLight'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import { fromIsoKey } from '../../liturgy/dates'
import { ABOUT_ROSARY, mysteriesForWeekday, ROSARY_MYSTERIES, ROSARY_SOURCES, ROSARY_STEPS } from '../../prayers'
import { PRAYER_ART } from '../../prayers/art'
import type { RosaryMysterySet } from '../../prayers/types'
import { PaintedCover } from '../painted/PaintedCover'
import { PaintedSources } from '../painted/PaintedSources'
import { EyesClosedButton } from './EyesClosedButton'
import { LanguageChoice } from './LanguageChoice'
import { RosaryActions } from './RosaryActions'
import { useRosaryStop } from './useRosaryStop'
import { VoiceChoice } from './VoiceChoice'
import { WholeRosary } from './WholeRosary'

const TINT: Readonly<Record<RosaryMysterySet['id'], string>> = { gozosos: '#a8742c', luminosos: '#4f7a94', dolorosos: '#8a3a3f', gloriosos: '#a27c22' }

function AboutRosary() {
  return (
    <div className="painted-folds">
      <details className="fold">
        <summary>Como rezar, passo a passo</summary>
        <ol className="steps">
          {ROSARY_STEPS.map((step) => (
            <li key={step.slice(0, 40)}>{step}</li>
          ))}
        </ol>
      </details>
      <details className="fold">
        <summary>De onde vem o Rosário</summary>
        {ABOUT_ROSARY.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </details>
    </div>
  )
}

export function RosaryScreen() {
  const { todayKey } = useApp()
  const stop = useRosaryStop()
  const date = fromIsoKey(todayKey)
  const today = mysteriesForWeekday(date.getUTCDay()) ?? ROSARY_MYSTERIES[0]
  const set = stop?.set ?? today
  const label = set.id === today.id ? `Hoje: ${today.nome.toLowerCase()}` : `Você parou nos ${set.nome.toLowerCase()}`
  const art = stop?.art ?? largeMysteryArt(today.id, 0) ?? PRAYER_ART['agradecimento-do-terco']
  return (
    <article className="page saint-page painted-page" style={{ ...lightOf(art), '--tinta': TINT[set.id] } as CSSProperties}>
      <PaintedCover isShort art={art} label={label} title="Terço e Rosário" hook="Cinquenta Ave-Marias meditando a vida de Jesus com os olhos de Maria.">
        <RosaryActions set={today} mystery={date.getUTCDate() % today.misterios.length} stop={stop} />
      </PaintedCover>
      <section className="painted-choices" aria-label="Como você quer rezar">
        <LanguageChoice />
        <VoiceChoice />
        <EyesClosedButton page={{ kind: 'rezar-terco', olhosFechados: true }} />
      </section>
      <WholeRosary key={today.id} todayId={today.id} />
      <AboutRosary />
      <PaintedSources sources={ROSARY_SOURCES} arts={[art]} />
    </article>
  )
}

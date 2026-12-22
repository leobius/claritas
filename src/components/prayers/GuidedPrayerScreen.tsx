import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { prayerById } from '../../prayers'
import { GUIDED_PRAYERS, guidedPrayerById, guidedPrayerForNow, type GuidedPrayer, type GuidedPrayerId } from '../../prayers/data/guiadas'
import { specialGuidedPrayer } from '../../specials'
import '../../styles/animations.css'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { SourceText } from '../ui/SourceText'
import { PrayerText } from './PrayerText'

const OPTIONS = GUIDED_PRAYERS.map((p) => ({ id: p.id, label: p.id === 'manha' ? 'Manhã' : 'Noite' }))

function StepCandles({ index, total }: { readonly index: number; readonly total: number }) {
  return (
    <div className="step-candles" role="img" aria-label={`Passo ${index + 1} de ${total}`}>
      {Array.from({ length: total }, (_, step) => (
        <span key={step} className={step <= index ? 'step-candle is-lit' : 'step-candle'} />
      ))}
    </div>
  )
}

function StepText({ paragraphs, label, long = false }: { readonly paragraphs: readonly string[]; readonly label: string; readonly long?: boolean }) {
  return (
    <section className={long ? 'prayer-text is-reading' : 'prayer-text'} aria-label={label}>
      {paragraphs.map((paragraph) => (
        <div key={paragraph.slice(0, 48)} className="verse">
          <p>{paragraph}</p>
        </div>
      ))}
    </section>
  )
}

function GuidedSteps({ guided }: { readonly guided: GuidedPrayer }) {
  const { back } = useApp()
  const [index, setIndex] = useState(0)
  const panel = useRef<HTMLElement>(null)
  const moved = useRef(false)
  const step = guided.passos[index]
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const last = index === guided.passos.length - 1
  const goTo = (next: number) => {
    moved.current = true
    setIndex(next)
  }

  useEffect(() => {
    if (moved.current) panel.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [index])

  return (
    <section ref={panel} className="panel guided-steps" aria-live="polite">
      <StepCandles index={index} total={guided.passos.length} />
      <div key={index} className="guided-step">
        <h2 className="panel-heading">{step.titulo}</h2>
        <p className="reading">{step.instrucao}</p>
        {step.leitura && <StepText paragraphs={step.leitura} label="Para ler em voz alta" long />}
        {step.oracao && <StepText paragraphs={[step.oracao]} label="Para rezar" />}
        {prayer && (
          <>
            <p className="info-label">{prayer.titulo}</p>
            <PrayerText prayer={prayer} />
          </>
        )}
      </div>
      <div className="rosary-dock-buttons">
        <button type="button" className="button secondary" onClick={() => goTo(Math.max(0, index - 1))} disabled={index === 0}>
          Anterior
        </button>
        <button type="button" className="button primary" onClick={() => (last ? back() : goTo(index + 1))}>
          {last ? 'Amém' : 'Próximo passo'}
        </button>
      </div>
    </section>
  )
}

export function GuidedPrayerScreen({ id }: { readonly id: string }) {
  const special = specialGuidedPrayer(id)
  const [current, setCurrent] = useState<GuidedPrayerId>(guidedPrayerById(id)?.id ?? 'manha')
  const guided = special ?? guidedPrayerById(current)
  if (!guided) {
    return (
      <div className="page">
        <PageHeader showBack title="Oração guiada" />
        <EmptyState icon="oracoes" title="Oração não encontrada">Ela pode ter sido renomeada numa atualização do app.</EmptyState>
      </div>
    )
  }
  return (
    <article className="page">
      <PageHeader showBack eyebrow="Oração guiada" title={guided.titulo} intro={guided.resumo} />
      {!special && <Segmented label="Momento do dia" options={OPTIONS} value={current} onChange={setCurrent} />}
      <GuidedSteps key={guided.id} guided={guided} />
      <p className="source">
        Fonte: <SourceText source={guided.fonte} />
      </p>
    </article>
  )
}

export function GuidedPrayerTeaser() {
  const { open } = useApp()
  const id = guidedPrayerForNow()
  const guided = guidedPrayerById(id) ?? GUIDED_PRAYERS[0]
  return (
    <button type="button" className="feature-card" onClick={() => open({ kind: 'guiada', id })}>
      <span className="feature-ornament" aria-hidden="true">
        <Icon name="oracoes" />
      </span>
      <span className="feature-text">
        <span className="eyebrow">Passo a passo</span>
        <strong>{guided.titulo}</strong>
        <small>Aprenda a agradecer e a entregar o dia a Deus, ao acordar e antes de dormir.</small>
      </span>
      <Icon name="avancar" className="feature-arrow" />
    </button>
  )
}

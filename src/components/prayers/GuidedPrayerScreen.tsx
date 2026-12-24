import { useEffect, useRef, useState } from 'react'
import { useAmbience } from '../../ambience/context'
import { useApp } from '../../app/context'
import { useKeepAwake } from '../../app/presence'
import { useReadingPlace } from '../../app/useReadingPlace'
import { hasReminders } from '../../notifications/schedule'
import { prayerById } from '../../prayers'
import { GUIDED_PRAYERS, guidedPrayerById, guidedPrayerForNow, type GuidedPrayer, type GuidedPrayerId } from '../../prayers/data/guiadas'
import { spokenStep } from '../../prayers/spoken'
import { specialGuidedPrayer } from '../../specials'
import { markInvited } from '../../storage/routine'
import '../../styles/animations.css'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { SoundButton } from '../ui/SoundButton'
import { SourceText } from '../ui/SourceText'
import { RoutineInvite } from '../routine/RoutineInvite'
import { PrayerText } from './PrayerText'
import { SpokenPassage } from './SpokenPassage'
import { TableGuide } from './TableGuide'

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

function ReadingAloud({ paragraphs }: { readonly paragraphs: readonly string[] }) {
  return (
    <section className="prayer-text is-reading" aria-label="Para ler em voz alta">
      {paragraphs.map((paragraph) => (
        <div key={paragraph.slice(0, 48)} className="verse">
          <p>{paragraph}</p>
        </div>
      ))}
    </section>
  )
}

function StayAwake() {
  useKeepAwake(false)
  return null
}

function GuidedSteps({ guided, onAmen }: { readonly guided: GuidedPrayer; readonly onAmen: () => void }) {
  const { index, isResumed, goTo: moveTo, leave } = useReadingPlace('guiada', guided.id, guided.passos.length)
  const panel = useRef<HTMLElement>(null)
  const moved = useRef(false)
  const step = guided.passos[index]
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const last = index === guided.passos.length - 1
  const goTo = (next: number) => {
    moved.current = true
    moveTo(next)
  }

  const finish = () => {
    leave()
    onAmen()
  }

  useEffect(() => {
    if (moved.current) panel.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [index])

  return (
    <section ref={panel} className="panel guided-steps" aria-live="polite">
      <StayAwake key={index} />
      <StepCandles index={index} total={guided.passos.length} />
      <div key={index} className="guided-step">
        <h2 className="panel-heading">{step.titulo}</h2>
        <p className="reading">{step.instrucao}</p>
        {step.leitura && <ReadingAloud paragraphs={step.leitura} />}
        {step.oracao && (
          <section className="prayer-text" aria-label="Para rezar">
            <SpokenPassage passage={step.voz && spokenStep(guided.id, index, step.oracao, step.voz)} verses={[{ pt: step.oracao }]} />
          </section>
        )}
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
        <button type="button" className="button primary" onClick={() => (last ? finish() : goTo(index + 1))}>
          {last ? 'Amém' : 'Próximo passo'}
        </button>
      </div>
      {isResumed && (
        <button type="button" className="button secondary small" onClick={() => goTo(0)}>
          Começar de novo
        </button>
      )}
    </section>
  )
}

export function GuidedPrayerScreen({ id }: { readonly id: string }) {
  const special = specialGuidedPrayer(id)
  return special?.naMesa ? <TableGuide guided={special} /> : <GuidedPage id={id} />
}

function GuidedPage({ id }: { readonly id: string }) {
  const { back, routine, updateRoutine } = useApp()
  const [inviting, setInviting] = useState(false)
  useAmbience()
  const special = specialGuidedPrayer(id)
  const [current, setCurrent] = useState<GuidedPrayerId>(guidedPrayerById(id)?.id ?? 'manha')
  const guided = special ?? guidedPrayerById(current)
  const invited = guidedPrayerById(guided?.id ?? '')?.id
  const finish = async () => {
    const canInvite = invited !== undefined && !routine.convidado && !routine.momentos[invited].ligado && (await hasReminders())
    if (!canInvite) return void back()
    updateRoutine(markInvited)
    setInviting(true)
  }
  if (inviting && invited) return <RoutineInvite moment={invited} onDone={back} />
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
      <PageHeader showBack eyebrow="Oração guiada" title={guided.titulo} intro={guided.resumo} action={<SoundButton />} />
      {!special && <Segmented label="Momento do dia" options={OPTIONS} value={current} onChange={setCurrent} />}
      <GuidedSteps key={guided.id} guided={guided} onAmen={() => void finish()} />
      <p className="source">
        Fonte: <SourceText source={guided.fonte} />
      </p>
    </article>
  )
}

export function GuidedPrayerTeaser() {
  const { open } = useApp()
  return (
    <button type="button" className="feature-card" onClick={() => open({ kind: 'guiada', id: guidedPrayerForNow() })}>
      <span className="feature-ornament" aria-hidden="true">
        <Icon name="oracoes" />
      </span>
      <span className="feature-text">
        <strong>Manhã e noite</strong>
        <small>Oração guiada, passo a passo</small>
      </span>
    </button>
  )
}

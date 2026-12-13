import { useState } from 'react'
import { useApp } from '../../app/context'
import { prayerById } from '../../prayers'
import { GUIDED_PRAYERS, guidedPrayerById, guidedPrayerForNow, type GuidedPrayerId } from '../../prayers/data/guiadas'
import '../../styles/animations.css'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { SourceText } from '../ui/SourceText'
import { PrayerText } from './PrayerText'

const OPTIONS = GUIDED_PRAYERS.map((p) => ({ id: p.id, label: p.id === 'manha' ? 'Manhã' : 'Noite' }))

export function GuidedPrayerScreen({ id }: { readonly id: string }) {
  const initial = guidedPrayerById(id) ?? GUIDED_PRAYERS[0]
  const [current, setCurrent] = useState<GuidedPrayerId>(initial.id)
  const [index, setIndex] = useState(0)
  const guided = guidedPrayerById(current)
  if (!guided) {
    return (
      <div className="page">
        <PageHeader showBack title="Oração guiada" />
        <EmptyState icon="oracoes" title="Oração não encontrada">Ela pode ter sido renomeada numa atualização do app.</EmptyState>
      </div>
    )
  }
  const step = guided.passos[index]
  const prayer = step.prayerId ? prayerById(step.prayerId) : undefined
  const last = index === guided.passos.length - 1
  const choose = (next: GuidedPrayerId) => {
    setCurrent(next)
    setIndex(0)
  }
  return (
    <article className="page">
      <PageHeader showBack eyebrow="Oração guiada" title={guided.titulo} intro={guided.resumo} />
      <Segmented label="Momento do dia" options={OPTIONS} value={current} onChange={choose} />
      <section className="panel" aria-live="polite">
        <p className="mass-guide-meta">
          <span>
            Passo {index + 1} de {guided.passos.length}
          </span>
        </p>
        <h2 className="panel-heading">{step.titulo}</h2>
        <p className="reading">{step.instrucao}</p>
        {step.oracao && (
          <section className="prayer-text" aria-label="Para rezar">
            <div className="verse">
              <p>{step.oracao}</p>
            </div>
          </section>
        )}
        {prayer && (
          <>
            <p className="info-label">{prayer.titulo}</p>
            <PrayerText prayer={prayer} />
          </>
        )}
        <div className="rosary-dock-buttons">
          <button type="button" className="button secondary" onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0}>
            Anterior
          </button>
          <button type="button" className="button primary" onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? 'Recomeçar' : 'Próximo passo'}
          </button>
        </div>
      </section>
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

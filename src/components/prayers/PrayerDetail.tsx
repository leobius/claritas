import { useState } from 'react'
import { prayerById } from '../../prayers'
import type { Prayer } from '../../prayers/types'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { SaveButton } from '../ui/SaveButton'
import { CATEGORY_INFO, savedTypeOf } from './categories'
import { NovenaControl } from './NovenaControl'

function PrayerText({ prayer }: { readonly prayer: Prayer }) {
  const [latin, setLatin] = useState(false)
  const lines = latin && prayer.latim ? prayer.latim : prayer.texto
  return (
    <section className="prayer-text" aria-label="Texto da oração">
      {prayer.latim && (
        <div className="segmented small" role="group" aria-label="Idioma">
          <button type="button" className={latin ? 'segment' : 'segment is-active'} aria-pressed={!latin} onClick={() => setLatin(false)}>
            Português
          </button>
          <button type="button" className={latin ? 'segment is-active' : 'segment'} aria-pressed={latin} onClick={() => setLatin(true)}>
            Latim
          </button>
        </div>
      )}
      <div className="prayer-lines" lang={latin ? 'la' : 'pt-BR'}>
        {lines.map((line, index) => (
          <p key={`${index}-${line.slice(0, 12)}`}>{line}</p>
        ))}
      </div>
    </section>
  )
}

export function PrayerDetail({ id }: { readonly id: string }) {
  const prayer = prayerById(id)
  if (!prayer) {
    return (
      <div className="page">
        <PageHeader showBack title="Oração" />
        <EmptyState icon="oracoes" title="Oração não encontrada">Ela pode ter sido renomeada numa atualização do app.</EmptyState>
      </div>
    )
  }
  return (
    <article className="page">
      <PageHeader showBack eyebrow={CATEGORY_INFO[prayer.categoria].label} title={prayer.titulo} intro={prayer.resumo} action={<SaveButton type={savedTypeOf(prayer)} id={prayer.id} />} />
      {prayer.categoria === 'novenas' && <NovenaControl prayerId={prayer.id} />}
      <div className="info-pair">
        <div className="info-card">
          <p className="info-label">Quando rezar</p>
          <p>{prayer.quando}</p>
        </div>
        <div className="info-card">
          <p className="info-label">Por que rezar</p>
          <p>{prayer.porque}</p>
        </div>
      </div>
      {prayer.comoRezar.length > 0 && (
        <section className="panel">
          <h2 className="panel-title">Como rezar</h2>
          <ol className="steps">
            {prayer.comoRezar.map((step) => (
              <li key={step.slice(0, 40)}>{step}</li>
            ))}
          </ol>
        </section>
      )}
      <PrayerText prayer={prayer} />
      <p className="source">Fonte: {prayer.fonte}</p>
    </article>
  )
}

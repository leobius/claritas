import { useState, type CSSProperties } from 'react'
import { lightOf } from '../../content/artLight'
import { prayerById } from '../../prayers'
import { prayerPage, type PrayerPage as Page } from '../../prayers/pages'
import type { Prayer } from '../../prayers/types'
import { PaintedCover } from '../painted/PaintedCover'
import { PaintedSources } from '../painted/PaintedSources'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { SaveButton } from '../ui/SaveButton'
import { Segmented } from '../ui/Segmented'
import { Timeline } from '../ui/Timeline'
import { savedTypeOf } from './categories'
import { PrayerReading } from './PrayerReading'

type Part = 'quando' | 'origem'

const PARTS: readonly { readonly id: Part; readonly label: string }[] = [
  { id: 'quando', label: 'Quando e como' },
  { id: 'origem', label: 'De onde vem' },
]

function WhenAndHow({ prayer: { quando, comoRezar } }: { readonly prayer: Prayer }) {
  return (
    <>
      <p>{quando}</p>
      <ol className="steps">
        {comoRezar.map((step) => (
          <li key={step.slice(0, 40)}>{step}</li>
        ))}
      </ol>
    </>
  )
}

function Origin({ prayer: { porque, marcos } }: { readonly prayer: Prayer }) {
  return (
    <>
      {porque.split('\n\n').map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
      {marcos && <Timeline milestones={marcos} />}
    </>
  )
}

function PrayerPage({ prayer, page: { art, cor, rotulo, nome, gancho } }: { readonly prayer: Prayer; readonly page: Page }) {
  const [part, setPart] = useState<Part>('quando')
  return (
    <article className="page saint-page painted-page" style={{ ...lightOf(art), '--tinta': cor } as CSSProperties}>
      <PaintedCover isShort art={art} label={rotulo} title={nome} hook={gancho} tools={<SaveButton type={savedTypeOf(prayer)} id={prayer.id} compact />} />
      <PrayerReading prayer={prayer} />
      <section className="painted-parts">
        <h2 className="only-heard">Sobre esta oração</h2>
        <Segmented label="O que ver sobre a oração" options={PARTS} value={part} onChange={setPart} />
        {part === 'quando' ? <WhenAndHow prayer={prayer} /> : <Origin prayer={prayer} />}
      </section>
      <PaintedSources sources={[prayer.fonte]} arts={[art]} />
    </article>
  )
}

export function PrayerDetail({ id }: { readonly id: string }) {
  const prayer = prayerById(id)
  const page = prayer && prayerPage(prayer)
  if (prayer && page) return <PrayerPage prayer={prayer} page={page} />
  return (
    <div className="page">
      <PageHeader showBack title="Oração" />
      <EmptyState icon="oracoes" title="Oração não encontrada">Ela pode ter sido renomeada numa atualização do app.</EmptyState>
    </div>
  )
}

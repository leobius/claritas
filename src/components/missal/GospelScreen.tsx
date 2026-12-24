import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { passageVerses } from '../../missal/gospel'
import { gospelPassages, type GospelPassage } from '../../missal/gospel/passage'
import { readingsFor } from '../../missal/lectionary'
import { bookName } from '../../missal/lectionary/citation'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { GospelVerses } from './GospelVerses'
import { useGospelText } from './useGospelText'

function formLabel(passage: GospelPassage, first: GospelPassage): string {
  return passage.book === first.book ? passage.place : `${bookName(passage.book)} ${passage.place}`
}

function Passage({ passage }: { readonly passage: GospelPassage }) {
  const { text, hasFailed } = useGospelText(passage.book)
  if (hasFailed) return <EmptyState icon="missario" title="O texto não abriu">Feche o app e abra de novo. Enquanto isso, procure na sua Bíblia: {bookName(passage.book)} {passage.place}.</EmptyState>
  if (!text) return <div className="gospel-text" aria-busy="true" />
  return (
    <>
      <GospelVerses groups={passageVerses(text, passage)} />
      <p className="gospel-closing">
        Palavra da Salvação.
        <strong>Glória a vós, Senhor.</strong>
      </p>
    </>
  )
}

function DayGospel({ day, passages }: { readonly day: LiturgicalDay; readonly passages: readonly GospelPassage[] }) {
  const { selectTab } = useApp()
  const [place, setPlace] = useState(passages[0].place)
  const passage = passages.find((item) => item.place === place) ?? passages[0]
  return (
    <article className="page gospel-page" data-cor={day.color}>
      <PageHeader showBack eyebrow={`Evangelho de ${shortDate(day.date)}`} title={bookName(passage.book)} intro={passage.place} />
      {passages.length > 1 && <Segmented label="Formas que a Missa permite" options={passages.map((item) => ({ id: item.place, label: formLabel(item, passages[0]) }))} value={place} onChange={setPlace} />}
      <Passage key={place} passage={passage} />
      <section className="gospel-after">
        <p>Releia devagar. Que frase ficou com você?</p>
        <button type="button" className="button secondary" onClick={() => selectTab('missario', { parte: 'caderno', data: day.key })}>
          Escrever no caderno
        </button>
      </section>
      <p className="reading-source">
        Tradução da Bíblia Ave-Maria. Na Missa se lê outra tradução, e as palavras mudam um pouco.
        {passage.isPartial && ' A letra na citação marca meio versículo. Aqui ele aparece inteiro.'}
      </p>
    </article>
  )
}

export function GospelScreen({ dateKey }: { readonly dateKey: string }) {
  const day = useMemo(() => liturgicalDay(fromIsoKey(dateKey)), [dateKey])
  const passages = gospelPassages(readingsFor(day)?.evangelho ?? '')
  if (passages.length > 0) return <DayGospel day={day} passages={passages} />
  return (
    <div className="page">
      <PageHeader showBack title="Evangelho" />
      <EmptyState icon="missario" title="Sem leitura para este dia">O calendário do app não tem o Evangelho desta data.</EmptyState>
    </div>
  )
}

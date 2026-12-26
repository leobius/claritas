import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { bookName } from '../../missal/lectionary/citation'
import { dayReadings, type DayReading } from '../../missal/readings'
import type { Passage } from '../../missal/readings/passage'
import { ReadingBar } from '../reading/ReadingBar'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { AfterGospel } from './AfterGospel'
import { NextReading } from './NextReading'
import { PlaceText } from './PlaceText'
import { tabLabels } from './readingLabels'
import { ReadingNotes } from './ReadingNotes'
import { ReadingTabs } from './ReadingTabs'
import { ReadingText } from './ReadingText'

function formLabel(passage: Passage, first: Passage): string {
  return passage.book === first.book ? passage.place : `${bookName(passage.book)} ${passage.place}`
}

interface ReadingProps {
  readonly day: LiturgicalDay
  readonly readings: readonly DayReading[]
  readonly reading: DayReading
}

function Reading({ day, readings, reading }: ReadingProps) {
  const { replace } = useApp()
  const { kind, passages } = reading
  const [place, setPlace] = useState(passages[0].place)
  const passage = passages.find((item) => item.place === place) ?? passages[0]
  const next = readings[readings.indexOf(reading) + 1]
  const read = (id: string) => replace({ kind: 'evangelho', data: day.key, leitura: id })
  return (
    <article className="page gospel-page" data-cor={day.color}>
      <PageHeader showBack eyebrow={`Liturgia de ${shortDate(day.date)}`} title={bookName(passage.book)} intro={<PlaceText place={passage.place} />} />
      <div>
        <ReadingTabs readings={readings} current={reading} onRead={read} />
        <ReadingBar
          title={`${bookName(passage.book)} ${passage.place}`}
          list={{ label: 'Leituras do dia', onOpen: () => window.scrollTo({ top: 0 }) }}
          next={next && { label: tabLabels(readings)[next.kind], onOpen: () => read(next.id) }}
        />
      </div>
      {passages.length > 1 && <Segmented label="Formas que a Missa permite" options={passages.map((item) => ({ id: item.place, label: formLabel(item, passages[0]) }))} value={place} onChange={setPlace} />}
      <ReadingText key={place} kind={kind} passage={passage} />
      {next ? <NextReading reading={next} onRead={() => read(next.id)} /> : <AfterGospel day={day} />}
      <ReadingNotes kind={kind} passage={passage} />
    </article>
  )
}

interface Props {
  readonly dateKey: string
  readonly wanted?: string
}

export function LiturgyScreen({ dateKey, wanted }: Props) {
  const day = useMemo(() => liturgicalDay(fromIsoKey(dateKey)), [dateKey])
  const readings = useMemo(() => dayReadings(readingsFor(day) ?? { evangelho: '' }), [day])
  const reading = readings.find(({ id, kind }) => id === wanted || kind === wanted) ?? readings.at(-1)
  if (reading) return <Reading key={reading.id} day={day} readings={readings} reading={reading} />
  return (
    <div className="page">
      <PageHeader showBack title="Liturgia do dia" />
      <EmptyState icon="missario" title="Sem leitura para este dia">O calendário do app não tem as leituras desta data.</EmptyState>
    </div>
  )
}

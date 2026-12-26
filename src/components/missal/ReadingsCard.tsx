import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { bookName } from '../../missal/lectionary/citation'
import { dayReadings, isVigil, type DayReading } from '../../missal/readings'
import type { Passage } from '../../missal/readings/passage'
import { Icon } from '../ui/Icon'
import { PlaceText } from './PlaceText'
import { DAY_LABELS, READING_KINDS, VIGIL_LABELS } from './readingLabels'
import { HowToFind, OtherReadings } from './ReadingsHelp'

const PSALMS = 'Sl'

function Place({ label, passage: { book, place } }: { readonly label: string; readonly passage: Passage }) {
  if (label === DAY_LABELS.salmo && book === PSALMS) return <PlaceText place={place} />
  return (
    <>
      <span className="reading-book">{bookName(book)}</span> <PlaceText place={place} />
    </>
  )
}

function OtherForm({ passage: { book, place }, first }: { readonly passage: Passage; readonly first: Passage }) {
  return (
    <small>
      ou {book === first.book ? '' : `${bookName(book)} `}
      <PlaceText place={place} />
    </small>
  )
}

function Forms({ label, passages }: { readonly label: string; readonly passages: readonly Passage[] }) {
  const [first, ...others] = passages
  return (
    <span className="reading-option">
      <Place label={label} passage={first} />
      {others.map((passage) => (
        <OtherForm key={`${passage.book} ${passage.place}`} passage={passage} first={first} />
      ))}
    </span>
  )
}

interface RowProps {
  readonly label: string
  readonly readings: readonly DayReading[]
  readonly onRead: (id: string) => void
}

function Reading({ label, readings: [reading], onRead }: RowProps) {
  return (
    <li>
      <button type="button" className="missal-reading" onClick={() => onRead(reading.id)}>
        <span className="reading-label">{label}</span>
        <span className="reading-options">
          <Forms label={label} passages={reading.passages} />
        </span>
        <Icon name="avancar" />
      </button>
    </li>
  )
}

function ManyReadings({ label, readings, onRead }: RowProps) {
  return (
    <li className="reading-many">
      <span className="reading-label">{label}</span>
      {readings.map(({ id, passages }) => (
        <button key={id} type="button" className="missal-reading" onClick={() => onRead(id)}>
          <span className="reading-options">
            <Forms label={label} passages={passages} />
          </span>
          <Icon name="avancar" />
        </button>
      ))}
    </li>
  )
}

function Gospel({ label, readings: [reading], onRead }: RowProps) {
  return (
    <li>
      <button type="button" className="gospel-open" onClick={() => onRead(reading.id)}>
        <span className="reading-options">
          <span className="reading-label">{label}</span>
          <Forms label={label} passages={reading.passages} />
        </span>
        <span className="gospel-cue">
          Ler
          <Icon name="avancar" />
        </span>
      </button>
    </li>
  )
}

function rowOf({ kind }: DayReading, count: number) {
  if (kind === 'evangelho') return Gospel
  return count > 1 ? ManyReadings : Reading
}

interface Props {
  readonly day: LiturgicalDay
  readonly onRead: (id: string) => void
}

export function ReadingsCard({ day, onRead }: Props) {
  const readings = readingsFor(day)
  if (!readings) return null
  const isEasterVigil = isVigil(readings)
  const labels = isEasterVigil ? VIGIL_LABELS : DAY_LABELS
  const all = dayReadings(readings)
  return (
    <section className="panel readings-card" aria-labelledby="readings-title">
      <h2 id="readings-title">O que você vai ouvir</h2>
      {isEasterVigil && readings.nota && <p className="readings-note">{readings.nota}</p>}
      <ol className="reading-list">
        {READING_KINDS.map((kind) => {
          const ofKind = all.filter((reading) => reading.kind === kind)
          if (ofKind.length === 0) return null
          const Row = rowOf(ofKind[0], ofKind.length)
          return <Row key={kind} label={labels[kind]} readings={ofKind} onRead={onRead} />
        })}
      </ol>
      <div className="accordion">
        {!isEasterVigil && readings.nota && <OtherReadings note={readings.nota} />}
        <HowToFind day={day} gospel={readings.evangelho} />
      </div>
    </section>
  )
}

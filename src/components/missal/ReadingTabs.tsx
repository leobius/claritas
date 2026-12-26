import { bookName } from '../../missal/lectionary/citation'
import type { DayReading, ReadingKind } from '../../missal/readings'
import { READING_KINDS, tabLabels } from './readingLabels'

interface Props {
  readonly readings: readonly DayReading[]
  readonly current: DayReading
  readonly onRead: (id: string) => void
}

const markOf = (isCurrent: boolean) => (isCurrent ? 'page' : undefined)

export function ReadingTabs({ readings, current, onRead }: Props) {
  const labels = tabLabels(readings)
  const ofKind = (kind: ReadingKind) => readings.filter((reading) => reading.kind === kind)
  const siblings = ofKind(current.kind)
  return (
    <nav className="reading-tabs" aria-label="Leituras do dia">
      <div className="reading-tab-row">
        {READING_KINDS.flatMap((kind) => {
          const options = ofKind(kind)
          const target = options.find(({ order }) => order === current.order) ?? options[0]
          return target
            ? [
                <button key={kind} type="button" className="reading-tab" aria-current={markOf(kind === current.kind)} onClick={() => onRead(target.id)}>
                  {labels[kind]}
                </button>,
              ]
            : []
        })}
      </div>
      {siblings.length > 1 && (
        <div className="reading-number-row">
          {siblings.map(({ id, order, passages }) => (
            <button key={id} type="button" className="reading-number" aria-label={`${order}, ${bookName(passages[0].book)}`} aria-current={markOf(id === current.id)} onClick={() => onRead(id)}>
              {order}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

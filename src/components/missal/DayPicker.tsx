import { addDays, fromIsoKey, isoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { Icon } from '../ui/Icon'

interface Props {
  readonly dateKey: string
  readonly todayKey: string
  readonly onChange: (key: string) => void
}

export function DayPicker({ dateKey, todayKey, onChange }: Props) {
  const date = fromIsoKey(dateKey)
  const shift = (delta: number) => onChange(isoKey(addDays(date, delta)))
  return (
    <div className="day-picker">
      <button type="button" className="icon-button" aria-label="Dia anterior" onClick={() => shift(-1)}>
        <Icon name="voltar" />
      </button>
      <label className="day-picker-label">
        <span className="day-picker-weekday">{WEEKDAY_NAMES[date.getUTCDay()]}</span>
        <span className="day-picker-text">{shortDate(date)}</span>
        <input
          type="date"
          value={dateKey}
          aria-label="Escolher data"
          onChange={(event) => event.target.value && onChange(event.target.value)}
        />
      </label>
      <button type="button" className="icon-button" aria-label="Próximo dia" onClick={() => shift(1)}>
        <Icon name="avancar" />
      </button>
      {dateKey !== todayKey && (
        <button type="button" className="button ghost small" onClick={() => onChange(todayKey)}>
          Hoje
        </button>
      )}
    </div>
  )
}

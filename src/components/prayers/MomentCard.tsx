import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { prayerMoment } from '../../prayers/moment'
import { Horizon } from './Horizon'

const MINUTES_IN_HOUR = 60

function readMinutes(): number {
  const now = new Date()
  return now.getHours() * MINUTES_IN_HOUR + now.getMinutes()
}

export function MomentCard({ compact = false }: { readonly compact?: boolean }) {
  const { open, todayKey } = useApp()
  const minutes = useClockValue(readMinutes)
  const moment = prayerMoment(minutes, liturgicalDay(fromIsoKey(todayKey)).season, todayKey)
  return (
    <button type="button" className={['moment-card', `sky-${moment.sky}`, compact && 'is-compact'].filter(Boolean).join(' ')} onClick={() => open(moment.target)}>
      <Horizon sky={moment.sky} />
      <span className="moment-text">
        <small>Para agora</small>
        <strong>{moment.title}</strong>
        {!compact && <span>{moment.text}</span>}
      </span>
    </button>
  )
}

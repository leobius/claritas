import { useEffect, useMemo, useRef } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { faceOf } from '../../content/artLight'
import { devotionById } from '../../content/devotions'
import { daysLeftLine } from '../../home/countdown'
import { greeting } from '../../home/greeting'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate, weekLine } from '../../liturgy/labels'
import { daysToFeast } from '../../liturgy/upcoming'
import { Icon } from '../ui/Icon'
import { MenuPlaces } from './MenuPlaces'

const readHour = () => new Date().getHours()

function Header({ onPatron }: { readonly onPatron: () => void }) {
  const { prefs, todayKey } = useApp()
  const hour = useClockValue(readHour)
  const day = liturgicalDay(fromIsoKey(todayKey))
  const devotion = devotionById(prefs.devotionId)
  const daysLeft = useMemo(() => (devotion ? daysToFeast(devotion.id, fromIsoKey(todayKey)) : undefined), [devotion, todayKey])
  return (
    <header className="menu-header">
      <p className="menu-praise">Louvado seja Nosso Senhor Jesus Cristo</p>
      <p className="menu-greeting">{greeting(hour, prefs.name)}</p>
      <p className="menu-date">
        {longDate(day.date)} · {weekLine(day.season, day.week)}
      </p>
      <button type="button" className="menu-patron" onClick={onPatron}>
        <span className="menu-patron-art">
          {devotion?.arte ? <img src={faceOf(devotion.arte)} alt="" /> : <Icon name="santos" />}
        </span>
        <span>
          <small>Santo de devoção</small>
          <strong>{devotion ? devotion.nome : 'Escolher um intercessor'}</strong>
          {daysLeft !== undefined && <small>{daysLeftLine(daysLeft)}</small>}
        </span>
      </button>
    </header>
  )
}

interface Props {
  readonly open: boolean
  readonly onClose: () => void
}

export function SideMenu({ open, onClose }: Props) {
  const app = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  useBackHandler(open, onClose)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const go = (action: () => void) => () => {
    ref.current?.close()
    onClose()
    action()
  }
  const saintId = devotionById(app.prefs.devotionId)?.saintId

  return (
    <dialog
      ref={ref}
      className="side-menu"
      aria-label="Menu"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="side-menu-panel">
        <Header onPatron={go(() => app.open(saintId ? { kind: 'santo', id: saintId } : { kind: 'devocao' }))} />
        <button type="button" className="menu-search" onClick={go(() => app.open({ kind: 'buscar' }))}>
          <Icon name="busca" />
          Buscar
        </button>
        <MenuPlaces go={go} />
      </div>
    </dialog>
  )
}

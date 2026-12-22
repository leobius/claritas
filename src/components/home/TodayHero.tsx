import { useState } from 'react'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { useSwipe } from '../../app/useSwipe'
import { dayCard } from '../../content/dayCard'
import { heroText } from '../../home/heroText'
import type { LiturgicalDay } from '../../liturgy/types'
import { Icon } from '../ui/Icon'
import { MenuButton } from '../ui/MenuButton'
import { DayArt } from './DayArt'
import { PaintingViewer } from './PaintingViewer'

const readHour = () => new Date().getHours()

interface Props {
  readonly day: LiturgicalDay
  readonly isToday: boolean
  readonly onMove: (days: number) => void
  readonly onToday: () => void
}

export function TodayHero({ day, isToday, onMove, onToday }: Props) {
  const { openDay, prefs } = useApp()
  const hour = useClockValue(readHour)
  const swipe = useSwipe(onMove)
  const [viewing, setViewing] = useState(false)
  const card = dayCard(day)
  const text = heroText(day, card, { isToday, hour, name: prefs.name })
  return (
    <>
      <section className="day-hero" aria-labelledby="hero-title" {...swipe}>
        <DayArt day={day} />
        <div className="day-hero-bar">
          <MenuButton />
          <span className="day-hero-tools">
            {!isToday && (
              <button type="button" className="glass-pill" onClick={onToday}>
                Hoje
              </button>
            )}
            {card.arte && (
              <button type="button" className="glass-button" aria-label="Ver a pintura inteira" onClick={() => setViewing(true)}>
                <Icon name="quadro" />
              </button>
            )}
          </span>
        </div>
        <div key={day.key} className="day-hero-text" aria-live="polite">
          <p className="day-hero-lead">{text.lead}</p>
          <h1 id="hero-title" className={`day-hero-title is-${text.size}`}>
            {text.title}
          </h1>
          <p className="day-hero-note">{text.note}</p>
          <button type="button" className="button primary" onClick={() => openDay(day)}>
            Mensagem do dia
          </button>
        </div>
      </section>
      {card.arte && <PaintingViewer art={card.arte} open={viewing} onClose={() => setViewing(false)} />}
    </>
  )
}

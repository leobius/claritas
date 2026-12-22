import type { ReactNode } from 'react'
import { useApp } from '../../app/context'
import { CHANTS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer } from '../../chants/context'
import type { LiturgicalDay } from '../../liturgy/types'
import { prayerById } from '../../prayers'
import { activeSpecial, currentNotice } from '../../specials'
import { NOVENA_DAYS, novenaDay, visibleNovenas } from '../../storage/novenas'
import { Icon } from '../ui/Icon'

interface RowProps {
  readonly media: ReactNode
  readonly label: string
  readonly title: string
  readonly onClick: () => void
  readonly end?: ReactNode
  readonly pressed?: boolean
}

function HomeRow({ media, label, title, onClick, end = <Icon name="avancar" />, pressed }: RowProps) {
  return (
    <button type="button" className="home-row" onClick={onClick} aria-pressed={pressed}>
      <span className="home-row-media">{media}</span>
      <span className="home-row-text">
        <small>{label}</small>
        <strong>{title}</strong>
      </span>
      {end}
    </button>
  )
}

function SpecialRow() {
  const { todayKey, open } = useApp()
  const active = activeSpecial(todayKey)
  const current = active && currentNotice(active, todayKey)
  if (!active || !current) return null
  const { special } = active
  return (
    <HomeRow
      media={<img src={special.arte.arquivo} alt="" />}
      label={current.chamada}
      title={current.notice.titulo}
      onClick={() => open({ kind: 'especial', id: special.id, parte: current.notice.parte })}
    />
  )
}

function NovenaRows() {
  const { novenas, todayKey, open } = useApp()
  return visibleNovenas(novenas, todayKey).map((novena) => {
    const prayer = prayerById(novena.prayerId)
    if (!prayer) return null
    const day = novenaDay(novena, todayKey)
    return (
      <HomeRow
        key={novena.prayerId}
        media={<Icon name="oracoes" />}
        label={day > NOVENA_DAYS ? 'Concluída. Deus seja louvado' : `Sua novena · dia ${day} de ${NOVENA_DAYS}`}
        title={prayer.titulo}
        onClick={() => open({ kind: 'oracao', id: novena.prayerId })}
      />
    )
  })
}

function ChantRow({ day }: { readonly day: LiturgicalDay }) {
  const { current, playing, play, toggle } = useChantPlayer()
  const chant = chantOfDay(day, CHANTS)
  if (!chant) return null
  const isCurrent = current?.slug === chant.slug
  const isPlaying = isCurrent && playing
  return (
    <HomeRow
      media={<Icon name={isPlaying ? 'pausa' : 'tocar'} />}
      label={isPlaying ? 'Tocando agora' : 'Canto do dia'}
      title={chant.titulo}
      pressed={isPlaying}
      onClick={() => (isCurrent ? toggle() : play(chant))}
      end={<Icon name="nota" />}
    />
  )
}

export function HomeRows({ day }: { readonly day: LiturgicalDay }) {
  return (
    <div className="home-rows">
      <SpecialRow />
      <NovenaRows />
      <ChantRow day={day} />
    </div>
  )
}

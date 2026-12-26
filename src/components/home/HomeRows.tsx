import { useApp } from '../../app/context'
import { CHANTS } from '../../chants/catalog'
import { chantOfDay } from '../../chants/chantOfDay'
import { useChantPlayer, type ChantPlayerApi } from '../../chants/context'
import type { Track } from '../../chants/types'
import { focusOf } from '../../content/artLight'
import { dayCard } from '../../content/dayCard'
import { fromIsoKey, weekday } from '../../liturgy/dates'
import type { LiturgicalDay } from '../../liturgy/types'
import type { Page } from '../../navigation/routes'
import { hourLabel, massesOn } from '../../parish/reminders'
import { prayerById } from '../../prayers'
import { saintById } from '../../saints'
import { coverOfCelebration } from '../../saints/featured'
import { minutesOf, storyTrack } from '../../saints/storyAudio'
import { activeSpecial, currentNotice } from '../../specials'
import { NOVENAS, novenaById } from '../../novenas'
import { novenaLength } from '../../novenas/length'
import { nextSeason } from '../../novenas/season'
import { novenaState, rowLabel } from '../../novenas/state'
import { novenaFor, visibleNovenas } from '../../storage/novenas'
import { Icon } from '../ui/Icon'
import { WayRow } from '../viaSacra/WayRow'
import { FeastRows } from './FeastRows'
import { HomeRow } from './HomeRow'
import { JourneyRow } from './JourneyRow'
import { RosaryStopRow } from './RosaryStopRow'

const FRESH_DAYS = 2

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

function MassRow() {
  const { parish, todayKey, open } = useApp()
  const hours = massesOn(parish, weekday(fromIsoKey(todayKey))).map(({ hora }) => hourLabel(hora))
  if (hours.length === 0) return null
  return <HomeRow media={<Icon name="igreja" />} label={`Sua Missa de hoje · ${hours.join(' ou ')}`} title={parish.nome} onClick={() => open({ kind: 'paroquia' })} />
}

function NovenaRows() {
  const { novenas, todayKey, open } = useApp()
  return visibleNovenas(novenas, todayKey).map((novena) => {
    const prayer = prayerById(novena.prayerId)
    if (!prayer) return null
    const art = novenaById(novena.prayerId)?.imagens.capa
    return (
      <HomeRow
        key={novena.prayerId}
        media={art ? <img src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} /> : <Icon name="oracoes" />}
        label={rowLabel(novenaState(novena, todayKey), novenaLength(novena.prayerId))}
        title={prayer.titulo}
        onClick={() => open({ kind: 'oracao', id: novena.prayerId })}
      />
    )
  })
}

function NovenaSeasonRow() {
  const { novenas, todayKey, open } = useApp()
  const novena = NOVENAS.find((item) => (nextSeason(item, todayKey).dia ?? FRESH_DAYS + 1) <= FRESH_DAYS)
  if (!novena || novenaFor(novenas, novena.id)) return null
  const { id, titulo, imagens } = novena
  return (
    <HomeRow
      media={<img src={imagens.capa.arquivo} alt="" style={{ objectPosition: focusOf(imagens.capa) }} />}
      label={nextSeason(novena, todayKey).dia === 1 ? 'Começa hoje' : 'Começou ontem, ainda dá tempo'}
      title={titulo}
      onClick={() => open({ kind: 'oracao', id })}
    />
  )
}

interface SoundRowProps {
  readonly track: Track
  readonly label: string
  readonly text: string
  readonly page: Page
}

function stateLabel({ playing, loading, failed }: Pick<ChantPlayerApi, 'playing' | 'loading' | 'failed'>, text: string): string {
  if (failed) return `Não tocou · leia ${text}`
  if (loading) return `Carregando · leia ${text}`
  return playing ? 'Tocando agora · leia junto' : `Em pausa · leia ${text}`
}

function SoundRow({ track, label, text, page }: SoundRowProps) {
  const { open } = useApp()
  const { current, play, ...now } = useChantPlayer()
  const isCurrent = current?.slug === track.slug
  return (
    <HomeRow
      media={<Icon name={isCurrent ? 'audio' : 'tocar'} />}
      label={isCurrent ? stateLabel(now, text) : label}
      title={track.titulo}
      onClick={() => (isCurrent ? open(page) : play(track))}
      end={<Icon name={isCurrent ? 'avancar' : track.falada ? 'audio' : 'nota'} />}
    />
  )
}

function StoryRow({ day }: { readonly day: LiturgicalDay }) {
  const saint = saintById(coverOfCelebration(dayCard(day).destaque)?.id ?? '')
  const track = saint && storyTrack(saint)
  return track && <SoundRow track={track} label={`História do santo · ${minutesOf(track)}`} text="a história" page={{ kind: 'santo', id: saint.id }} />
}

function ChantRow({ day }: { readonly day: LiturgicalDay }) {
  const chant = chantOfDay(day, CHANTS)
  return chant && <SoundRow track={chant} label="Canto do dia" text="a letra" page={{ kind: 'canto', id: chant.slug }} />
}

export function HomeRows({ day }: { readonly day: LiturgicalDay }) {
  return (
    <div className="home-rows">
      <MassRow />
      <RosaryStopRow />
      <WayRow />
      <JourneyRow />
      <SpecialRow />
      <NovenaRows />
      <NovenaSeasonRow />
      <StoryRow day={day} />
      <ChantRow day={day} />
      <FeastRows />
    </div>
  )
}

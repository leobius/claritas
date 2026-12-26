import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { dayCard } from '../../content/dayCard'
import { devotionById } from '../../content/devotions'
import type { ArtImage } from '../../content/images'
import { DEVOTION_NOTICE_DAYS, feastIn } from '../../home/countdown'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { shortCelebrationName } from '../../liturgy/format'
import { daysAwayLabel } from '../../liturgy/labels'
import { daysToFeast, nextMajorFeast } from '../../liturgy/upcoming'
import { Icon } from '../ui/Icon'
import { HomeRow } from './HomeRow'

function Thumb({ art }: { readonly art?: ArtImage }) {
  return art ? <img src={art.arquivo} alt="" loading="lazy" style={{ objectPosition: focusOf(art) }} /> : <Icon name="calendario" />
}

export function FeastRows() {
  const { prefs, todayKey, open, openDay } = useApp()
  const devotion = devotionById(prefs.devotionId)
  const next = useMemo(() => nextMajorFeast(fromIsoKey(todayKey)), [todayKey])
  const daysLeft = useMemo(() => (devotion ? daysToFeast(devotion.id, fromIsoKey(todayKey)) : undefined), [devotion, todayKey])
  const patron = devotion && daysLeft !== undefined && daysLeft <= DEVOTION_NOTICE_DAYS ? { ...devotion, daysLeft } : undefined
  const feast = next?.day.celebration
  const openPatron = (saintId: string | undefined, days: number) => (saintId ? open({ kind: 'santo', id: saintId }) : openDay(liturgicalDay(addDays(fromIsoKey(todayKey), days))))
  return (
    <>
      {patron && <HomeRow media={<Thumb art={patron.arte} />} label={`Seu santo de devoção · ${feastIn(patron.daysLeft)}`} title={patron.nome} onClick={() => openPatron(patron.saintId, patron.daysLeft)} />}
      {next && feast && feast.id !== patron?.id && (
        <HomeRow
          media={<Thumb art={dayCard(next.day).arte} />}
          label={`Próxima festa · ${daysAwayLabel(next.daysAway).toLowerCase()}`}
          title={shortCelebrationName(feast.name)}
          onClick={() => openDay(next.day)}
        />
      )}
    </>
  )
}

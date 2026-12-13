import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { devotionById } from '../../content/devotions'
import { longDate } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { nextOccurrence, nominalFeast } from '../../liturgy/upcoming'
import { Icon } from '../ui/Icon'

const SUNDAY = 0

function displacedNote(nominal: Date): string {
  const cause = nominal.getUTCDay() === SUNDAY ? 'a liturgia do domingo' : 'outra celebração'
  return ` Neste ano ${cause} tem precedência, mas a devoção continua.`
}

function warmLine(days: number | undefined, date: Date | undefined, displaced: boolean): string {
  const note = displaced && date ? displacedNote(date) : ''
  if (days === undefined || !date) return 'Peça hoje essa intercessão, com simplicidade.'
  if (days === 0) return `Hoje é a festa. Peça essa intercessão com alegria.${note}`
  if (days === 1) return `A festa é amanhã. Prepare o coração.${note}`
  return `Faltam ${days} dias para a festa, em ${longDate(date).toLowerCase()}.${note}`
}

function feastOf(id: string, from: Date): { readonly days?: number; readonly date?: Date; readonly displaced: boolean } {
  const next = nextOccurrence(id, from)
  const nominal = nominalFeast(id, from)
  if (nominal && (!next || nominal.daysAway < next.daysAway)) return { days: nominal.daysAway, date: nominal.date, displaced: true }
  return { days: next?.daysAway, date: next?.day.date, displaced: false }
}

export function DevotionWidget({ day }: { readonly day: LiturgicalDay }) {
  const { prefs, open } = useApp()
  const devotion = devotionById(prefs.devotionId)
  const feast = useMemo(() => (devotion ? feastOf(devotion.id, day.date) : undefined), [devotion, day])
  const saintId = devotion?.saintId
  return (
    <article className="card devotion-card">
      <div className="devotion-media">
        {devotion?.arte ? <img src={devotion.arte.arquivo} alt="" style={{ objectPosition: devotion.arte.posicao }} /> : <Icon name="santos" />}
      </div>
      <div className="devotion-body">
        <p className="card-overline">Seu santo de devoção</p>
        <p className="card-strong">{devotion ? devotion.nome : 'Escolha um intercessor'}</p>
        <p className="card-text">
          {devotion ? warmLine(feast?.days, feast?.date, feast?.displaced ?? false) : 'Todo católico tem santos de quem se sente perto. Escolha o seu com calma, em Ajustes.'}
        </p>
        <div className="button-row">
          {saintId && (
            <button type="button" className="button primary small" onClick={() => open({ kind: 'santo', id: saintId })}>
              História
            </button>
          )}
          {!devotion && (
            <button type="button" className="button secondary small" onClick={() => open({ kind: 'ajustes' })}>
              Escolher em Ajustes
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

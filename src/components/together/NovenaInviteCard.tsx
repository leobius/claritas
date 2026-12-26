import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { prayerById } from '../../prayers'
import { novenaById } from '../../novenas'
import { novenaDays, novenaLength } from '../../novenas/length'
import { firstDayFor } from '../../novenas/season'
import { novenaDay, novenaFor } from '../../storage/novenas'
import type { NovenaInvite } from '../../together/types'

export function NovenaInviteCard({ invite }: { readonly invite: NovenaInvite }) {
  const { novenas, startNovena, replace, open, todayKey } = useApp()
  const prayer = prayerById(invite.novena)
  if (prayer?.categoria !== 'novenas') {
    return (
      <section className="panel">
        <p className="reading">Esta novena ainda não está na sua versão da Claritas. Atualize o aplicativo e abra o convite de novo.</p>
        <button type="button" className="button secondary" onClick={() => open({ kind: 'junto' })}>
          Rezar junto
        </button>
      </section>
    )
  }
  const length = novenaLength(prayer.id)
  const progress = novenaFor(novenas, prayer.id)
  if (progress && novenaDay(progress, todayKey) <= length) {
    return (
      <section className="panel intention-form">
        <h2 className="panel-heading">{prayer.titulo}</h2>
        <p className="reading">Você já está rezando esta novena. Continue no dia em que está.</p>
        <button type="button" className="button primary big" onClick={() => replace({ kind: 'oracao', id: prayer.id })}>
          Abrir a minha novena
        </button>
      </section>
    )
  }
  const novena = novenaById(prayer.id)
  const inicio = invite.inicio > todayKey && !novena?.soNaEpoca ? invite.inicio : firstDayFor(novena, todayKey)
  const isAhead = inicio > todayKey
  const accept = () => {
    startNovena(prayer.id, inicio)
    replace({ kind: 'oracao', id: prayer.id })
  }
  return (
    <section className="panel intention-form">
      <h2 className="panel-heading">{prayer.titulo}</h2>
      <p className="reading">{prayer.resumo}</p>
      <p className="path-note">
        {isAhead ? `Começa em ${shortDate(fromIsoKey(inicio))}. São ${novenaDays(prayer.id)}, uma oração por dia.` : `São ${novenaDays(prayer.id)}, uma oração por dia. Se quem chamou já começou, reze os seus a partir de hoje.`}
      </p>
      <button type="button" className="button primary big" onClick={accept}>
        {isAhead ? 'Vou rezar junto' : 'Começar hoje'}
      </button>
    </section>
  )
}

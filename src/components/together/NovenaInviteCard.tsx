import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { prayerById } from '../../prayers'
import { NOVENA_DAYS, novenaDay, novenaFor } from '../../storage/novenas'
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
  const progress = novenaFor(novenas, prayer.id)
  if (progress && novenaDay(progress, todayKey) <= NOVENA_DAYS) {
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
  const isAhead = invite.inicio > todayKey
  const accept = () => {
    startNovena(prayer.id, isAhead ? invite.inicio : todayKey)
    replace({ kind: 'oracao', id: prayer.id })
  }
  return (
    <section className="panel intention-form">
      <h2 className="panel-heading">{prayer.titulo}</h2>
      <p className="reading">{prayer.resumo}</p>
      <p className="path-note">
        {isAhead ? `Começa em ${shortDate(fromIsoKey(invite.inicio))}. São nove dias, uma oração por dia.` : 'São nove dias, uma oração por dia. Se quem chamou já começou, reze os seus nove a partir de hoje.'}
      </p>
      <button type="button" className="button primary big" onClick={accept}>
        {isAhead ? 'Vou rezar junto' : 'Começar hoje'}
      </button>
    </section>
  )
}

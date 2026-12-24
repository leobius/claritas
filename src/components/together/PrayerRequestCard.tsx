import { useState } from 'react'
import { useApp } from '../../app/context'
import { prayerFor } from '../../intentions/prayerFor'
import { INVITES } from '../../share/invites'
import { useShareText } from '../../share/useShareText'
import { addIntention } from '../../storage/intentions'
import type { PrayerRequest } from '../../together/types'

const TELL = INVITES.find((invite) => invite.id === 'rezei-por-voce')
const SOMEONE = 'essa pessoa'

export function PrayerRequestCard({ invite }: { readonly invite: PrayerRequest }) {
  const { updatePeople } = useApp()
  const { message, send } = useShareText()
  const [isKept, setIsKept] = useState(false)
  const { oracao } = prayerFor({ nome: invite.de || SOMEONE, tipo: 'querida' })
  const keep = () => {
    updatePeople((people) => addIntention(people, { nome: invite.de, tipo: 'querida' }))
    setIsKept(true)
  }
  return (
    <article className="panel intention-prayer">
      <blockquote className="immersive-quote">{invite.motivo}</blockquote>
      <p className="path-note">Leve esse pedido a Deus com as suas palavras. Se faltarem, comece por aqui:</p>
      <p className="immersive-reading is-prayer">{oracao}</p>
      {TELL && (
        <button type="button" className="button primary big" onClick={() => void send(TELL.rotulo, TELL.texto)}>
          Dizer que rezei
        </button>
      )}
      {invite.de && (
        <button type="button" className="button secondary" disabled={isKept} onClick={keep}>
          {isKept ? 'Guardado em Rezar por alguém' : 'Lembrar nos próximos dias'}
        </button>
      )}
      <p className="summary-note" role="status">
        {message}
      </p>
    </article>
  )
}

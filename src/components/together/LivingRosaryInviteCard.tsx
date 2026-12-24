import { useState } from 'react'
import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { placeAt } from '../../livingRosary/places'
import { acceptPlace, isOwnGroup } from '../../storage/livingRosary'
import type { LivingRosaryInvite } from '../../together/types'
import { ConfirmDialog } from '../ui/ConfirmDialog'

export function LivingRosaryInviteCard({ invite }: { readonly invite: LivingRosaryInvite }) {
  const { livingRosary, updateLivingRosary, replace, back } = useApp()
  const [isAsking, setIsAsking] = useState(false)
  const place = placeAt(invite.lugar)
  if (!place) return null
  const art = mysteryArt(place.terco.id, place.posicao)
  const seeGroup = () => replace({ kind: 'rosario-vivo' })
  const accept = () => {
    updateLivingRosary((current) => acceptPlace(current, invite))
    seeGroup()
  }
  const isMine = livingRosary !== null && isOwnGroup(livingRosary, invite)
  const current = livingRosary?.grupo ? ` no grupo ${livingRosary.grupo}` : ''
  return (
    <>
      <section className="rosary-now">
        {art && <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art) }} />}
        <p className="immersive-label">
          {invite.grupo ? `${invite.grupo} · ` : ''}
          {place.nome}
        </p>
        <h2>{place.misterio.titulo}</h2>
        <p className="path-note">Vinte pessoas dividem o Rosário, um mistério para cada uma. A sua parte é um Pai-Nosso, dez Ave-Marias e um Glória por dia. Uns cinco minutos.</p>
        {isMine && <p className="path-note">Este convite é do grupo que você começou. O lugar é para quem você chamou.</p>}
        {livingRosary && !isMine && <p className="path-note">Você já tem um lugar{current}. Neste celular cabe um de cada vez.</p>}
        <button type="button" className="button primary big" onClick={isMine ? seeGroup : livingRosary?.organiza ? () => setIsAsking(true) : accept}>
          {isMine ? 'Ver o meu grupo' : livingRosary ? 'Trocar para este lugar' : 'Aceitar o meu mistério'}
        </button>
        <button type="button" className="button secondary" onClick={back}>
          Agora não
        </button>
      </section>
      {!isMine && <p className="path-note">Responda a quem chamou se você aceitou. Assim a pessoa sabe que o lugar está ocupado.</p>}
      <ConfirmDialog
        open={isAsking}
        title={`Trocar? O grupo que você começou${current && `, ${livingRosary?.grupo},`} e os nomes dele serão apagados deste celular.`}
        confirmLabel="Trocar"
        onConfirm={accept}
        onCancel={() => setIsAsking(false)}
      />
    </>
  )
}

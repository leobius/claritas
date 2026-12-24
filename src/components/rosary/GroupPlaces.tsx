import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { placeAt, PLACES, type RosaryPlace } from '../../livingRosary/places'
import { useShareText } from '../../share/useShareText'
import { emptyPlaces, namePlace, nextEmptyPlace, takePlace, type LivingRosary } from '../../storage/livingRosary'
import { NAME_MAX } from '../../storage/preferences'
import { messageFor } from '../../together/messages'
import { Icon } from '../ui/Icon'

interface PlaceProps {
  readonly place: RosaryPlace
  readonly group: LivingRosary
  readonly onTake: (lugar: number) => void
  readonly onFree: (lugar: number) => void
}

function PlaceRow({ place, group, onTake, onFree }: PlaceProps) {
  const name = group.nomes[place.lugar - 1]
  const isMine = place.lugar === group.lugar
  return (
    <li className="rosary-place">
      <span>
        <strong>{isMine ? 'Eu' : name || 'Lugar vago'}</strong>
        <small>
          {place.nome}: {place.misterio.titulo}
        </small>
      </span>
      {!isMine && name && (
        <button type="button" className="icon-button small" aria-label={`Liberar o lugar de ${name}`} onClick={() => onFree(place.lugar)}>
          <Icon name="fechar" />
        </button>
      )}
      {!isMine && !name && (
        <button type="button" className="button secondary small" aria-label={`Ficar com o ${place.nome}`} onClick={() => onTake(place.lugar)}>
          Ficar com este
        </button>
      )}
    </li>
  )
}

function InviteForm({ group, lugar }: { readonly group: LivingRosary; readonly lugar: number }) {
  const { prefs, todayKey, updateLivingRosary } = useApp()
  const { message, send } = useShareText()
  const [name, setName] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const place = placeAt(lugar)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (name.trim() === '') return field.current?.focus()
    const text = messageFor({ tipo: 'rosario', grupo: group.grupo, lugar, de: prefs.name }, { todayKey })
    if (!(await send('Chamar para o Rosário Vivo', text))) return
    updateLivingRosary((current) => current && namePlace(current, lugar, name))
    setName('')
  }
  return (
    <form className="panel intention-form" onSubmit={(event) => void submit(event)}>
      <label className="name-field">
        <span>Quem você quer chamar?</span>
        <input ref={field} type="text" value={name} maxLength={NAME_MAX} autoComplete="off" placeholder="Só o primeiro nome" onChange={(event) => setName(event.target.value)} />
      </label>
      {place && (
        <p className="path-note">
          Vai receber o {place.nome}: {place.misterio.titulo}.
        </p>
      )}
      <button type="submit" className="button primary big">
        <Icon name="compartilhar" />
        Mandar o convite
      </button>
      <p className="summary-note" role="status">
        {message}
      </p>
    </form>
  )
}

export function GroupPlaces({ group }: { readonly group: LivingRosary }) {
  const { updateLivingRosary } = useApp()
  const next = nextEmptyPlace(group)
  const vacant = emptyPlaces(group).length
  const take = (lugar: number) => updateLivingRosary((current) => current && takePlace(current, lugar))
  const free = (lugar: number) => updateLivingRosary((current) => current && namePlace(current, lugar, ''))
  return (
    <section className="saints-block">
      <h2>O grupo</h2>
      <p className="path-note">{vacant === 0 ? 'Os vinte lugares estão ocupados. O grupo reza o Rosário inteiro todo dia.' : 'Comece com quem já está perto. Não precisa completar hoje.'}</p>
      {next !== undefined && <InviteForm key={next} group={group} lugar={next} />}
      <details className="accordion-item">
        <summary>
          <span>Os vinte lugares</span>
        </summary>
        <ul className="rosary-places">
          {PLACES.map((place) => (
            <PlaceRow key={place.lugar} place={place} group={group} onTake={take} onFree={free} />
          ))}
        </ul>
        <p className="path-note">Os nomes ficam no seu celular e na cópia que você fizer. Quem recebe o convite não vê a lista.</p>
      </details>
    </section>
  )
}

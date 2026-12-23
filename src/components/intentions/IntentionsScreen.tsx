import { useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { useFocusOnOpen } from '../../app/useFocusOnOpen'
import { INTENTION_PRAYERS } from '../../intentions/prayers'
import { prayerFor, remembersToday } from '../../intentions/prayerFor'
import type { IntentionKind } from '../../intentions/types'
import { INVITES } from '../../share/invites'
import { shareText } from '../../share/shareText'
import { addIntention, removeIntention, type Intention, type NewIntention } from '../../storage/intentions'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { IntentionForm } from './IntentionForm'

const CANNOT_TELL: ReadonlySet<IntentionKind> = new Set(['partiu', 'briga'])
const TELL = INVITES.find((invite) => invite.id === 'rezei-por-voce')

function labelOf({ tipo }: Intention): string {
  return INTENTION_PRAYERS.find((prayer) => prayer.id === tipo)?.rotulo ?? ''
}

interface PrayerProps {
  readonly person: Intention
  readonly onClose: () => void
  readonly onRemove: () => void
}

function Prayer({ person, onClose, onRemove }: PrayerProps) {
  const prayer = prayerFor(person)
  const heading = useFocusOnOpen<HTMLHeadingElement>()
  return (
    <article className="panel intention-prayer">
      <h2 ref={heading} tabIndex={-1} className="panel-title">Por {person.nome}</h2>
      <p className="immersive-reading is-prayer">{prayer.oracao}</p>
      <p className="path-note">{prayer.gesto}</p>
      <div className="button-row">
        <button type="button" className="button secondary" onClick={onClose}>
          Amém
        </button>
        {TELL && !CANNOT_TELL.has(person.tipo) && (
          <button type="button" className="button secondary" onClick={() => void shareText(TELL.rotulo, TELL.texto)}>
            Mandar mensagem
          </button>
        )}
      </div>
      <button type="button" className="button secondary small danger" onClick={onRemove}>
        Tirar este nome
      </button>
    </article>
  )
}

export function IntentionsScreen() {
  const { people, updatePeople, todayKey } = useApp()
  const [openId, setOpenId] = useState<number | null>(null)
  const [adding, setAdding] = useState(people.length === 0)
  const list = useRef<HTMLHeadingElement>(null)
  const current = people.find((person) => person.id === openId)
  const openPerson = (id: number | null) => {
    setOpenId(id)
    window.scrollTo({ top: 0 })
  }
  const add = (input: NewIntention) => {
    const next = addIntention(people, input)
    updatePeople(() => next)
    openPerson(next.at(-1)?.id ?? null)
    setAdding(false)
  }
  const close = () => {
    setOpenId(null)
    list.current?.focus({ preventScroll: true })
  }
  const remove = (id: number) => {
    updatePeople((items) => removeIntention(items, id))
    close()
  }
  return (
    <div className="page">
      <PageHeader showBack title="Rezar por alguém" intro="Lembrar de alguém diante de Deus já é amar. Os nomes ficam só neste aparelho e não entram na cópia." />
      {current && <Prayer key={current.id} person={current} onClose={close} onRemove={() => remove(current.id)} />}
      {adding && <IntentionForm onAdd={add} />}
      {people.length > 0 && (
        <section className="saints-block">
          <h2 ref={list} tabIndex={-1} id="pessoas">Por quem você reza</h2>
          <ul className="question-list" aria-labelledby="pessoas">
            {people.map((person) => (
              <li key={person.id}>
                <button type="button" className="question-row" aria-current={person.id === openId ? true : undefined} onClick={() => openPerson(person.id)}>
                  <span>
                    {person.nome}
                    <small>{remembersToday(person, todayKey) ? 'Hoje faz anos que partiu' : labelOf(person)}</small>
                  </span>
                  <Icon name="oracoes" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!adding && (
        <button type="button" className="button secondary" onClick={() => setAdding(true)}>
          Rezar por mais alguém
        </button>
      )}
    </div>
  )
}

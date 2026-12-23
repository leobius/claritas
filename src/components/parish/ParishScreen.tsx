import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { nameParish, PARISH_NAME_MAX } from '../../storage/parish'
import { PageHeader } from '../ui/PageHeader'
import { SourceText } from '../ui/SourceText'
import { MassReminder } from './MassReminder'
import { MassTimes } from './MassTimes'

const NEARBY_CHURCHES = 'https://www.google.com/maps/search/?api=1&query=igreja%20cat%C3%B3lica'
const SOURCE = 'Código de Direito Canônico, câns. 515, 518 e 1248.'

function NameForm({ onDone }: { readonly onDone: () => void }) {
  const { parish, updateParish } = useApp()
  const [name, setName] = useState(parish.nome)
  const field = useRef<HTMLInputElement>(null)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (name.trim() === '') return field.current?.focus()
    updateParish((current) => nameParish(current, name))
    onDone()
  }
  return (
    <form className="panel intention-form" onSubmit={submit}>
      <label className="name-field">
        <span>Qual é a sua paróquia?</span>
        <input ref={field} type="text" value={name} maxLength={PARISH_NAME_MAX} autoComplete="off" placeholder="O nome da paróquia ou da Igreja" onChange={(event) => setName(event.target.value)} />
      </label>
      <button type="submit" className="button primary big">
        Guardar
      </button>
    </form>
  )
}

function FindParish() {
  return (
    <section className="panel parish-find">
      <h2 className="panel-title">Ainda não tem uma?</h2>
      <p className="reading">
        A paróquia é a comunidade da Igreja no lugar onde você mora, com um padre que cuida dela. Mas a porta de todas está aberta: a Missa de Domingo vale em qualquer Igreja católica, e também na tarde de sábado.
      </p>
      <a className="button secondary big" href={NEARBY_CHURCHES} target="_blank" rel="noopener noreferrer">
        Ver Igrejas perto de mim
      </a>
      <p className="path-note">Abre o mapa do celular, e precisa de internet. A Claritas não sabe onde você está.</p>
      <p className="source">
        Fonte: <SourceText source={SOURCE} />
      </p>
    </section>
  )
}

export function ParishScreen() {
  const { parish } = useApp()
  const [renaming, setRenaming] = useState(false)
  const hasParish = parish.nome !== ''
  return (
    <div className="page">
      <PageHeader showBack eyebrow={hasParish ? 'Minha paróquia' : undefined} title={hasParish ? parish.nome : 'Minha paróquia'} intro="A Igreja onde esperam por você. O nome e os horários ficam só neste aparelho." />
      {(!hasParish || renaming) && <NameForm onDone={() => setRenaming(false)} />}
      {!hasParish && <FindParish />}
      {hasParish && (
        <>
          <MassTimes />
          {parish.missas.length > 0 && <MassReminder />}
          {!renaming && (
            <button type="button" className="button secondary" onClick={() => setRenaming(true)}>
              Mudar o nome da paróquia
            </button>
          )}
        </>
      )}
    </div>
  )
}

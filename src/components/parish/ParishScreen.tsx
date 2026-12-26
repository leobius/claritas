import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { chooseChurch, nameParish, PARISH_NAME_MAX, type ChurchPlace } from '../../storage/parish'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { SourceText } from '../ui/SourceText'
import { MassReminder } from './MassReminder'
import { MassTimes } from './MassTimes'
import { ParishCover } from './ParishCover'
import { ParishNotes } from './ParishNotes'
import { ParishSearch } from './ParishSearch'
import { PhotoGallery } from './PhotoGallery'
import { usePhotos } from './usePhotos'

const SOURCE = 'Código de Direito Canônico, câns. 515, 518 e 1248.'
const DATA_SOURCE = 'Overture Maps Foundation (Meta, Microsoft, Foursquare e outros), licenças CDLA-Permissive 2.0 e Apache 2.0, dezembro de 2026, com filtro da Claritas.'

type Part = 'missa' | 'fotos' | 'anotacoes'

const PARTS: readonly { readonly id: Part; readonly label: string }[] = [
  { id: 'missa', label: 'Santa Missa' },
  { id: 'fotos', label: 'Fotos' },
  { id: 'anotacoes', label: 'Anotações' },
]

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
        <span>Como ela se chama?</span>
        <input ref={field} type="text" value={name} maxLength={PARISH_NAME_MAX} autoComplete="off" placeholder="O nome da paróquia ou da Igreja" onChange={(event) => setName(event.target.value)} />
      </label>
      <button type="submit" className="button primary big">
        Guardar
      </button>
    </form>
  )
}

function WhatIsAParish() {
  return (
    <details className="accordion-item">
      <summary>
        <span>Ainda não tem uma?</span>
      </summary>
      <p className="reading">
        A paróquia é a comunidade da Igreja no lugar onde você mora, com um padre que cuida dela. Mas a porta de todas está aberta: a Missa de Domingo vale em qualquer Igreja católica, e também na tarde de sábado.
      </p>
      <p className="source">
        Fonte: <SourceText source={SOURCE} />
      </p>
    </details>
  )
}

function ChooseParish({ onDone }: { readonly onDone: () => void }) {
  const { parish, updateParish } = useApp()
  const [writing, setWriting] = useState(false)
  const choose = (church: ChurchPlace) => {
    updateParish((current) => chooseChurch(current, church))
    window.scrollTo({ top: 0 })
    onDone()
  }
  return (
    <>
      <ParishSearch onChoose={choose}>{parish.nome === '' && <WhatIsAParish />}</ParishSearch>
      {writing ? (
        <NameForm onDone={onDone} />
      ) : (
        <button type="button" className="button secondary" onClick={() => setWriting(true)}>
          Não achei: escrever o nome
        </button>
      )}
      {parish.nome !== '' && (
        <button type="button" className="button secondary" onClick={onDone}>
          Ficar com a de antes
        </button>
      )}
      <p className="source">Lista de Igrejas: {DATA_SOURCE} Pode haver erro: confirme antes de sair de casa.</p>
    </>
  )
}

function MyParish({ onChange }: { readonly onChange: () => void }) {
  const { parish } = useApp()
  const [part, setPart] = useState<Part>('missa')
  const photos = usePhotos()
  return (
    <>
      <ParishCover photos={photos} />
      <Segmented label="Minha paróquia" options={PARTS} value={part} onChange={setPart} />
      {part === 'missa' && <MassTimes />}
      {part === 'missa' && parish.missas.length > 0 && <MassReminder />}
      {part === 'fotos' && <PhotoGallery photos={photos} />}
      {part === 'anotacoes' && <ParishNotes />}
      <button type="button" className="button secondary" onClick={onChange}>
        Trocar de paróquia
      </button>
    </>
  )
}

export function ParishScreen() {
  const { parish } = useApp()
  const [changing, setChanging] = useState(false)
  const isMine = parish.nome !== '' && !changing
  const intro = changing ? 'As fotos e as anotações continuam aqui. Os horários começam de novo.' : 'Escolha a Igreja que você frequenta.'
  return (
    <div className="page">
      <PageHeader showBack eyebrow={isMine ? 'Minha paróquia' : undefined} title={isMine ? parish.nome : 'Minha paróquia'} intro={isMine ? undefined : intro} />
      {isMine ? <MyParish onChange={() => setChanging(true)} /> : <ChooseParish onDone={() => setChanging(false)} />}
    </div>
  )
}

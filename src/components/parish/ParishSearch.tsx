import { useDeferredValue, useMemo, useState, type ReactNode } from 'react'
import { distanceLabel, loadDirectory, nearestChurches, placeLabel, QUERY_MIN, searchChurches, type Directory, type FoundChurch } from '../../parish/directory'
import { whereAmI } from '../../parish/location'
import type { ChurchPlace } from '../../storage/parish'
import { Icon } from '../ui/Icon'

const FAILURES = {
  lista: 'A lista de Igrejas não abriu. Tente de novo.',
  negado: 'Sem a localização, procure pelo nome ou pela cidade.',
  falhou: 'Não foi possível saber onde você está. Veja se a localização do celular está ligada, ou procure pelo nome.',
  ninguem: 'Nenhuma Igreja da lista fica perto daqui. Procure pelo nome ou pela cidade.',
} as const

function Results({ found, onChoose }: { readonly found: readonly FoundChurch[]; readonly onChoose: (church: ChurchPlace) => void }) {
  return (
    <ul className="question-list church-results" aria-label="Igrejas encontradas">
      {found.map(({ church, km }) => (
        <li key={church.id}>
          <button type="button" className="question-row" onClick={() => onChoose(church)}>
            <span>
              {church.nome}
              <small>{km === undefined ? placeLabel(church) : `${distanceLabel(km)} · ${placeLabel(church)}`}</small>
            </span>
            <Icon name="avancar" />
          </button>
        </li>
      ))}
    </ul>
  )
}

interface Props {
  readonly onChoose: (church: ChurchPlace) => void
  readonly children: ReactNode
}

export function ParishSearch({ onChoose, children }: Props) {
  const [query, setQuery] = useState('')
  const [directory, setDirectory] = useState<Directory | null>(null)
  const [near, setNear] = useState<readonly FoundChurch[] | null>(null)
  const [message, setMessage] = useState('')
  const wanted = useDeferredValue(query)
  const found = useMemo(() => (directory ? searchChurches(directory, wanted) : []), [directory, wanted])

  const load = async (): Promise<Directory | null> => {
    try {
      const list = await loadDirectory()
      setDirectory(list)
      return list
    } catch (error) {
      console.error('Falha ao abrir a lista de Igrejas', error)
      setMessage(FAILURES.lista)
      return null
    }
  }

  const type = (text: string) => {
    setQuery(text)
    setNear(null)
    setMessage('')
    if (!directory) void load()
  }

  const findNear = async () => {
    setQuery('')
    setMessage('Procurando…')
    const [list, place] = await Promise.all([load(), whereAmI()])
    if (!list) return
    if (!place.ok) return setMessage(FAILURES[place.reason])
    const churches = nearestChurches(list, place.point)
    setNear(churches)
    setMessage(churches.length === 0 ? FAILURES.ninguem : '')
  }

  const isSearching = wanted.trim().length >= QUERY_MIN
  const nothing = directory !== null && isSearching && found.length === 0
  const shown = near ?? found
  return (
    <section className="parish-search" aria-label="Procurar uma Igreja">
      <label className="search-field">
        <Icon name="busca" />
        <span className="only-heard">Nome da paróquia ou cidade</span>
        <input type="search" value={query} autoComplete="off" placeholder="Nome da paróquia ou cidade" onFocus={() => void load()} onChange={(event) => type(event.target.value)} />
      </label>
      <button type="button" className="button secondary" onClick={() => void findNear()}>
        Igrejas perto de mim
      </button>
      <p className="path-note" role="status">
        {message}
        {!message && nothing && 'Nada com esse nome. Tente só uma parte, ou a cidade.'}
        {!message && !nothing && !isSearching && !near && 'A busca acontece dentro do aparelho. A sua localização não é guardada nem enviada.'}
      </p>
      {shown.length > 0 ? <Results found={shown} onChoose={onChoose} /> : children}
    </section>
  )
}

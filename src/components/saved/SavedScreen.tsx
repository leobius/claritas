import type { ReactNode } from 'react'
import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { placeId } from '../../bible/books'
import { loadBook } from '../../bible/text'
import { numbersIn, passageOf, passageTitle, type BiblePassage } from '../../bible/verses'
import { sectionOf, sectionTitle } from '../../catechism/outline'
import { paragraphOf } from '../../catechism/units'
import type { Page } from '../../navigation/routes'
import { prayerById } from '../../prayers'
import { saintById } from '../../saints'
import type { SavedItem, SavedType } from '../../storage/saved'
import { savedOfType } from '../../storage/saved'
import { SaintFace } from '../saints/SaintFace'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SaveButton } from '../ui/SaveButton'

const GROUPS: readonly { readonly type: SavedType; readonly title: string }[] = [
  { type: 'oracao', title: 'Orações' },
  { type: 'salmo', title: 'Salmos' },
  { type: 'santo', title: 'Santos' },
  { type: 'passagem', title: 'Passagens da Bíblia' },
  { type: 'catecismo', title: 'Catecismo' },
]

interface RowProps {
  readonly item: SavedItem
  readonly page: Page
  readonly title: string
  readonly line: ReactNode
  readonly face?: ReactNode
}

function PassageWords({ place, verses }: BiblePassage) {
  const { value: book } = useLoaded(place.book, loadBook)
  const chosen = book?.[place.chapter - 1].filter(({ label }) => numbersIn(label).some((verse) => verses.includes(verse)))
  return chosen?.map(({ text }) => text).join(' ')
}

function Item({ item }: { readonly item: SavedItem }) {
  if (item.type === 'santo') {
    const saint = saintById(item.id)
    return saint && <Row item={item} page={{ kind: 'santo', id: item.id }} title={saint.nome} line={saint.subtitulo} face={<SaintFace saint={saint} />} />
  }
  if (item.type === 'passagem') {
    const passage = passageOf(item.id)
    return passage && <Row item={item} page={{ kind: 'capitulo', id: placeId(passage.place), versiculo: passage.verses[0] }} title={passageTitle(passage)} line={<PassageWords {...passage} />} />
  }
  if (item.type === 'catecismo') {
    const number = paragraphOf(item.id)
    return number && <Row item={item} page={{ kind: 'paragrafo', id: item.id }} title={`n. ${number}`} line={sectionTitle(sectionOf(number))} />
  }
  const prayer = prayerById(item.id)
  return prayer && <Row item={item} page={{ kind: 'oracao', id: item.id }} title={prayer.titulo} line={prayer.resumo} />
}

function Row({ item, page, title, line, face }: RowProps) {
  const { open } = useApp()
  return (
    <li className="saved-item">
      <button type="button" className="list-item with-arrow" onClick={() => open(page)}>
        {face}
        <span>
          <strong>{title}</strong>
          <small>{line}</small>
        </span>
        <Icon name="avancar" />
      </button>
      <SaveButton type={item.type} id={item.id} compact />
    </li>
  )
}

export function SavedScreen() {
  const { saved, selectTab, open } = useApp()
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Para voltar sempre" title="Salvos" intro="O que tocou você fica aqui, para voltar quando quiser." />
      {saved.length === 0 && (
        <EmptyState
          icon="salvos"
          title="Nada salvo ainda"
          actions={
            <>
              <button type="button" className="button secondary" onClick={() => selectTab('oracoes')}>Ver orações</button>
              <button type="button" className="button secondary" onClick={() => open({ kind: 'santos' })}>Ver santos</button>
            </>
          }
        >
          Em cada oração, salmo ou santo há um botão Salvar. Na Bíblia e no Catecismo, toque no trecho e depois em Salvar.
        </EmptyState>
      )}
      {GROUPS.map(({ type, title }) => {
        const items = savedOfType(saved, type)
        if (items.length === 0) return null
        return (
          <section key={type} className="prayer-group">
            <h2 className="group-title">{title}</h2>
            <ul className="list">
              {items.map((item) => (
                <Item key={`${item.type}-${item.id}`} item={item} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

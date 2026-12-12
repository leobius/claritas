import { useApp } from '../../app/context'
import { IMAGES } from '../../content/images'
import { prayerById } from '../../prayers'
import { saintById } from '../../saints'
import type { SavedItem, SavedType } from '../../storage/saved'
import { savedOfType } from '../../storage/saved'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SaveButton } from '../ui/SaveButton'

const GROUPS: readonly { readonly type: SavedType; readonly title: string }[] = [
  { type: 'oracao', title: 'Orações' },
  { type: 'salmo', title: 'Salmos' },
  { type: 'santo', title: 'Santos' },
]

function Item({ item }: { readonly item: SavedItem }) {
  const { open } = useApp()
  const saint = item.type === 'santo' ? saintById(item.id) : undefined
  const prayer = item.type === 'santo' ? undefined : prayerById(item.id)
  const title = saint?.nome ?? prayer?.titulo
  if (!title) return null
  const art = saint ? IMAGES[saint.id] : undefined
  const page = saint ? ({ kind: 'santo', id: item.id } as const) : ({ kind: 'oracao', id: item.id } as const)
  return (
    <li className="saved-item">
      <button type="button" className="list-item with-arrow" onClick={() => open(page)}>
        {art && <img className="list-thumb" src={art.arquivo} alt="" />}
        <span>
          <strong>{title}</strong>
          <small>{saint?.subtitulo ?? prayer?.resumo}</small>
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
      <PageHeader showBack eyebrow="Para voltar sempre" title="Salvos" intro="O que tocou você fica aqui: orações, salmos e santos." />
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
          Em cada oração, salmo ou santo há um botão Salvar. Use-o para guardar o que quiser rezar de novo.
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

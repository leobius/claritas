import { useApp } from '../../app/context'
import type { GlossaryWord } from '../../glossary/types'
import { Icon } from '../ui/Icon'

export function WordList({ words }: { readonly words: readonly GlossaryWord[] }) {
  const { open } = useApp()
  return (
    <ul className="compact-list">
      {words.map(({ id, termo, curta }) => (
        <li key={id}>
          <button type="button" className="compact-item" onClick={() => open({ kind: 'palavra', id })}>
            <span>
              <strong>{termo}</strong>
              <small>{curta}</small>
            </span>
            <Icon name="avancar" />
          </button>
        </li>
      ))}
    </ul>
  )
}

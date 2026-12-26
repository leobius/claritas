import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useBackHandler } from '../../app/backHandlers'
import { useApp } from '../../app/context'
import { useShareText } from '../../share/useShareText'
import { isSaved, type SavedType } from '../../storage/saved'
import { Icon } from '../ui/Icon'

interface Props {
  readonly title: string
  readonly text: string
  readonly credit: string
  readonly type: SavedType
  readonly id: string
  readonly onClose: () => void
  readonly children?: ReactNode
}

function useFocusWhileOpen() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const before = document.activeElement
    bar.current?.focus({ preventScroll: true })
    return () => {
      if (before instanceof HTMLElement) before.focus({ preventScroll: true })
    }
  }, [])
  return bar
}

export function PickBar({ title, text, credit, type, id, onClose, children }: Props) {
  const { saved, toggleSaved } = useApp()
  const { message, send } = useShareText()
  const isKept = isSaved(saved, type, id)
  const bar = useFocusWhileOpen()
  useBackHandler(true, onClose)
  return createPortal(
    <div ref={bar} tabIndex={-1} className="pick-bar" role="region" aria-label={`Trecho escolhido: ${title}`}>
      <div className="pick-bar-head">
        <strong role="status">{title}</strong>
        <button type="button" className="icon-button small" aria-label="Fechar" onClick={onClose}>
          <Icon name="fechar" />
        </button>
      </div>
      <div className="pick-bar-actions">
        <button type="button" aria-pressed={isKept} onClick={() => toggleSaved(type, id)}>
          <Icon name={isKept ? 'salvosCheio' : 'salvos'} />
          {isKept ? 'Salvo' : 'Salvar'}
        </button>
        <button type="button" onClick={() => void send(title, `"${text}"\n\n${title}\n${credit}`)}>
          <Icon name="compartilhar" />
          Enviar
        </button>
        {children}
      </div>
      {message && (
        <p className="pick-bar-message" role="status">
          {message}
        </p>
      )}
    </div>,
    document.body,
  )
}

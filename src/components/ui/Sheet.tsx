import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { Icon } from './Icon'

interface Props {
  readonly title: string
  readonly onClose: () => void
  readonly children: ReactNode
}

export function Sheet({ title, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useId()
  useBackHandler(true, onClose)
  useLayoutEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="sheet bottom-sheet"
      aria-labelledby={heading}
      onClose={() => !dialog.current?.open && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="sheet-body">
        <div className="sheet-head">
          <h2 id={heading}>{title}</h2>
          <button type="button" className="sheet-close" aria-label="Fechar" onClick={onClose}>
            <Icon name="fechar" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

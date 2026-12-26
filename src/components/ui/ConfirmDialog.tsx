import { useEffect, useId, useRef } from 'react'
import { useBackHandler } from '../../app/backHandlers'

interface Props {
  readonly open: boolean
  readonly title: string
  readonly confirmLabel: string
  readonly onConfirm: () => void
  readonly onCancel: () => void
}

export function ConfirmDialog({ open, title, confirmLabel, onConfirm, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useBackHandler(open, onCancel)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="sheet confirm" aria-labelledby={titleId} onClose={onCancel} onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="sheet-body">
        <h2 id={titleId} className="confirm-title">{title}</h2>
        <div className="button-row">
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="button" className="button secondary danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

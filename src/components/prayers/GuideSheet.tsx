import { useEffect, useRef, useState } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { PRAYER_GUIDE } from '../../prayers'
import { Icon } from '../ui/Icon'
import { Segmented } from '../ui/Segmented'

interface Props {
  readonly open: boolean
  readonly onClose: () => void
}

export function GuideSheet({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [activeId, setActiveId] = useState(PRAYER_GUIDE[0]?.id ?? '')
  const active = PRAYER_GUIDE.find((s) => s.id === activeId) ?? PRAYER_GUIDE[0]
  useBackHandler(open, onClose)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="guide-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet-body">
        <div className="sheet-head">
          <h2 id="guide-title">Sobre a oração</h2>
          <button type="button" className="icon-button small" aria-label="Fechar" onClick={onClose}>
            <Icon name="fechar" />
          </button>
        </div>
        {active ? (
          <>
            <Segmented label="Perguntas" options={PRAYER_GUIDE.map((s) => ({ id: s.id, label: s.titulo }))} value={active.id} onChange={setActiveId} />
            <div className="sheet-text">
              {active.paragrafos.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="reading">{paragraph}</p>
              ))}
            </div>
          </>
        ) : (
          <p className="card-text">O guia da oração está sendo preparado.</p>
        )}
      </div>
    </dialog>
  )
}

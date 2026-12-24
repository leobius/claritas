import { useEffect, useLayoutEffect, useState } from 'react'
import { TOUR_PAD as PAD, placeCard } from '../../home/tourPlacement'
import type { TourStep } from '../../home/tours'

const SETTLE_MS = 350
const REMEASURE_MS = 250

function visible(selector: string): Element | null {
  const el = document.querySelector(selector)
  if (!el) return null
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.height > 0 ? el : null
}

function openOver(dialog: HTMLDialogElement | null) {
  if (!dialog) return
  if (!dialog.open) dialog.showModal()
  return () => dialog.close()
}

interface Props {
  readonly label: string
  readonly steps: readonly TourStep[]
  readonly onDone: () => void
}

export function Tour({ label, steps, onDone }: Props) {
  const [list, setList] = useState<readonly TourStep[] | null>(null)
  const [index, setIndex] = useState(0)
  const [box, setBox] = useState<DOMRect | null>(null)
  const [cardHeight, setCardHeight] = useState(200)

  useEffect(() => {
    const id = window.setTimeout(() => setList(steps.filter((s) => visible(s.focus))), SETTLE_MS)
    return () => window.clearTimeout(id)
  }, [steps])

  const step = list?.[index]

  useLayoutEffect(() => {
    if (!step) return
    const el = visible(step.focus)
    if (!el) return
    el.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior })
    const measure = () => setBox(visible(step.focus)?.getBoundingClientRect() ?? null)
    measure()
    const raf = requestAnimationFrame(measure)
    const tick = window.setInterval(measure, REMEASURE_MS)
    window.addEventListener('resize', measure)
    document.addEventListener('scroll', measure, true)
    return () => {
      cancelAnimationFrame(raf)
      window.clearInterval(tick)
      window.removeEventListener('resize', measure)
      document.removeEventListener('scroll', measure, true)
    }
  }, [step])

  useEffect(() => {
    if (list && list.length === 0) onDone()
  }, [list, onDone])

  if (!list || !step) return null
  const last = index === list.length - 1
  const position = placeCard(box, cardHeight, window.innerHeight)
  return (
    <dialog
      className="tour"
      aria-label={label}
      onClose={({ currentTarget }) => {
        if (!currentTarget.open) onDone()
      }}
      ref={openOver}
    >
      {box ? (
        <div className="tour-hole" style={{ top: box.top - PAD, left: box.left - PAD, width: box.width + PAD * 2, height: box.height + PAD * 2 }} />
      ) : (
        <div className="tour-dim" />
      )}
      <div
        className="tour-card"
        style={position}
        ref={(el) => {
          if (el && el.offsetHeight !== cardHeight) setCardHeight(el.offsetHeight)
        }}
      >
        <p className="tour-text" key={index}>
          <span className="tour-mark" aria-hidden="true">
            ✦
          </span>
          {step.text}
        </p>
        <div className="tour-nav">
          <div className="tour-left">
            {index > 0 && (
              <button type="button" className="button ghost small" onClick={() => setIndex(index - 1)}>
                Voltar
              </button>
            )}
            <span className="tour-count">
              {index + 1}/{list.length}
            </span>
          </div>
          <div className="tour-right">
            {!last && (
              <button type="button" className="button ghost small" onClick={onDone}>
                Pular
              </button>
            )}
            <button type="button" className="button primary small" onClick={() => (last ? onDone() : setIndex(index + 1))}>
              {last ? 'Entendi' : 'Próximo'}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

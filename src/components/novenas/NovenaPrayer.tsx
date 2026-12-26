import { useCallback, useMemo, useState, type CSSProperties } from 'react'
import { useApp } from '../../app/context'
import { novenaGuide } from '../../novenas/guide'
import { ordinalOf } from '../../novenas/ordinal'
import { novenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { novenaFor } from '../../storage/novenas'
import { keepReading, resumeReading } from '../../storage/readingStops'
import { ReadingPrayer } from '../rosary/ReadingPrayer'
import { NovenaSymbol } from './NovenaSymbol'
import '../../styles/novena.css'
import '../../styles/painted.css'

export function NovenaPrayer({ novena }: { readonly novena: Novena }) {
  const { back, novenas, todayKey, markNovenaPrayed, readingStops, updateReadingStops } = useApp()
  const [openedOn] = useState(todayKey)
  const state = novenaState(novenaFor(novenas, novena.id), openedOn)
  const day = state.tipo === 'hoje' ? state.dia : 1
  const guide = useMemo(() => novenaGuide(novena, day), [novena, day])
  const id = `${novena.id}:${openedOn}`
  const { total } = guide
  const [start] = useState(() => resumeReading(readingStops, 'novena', { id, total }, Date.now()))
  const keepPlace = useCallback((passo: number) => updateReadingStops((stops) => keepReading(stops, 'novena', { id, passo, total }, Date.now())), [updateReadingStops, id, total])
  const finish = () => {
    keepPlace(0)
    markNovenaPrayed(novena.id, openedOn)
    back()
  }
  return (
    <div className="novena-praying" style={{ '--tinta': novena.cor } as CSSProperties}>
      <ReadingPrayer label={`${novena.titulo}, ${ordinalOf(day)} dia`} guide={guide} start={start} mark={(isReached) => <NovenaSymbol name={novena.simbolo} isOpen={isReached} />} onStep={keepPlace} onAmen={finish} />
    </div>
  )
}

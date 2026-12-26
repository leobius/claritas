import { useState, type CSSProperties } from 'react'
import { useApp } from '../../app/context'
import { lightOf } from '../../content/artLight'
import { novenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { novenaFor } from '../../storage/novenas'
import { PaintedSources } from '../painted/PaintedSources'
import { Segmented } from '../ui/Segmented'
import { NovenaCover } from './NovenaCover'
import { NovenaHistory } from './NovenaHistory'
import { NovenaSaints } from './NovenaSaints'
import { NovenaSign } from './NovenaSign'
import { NovenaText } from './NovenaText'
import '../../styles/novena.css'
import '../../styles/painted.css'

type Part = 'historia' | 'sinal' | 'oracao'

const PARTS: readonly { readonly id: Part; readonly label: string }[] = [
  { id: 'historia', label: 'A história' },
  { id: 'sinal', label: 'O sinal' },
  { id: 'oracao', label: 'A oração' },
]

export function NovenaPage({ novena }: { readonly novena: Novena }) {
  const { novenas, todayKey, stopNovena } = useApp()
  const [part, setPart] = useState<Part>('historia')
  const { id, imagens, cor } = novena
  const progress = novenaFor(novenas, id)
  const state = novenaState(progress, todayKey)
  const isRunning = state.tipo === 'hoje' || state.tipo === 'marcada'
  return (
    <article className="page saint-page painted-page" style={{ ...lightOf(imagens.capa), '--tinta': cor } as CSSProperties}>
      <NovenaCover novena={novena} state={state} startDate={progress?.startDate} />
      <NovenaSaints novena={novena} />
      <section className="painted-parts" aria-label="Sobre esta novena">
        <Segmented label="O que ver sobre a novena" options={PARTS} value={part} onChange={setPart} />
        {part === 'historia' && <NovenaHistory novena={novena} />}
        {part === 'sinal' && <NovenaSign novena={novena} />}
        {part === 'oracao' && <NovenaText novena={novena} today={state.tipo === 'hoje' ? state.dia : null} />}
      </section>
      <PaintedSources sources={novena.fontes} arts={Object.values(imagens)} />
      {isRunning && (
        <button type="button" className="button secondary" onClick={() => stopNovena(id)}>
          Parar esta novena
        </button>
      )}
    </article>
  )
}

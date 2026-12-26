import { useState, type CSSProperties } from 'react'
import { useApp } from '../../app/context'
import { lightOf } from '../../content/artLight'
import { novenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { novenaFor } from '../../storage/novenas'
import { ArtCredit } from '../ui/ArtCredit'
import { Segmented } from '../ui/Segmented'
import { SourceText } from '../ui/SourceText'
import { NovenaCover } from './NovenaCover'
import { NovenaHistory } from './NovenaHistory'
import { NovenaSaints } from './NovenaSaints'
import { NovenaSign } from './NovenaSign'
import { NovenaText } from './NovenaText'
import '../../styles/fold.css'
import '../../styles/novena.css'

type Part = 'historia' | 'sinal' | 'oracao'

const PARTS: readonly { readonly id: Part; readonly label: string }[] = [
  { id: 'historia', label: 'A história' },
  { id: 'sinal', label: 'O sinal' },
  { id: 'oracao', label: 'A oração' },
]

function Sources({ novena: { fontes, imagens } }: { readonly novena: Novena }) {
  return (
    <details className="fold is-sources">
      <summary>Fontes e pinturas</summary>
      <ul className="saint-sources">
        {fontes.map((source) => (
          <li key={source}>
            <SourceText source={source} />
          </li>
        ))}
      </ul>
      {Object.values(imagens).map((art) => (
        <ArtCredit key={art.arquivo} art={art} />
      ))}
    </details>
  )
}

export function NovenaPage({ novena }: { readonly novena: Novena }) {
  const { novenas, todayKey, stopNovena } = useApp()
  const [part, setPart] = useState<Part>('historia')
  const { id, imagens, cor } = novena
  const progress = novenaFor(novenas, id)
  const state = novenaState(progress, todayKey)
  const isRunning = state.tipo === 'hoje' || state.tipo === 'marcada'
  return (
    <article className="page saint-page novena-page" style={{ ...lightOf(imagens.capa), '--novena': cor } as CSSProperties}>
      <NovenaCover novena={novena} state={state} startDate={progress?.startDate} />
      <NovenaSaints novena={novena} />
      <section className="novena-parts" aria-label="Sobre esta novena">
        <Segmented label="O que ver sobre a novena" options={PARTS} value={part} onChange={setPart} />
        {part === 'historia' && <NovenaHistory novena={novena} />}
        {part === 'sinal' && <NovenaSign novena={novena} />}
        {part === 'oracao' && <NovenaText novena={novena} today={state.tipo === 'hoje' ? state.dia : null} />}
      </section>
      <Sources novena={novena} />
      {isRunning && (
        <button type="button" className="button secondary" onClick={() => stopNovena(id)}>
          Parar esta novena
        </button>
      )}
    </article>
  )
}

import { useState, type CSSProperties } from 'react'
import { lightOf } from '../../content/artLight'
import { stationArt, WAY_COVER } from '../../viaSacra/art'
import { WAY_SOURCES } from '../../viaSacra/sources'
import { STATIONS } from '../../viaSacra/stations'
import type { Station } from '../../viaSacra/types'
import { PaintedCover } from '../painted/PaintedCover'
import { PaintedSources } from '../painted/PaintedSources'
import { PaintedStep } from '../painted/PaintedStep'
import { VoiceChoice } from '../rosary/VoiceChoice'
import { ArtCredit } from '../ui/ArtCredit'
import { Segmented } from '../ui/Segmented'
import { useWayStop } from './useWayStop'
import { WayActions } from './WayActions'

const TINT = '#8a4a3c'
const BASE = { evangelho: 'Está no Evangelho', tradicao: 'Guardada pela tradição' } as const

type Part = 'estacoes' | 'origem'

const PARTS: readonly { readonly id: Part; readonly label: string }[] = [
  { id: 'estacoes', label: 'As estações' },
  { id: 'origem', label: 'De onde vem' },
]

function StationItem({ station, number }: { readonly station: Station; readonly number: number }) {
  const art = stationArt(number)
  return (
    <PaintedStep art={art} label={`${number}ª estação`} title={station.titulo}>
      <img src={art.arquivo} alt={art.titulo} loading="lazy" decoding="async" />
      <p className="reference">
        {BASE[station.base]} · {station.referencia}
      </p>
      <p>{station.nota}</p>
      <ArtCredit art={art} />
    </PaintedStep>
  )
}

function Origin() {
  return (
    <>
      <p>
        Quem ia a Jerusalém refazia a pé o caminho de Jesus até o Calvário. Na Idade Média, esse caminho começou a ser rezado também longe de lá, e desde o século XVII tem catorze estações. As palavras aqui são de Santo Afonso de Ligório, rezadas
        há gerações no Brasil.
      </p>
      <h2>Na Igreja</h2>
      <p>Nas sextas-feiras da Quaresma, muitas paróquias rezam a Via-Sacra juntas, indo de uma estação à outra. É esta mesma oração, com mais gente.</p>
    </>
  )
}

export function WayScreen() {
  const stop = useWayStop()
  const [part, setPart] = useState<Part>('estacoes')
  const art = stationArt(stop?.estacao ?? WAY_COVER)
  return (
    <article className="page saint-page painted-page" style={{ ...lightOf(art), '--tinta': TINT } as CSSProperties}>
      <PaintedCover isShort art={art} label="Nas sextas-feiras da Quaresma" title="Via-Sacra" hook="Catorze estações, da condenação ao sepulcro, para acompanhar Jesus no caminho da cruz.">
        <WayActions stop={stop} />
        <VoiceChoice />
      </PaintedCover>
      <section className="painted-parts">
        <h2 className="only-heard">Sobre a Via-Sacra</h2>
        <Segmented label="O que ver sobre a Via-Sacra" options={PARTS} value={part} onChange={setPart} />
        {part === 'origem' ? (
          <Origin />
        ) : (
          <ol className="painted-steps">
            {STATIONS.map((station, index) => (
              <StationItem key={station.titulo} station={station} number={index + 1} />
            ))}
          </ol>
        )}
      </section>
      <PaintedSources sources={WAY_SOURCES} arts={[art]} />
    </article>
  )
}

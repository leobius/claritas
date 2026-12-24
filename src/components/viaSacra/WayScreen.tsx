import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { VOICE_CLIPS } from '../../rosary/voiceClips'
import { voicedMinutes } from '../../rosary/voiceMinutes'
import { stationArt } from '../../viaSacra/art'
import { WAY_SOURCES } from '../../viaSacra/sources'
import { STATIONS } from '../../viaSacra/stations'
import type { Station } from '../../viaSacra/types'
import { wayOfTheCross } from '../../viaSacra/way'
import { VoiceChoice } from '../rosary/VoiceChoice'
import { ArtCredit } from '../ui/ArtCredit'
import { PageHeader } from '../ui/PageHeader'
import { SourceText } from '../ui/SourceText'
import { useWayStop } from './useWayStop'
import '../../styles/way.css'

const COVER = 5
const BASE = { evangelho: 'Está no Evangelho', tradicao: 'Guardada pela tradição' } as const

function StartWay() {
  const { open, prefs, updateWayStop } = useApp()
  const stop = useWayStop()
  const art = stationArt(stop?.estacao ?? COVER)
  const startOver = (isShort: boolean) => {
    updateWayStop(() => null)
    open({ kind: 'rezar-via-sacra', curta: isShort })
  }
  const minutes = (isShort: boolean) => voicedMinutes(wayOfTheCross(isShort), prefs.rosaryPace, prefs.rosaryVoice, VOICE_CLIPS)
  return (
    <section className="rosary-now">
      <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art) }} />
      {stop ? (
        <>
          <h2>{stop.title}</h2>
          <button type="button" className="button primary big" onClick={() => open({ kind: 'rezar-via-sacra', curta: stop.isShort })}>
            Continuar de onde parou
          </button>
          <button type="button" className="button secondary" onClick={() => startOver(stop.isShort)}>
            Começar de novo
          </button>
        </>
      ) : (
        <>
          <button type="button" className="button primary big is-double" onClick={() => open({ kind: 'rezar-via-sacra' })}>
            Rezar a Via-Sacra
            <small>cerca de {minutes(false)} minutos</small>
          </button>
          <button type="button" className="button secondary is-double" onClick={() => open({ kind: 'rezar-via-sacra', curta: true })}>
            Forma mais breve
            <small>cerca de {minutes(true)} minutos</small>
          </button>
          <p>Na forma mais breve, o Pai-Nosso, a Ave-Maria e o Glória ficam para o fim.</p>
        </>
      )}
      <VoiceChoice />
    </section>
  )
}

function StationItem({ station, number }: { readonly station: Station; readonly number: number }) {
  const art = stationArt(number)
  return (
    <li>
      <details className="way-station">
        <summary>
          <img src={art.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(art) }} />
          <span>
            <small>{number}ª estação</small>
            <strong>{station.titulo}</strong>
          </span>
        </summary>
        <img src={art.arquivo} alt={art.titulo} loading="lazy" decoding="async" />
        <p className="reference">
          {BASE[station.base]} · {station.referencia}
        </p>
        <p>{station.nota}</p>
        <ArtCredit art={art} />
      </details>
    </li>
  )
}

export function WayScreen() {
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Nas sextas-feiras da Quaresma" title="Via-Sacra" intro="Catorze estações, da condenação ao sepulcro, para acompanhar Jesus no caminho da cruz." />
      <StartWay />
      <section className="panel way-about">
        <h2 className="panel-title">De onde vem</h2>
        <p>
          Quem ia a Jerusalém refazia a pé o caminho de Jesus até o Calvário. Na Idade Média, esse caminho começou a ser rezado também longe de lá, e desde o século XVII tem catorze estações. As palavras aqui são de Santo Afonso de Ligório,
          rezadas há gerações no Brasil.
        </p>
        <h2 className="panel-title">Na Igreja</h2>
        <p>Nas sextas-feiras da Quaresma, muitas paróquias rezam a Via-Sacra juntas, indo de uma estação à outra. É esta mesma oração, com mais gente.</p>
      </section>
      <section className="saints-block">
        <h2>As estações</h2>
        <ol className="way-stations">
          {STATIONS.map((station, index) => (
            <StationItem key={station.titulo} station={station} number={index + 1} />
          ))}
        </ol>
      </section>
      <details className="path-sources">
        <summary>Fontes</summary>
        <ul>
          {WAY_SOURCES.map((source) => (
            <li key={source}>
              <SourceText source={source} />
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}

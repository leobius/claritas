import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { decadeWalk, placeOf } from '../../livingRosary/places'
import type { RosaryMysterySet } from '../../prayers/types'
import { DecadeButton } from './DecadeButton'
import { EyesClosedButton } from './EyesClosedButton'
import { LanguageChoice } from './LanguageChoice'
import { useRosaryMinutes } from './useRosaryMinutes'
import { useRosaryStop } from './useRosaryStop'
import { VoiceChoice } from './VoiceChoice'

function ContinueRosary() {
  const { open, updateRosaryStop } = useApp()
  const stop = useRosaryStop()
  if (!stop) return null
  const startOver = () => {
    updateRosaryStop(() => null)
    open({ kind: 'rezar-terco' })
  }
  return (
    <>
      <h2>{stop.title}</h2>
      <button type="button" className="button primary big" onClick={() => open({ kind: 'rezar-terco' })}>
        Continuar de onde parou
      </button>
      <button type="button" className="button secondary" onClick={startOver}>
        Começar de novo
      </button>
    </>
  )
}

interface Props {
  readonly set: RosaryMysterySet
  readonly mystery: number
}

export function StartRosary({ set, mystery }: Props) {
  const { open } = useApp()
  const minutesOf = useRosaryMinutes()
  const stop = useRosaryStop()
  const art = stop?.art ?? largeMysteryArt(set.id, 0)
  const place = placeOf(set.id, mystery)
  return (
    <section className="rosary-now">
      {art && <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: focusOf(art) }} />}
      {stop ? (
        <ContinueRosary />
      ) : (
        <>
          <h2>{set.nome}</h2>
          <button type="button" className="button primary big is-double" onClick={() => open({ kind: 'rezar-terco' })}>
            Rezar o terço
            <small>cerca de {minutesOf(set, rosaryWalk(set))} minutos</small>
          </button>
          {place && <DecadeButton place={place} minutes={minutesOf(set, decadeWalk(place))} />}
        </>
      )}
      <LanguageChoice />
      <VoiceChoice />
      <EyesClosedButton page={{ kind: 'rezar-terco', olhosFechados: true }} />
    </section>
  )
}

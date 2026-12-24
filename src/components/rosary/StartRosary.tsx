import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { largeMysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk, type RosaryStep } from '../../content/learn/rosaryWalk'
import { decadeWalk, placeOf } from '../../livingRosary/places'
import type { RosaryMysterySet } from '../../prayers/types'
import { rosaryScript } from '../../rosary/script'
import { VOICE_CLIPS } from '../../rosary/voiceClips'
import { voicedMinutes } from '../../rosary/voiceMinutes'
import { DecadeButton } from './DecadeButton'
import { EyesClosedButton } from './EyesClosedButton'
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
  const { open, prefs } = useApp()
  const stop = useRosaryStop()
  const art = stop?.art ?? largeMysteryArt(set.id, 0)
  const place = placeOf(set.id, mystery)
  const minutesOf = (walk: readonly RosaryStep[]) => voicedMinutes(rosaryScript(walk, set), prefs.rosaryPace, prefs.rosaryVoice, VOICE_CLIPS)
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
            <small>cerca de {minutesOf(rosaryWalk(set))} minutos</small>
          </button>
          {place && <DecadeButton place={place} minutes={minutesOf(decadeWalk(place))} />}
        </>
      )}
      <VoiceChoice />
      <EyesClosedButton page={{ kind: 'rezar-terco', olhosFechados: true }} />
    </section>
  )
}
